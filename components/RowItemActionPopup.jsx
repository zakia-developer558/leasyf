import { cn } from '@/lib/utils';
import Button from '@/components/Button';
import MessageIcon from './icons/MessageIcon';
import FocusIcon from './icons/FocusIcon';
import TruckIcon from './icons/TruckIcon';
import PlusIcon from './icons/PlusIcon';
import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { CloudCog } from 'lucide-react';
import { useRouter } from 'next/navigation';

const RowItemActionPopup = ({ rowData, isLast, onClose, showLenderDetails }) => {
  // Detailed debugging logs
  console.log('Full rowData:', rowData);
  console.log('rowData type:', typeof rowData);
  console.log('rowData.Status:', rowData?.Status);
  console.log('rowData.status:', rowData?.status);
  console.log('Is rowData.Status === "confirmed"?', rowData?.Status === 'confirmed');
  console.log('Is rowData.status === "confirmed"?', rowData?.status === 'confirmed');

  const [modalOpen, setModalOpen] = useState(false);
  const [showShipmentModal, setShowShipmentModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    courier: '',
    trackingNumber: '',
    notes: ''
  });
  const [fetchedShipment, setFetchedShipment] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const router = useRouter();

  const baseBtnsClasses = 'w-full justify-start';

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const bookingId = rowData._id || rowData.id || rowData.bookingId;
      if (!bookingId) {
        console.error('Row data:', rowData);
        throw new Error('Booking ID is missing');
      }
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/ship/${bookingId}/inbound`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to create shipment');

      setModalOpen(false);
      setFormData({ courier: '', trackingNumber: '', notes: '' });
      setSuccessMessage('Shipment created successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFetchShipment = async () => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const bookingId = rowData._id || rowData.id || rowData.bookingId;
      if (!bookingId) {
        console.error('Row data:', rowData);
        throw new Error('Booking ID is missing');
      }
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/ship/booking/${bookingId}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to fetch shipment');
      setFetchedShipment(data);
      setShowShipmentModal(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateShipmentStatus = async (shipmentId, shipmentType) => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/ship/${shipmentId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            newStatus: shipmentType === 'outbound' ? 'received' : 'sent'
          })
        }
      );

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to update shipment status');
      }

      console.log('Update response:', data);
      
      // Show success message in toast
      toast.success(data.message || 'Shipment status updated successfully!');
      
      // Refresh the shipment data
      await handleFetchShipment();
    } catch (err) {
      console.error('Update error:', err);
      setError(err.message);
      // Show error message in toast
      toast.error(err.message || 'Failed to update shipment status');
    } finally {
      setLoading(false);
    }
  };

  // Add handler for creating chat
  const handleCreateChat = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem('token');
      if (!rowData.ownerId || !rowData.adId) {
        throw new Error('Missing ownerId or adId');
      }
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/chat/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ownerId: rowData.ownerId,
          adId: rowData.adId,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to create chat');
      toast.success('Chat created successfully!');
      router.push('/dashboard/news');
    } catch (err) {
      setError(err.message);
      toast.error(err.message || 'Failed to create chat');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={cn(
        'absolute z-10 right-4 top-full py-1.5 px-2 pl-3 space-y-[2px] border border-lightSilver rounded-xl bg-white max-620:right-0',
        isLast && '-top-16'
      )}
    >
      <Button variant="flat" className={baseBtnsClasses} onClick={handleCreateChat} isDisabled={loading}>
        <MessageIcon width={15} height={15} className="mt-[2px]" /> Write to the owner
      </Button>
      <Button variant="flat" className={baseBtnsClasses} onClick={() => showLenderDetails(rowData)}>
        <FocusIcon /> See details
      </Button>
      {/* Debug element to show current status */}
      <div style={{ display: 'none' }}>
        Debug - Status: {rowData?.Status || rowData?.status || 'undefined'}
      </div>
      {rowData && rowData.Status === 'confirmed' && (
        <>
          <Button
            variant="flat"
            className={baseBtnsClasses}
            onClick={() => {
              setModalOpen(true);
              setError(null);
            }}
          >
            <PlusIcon /> Create Shipment
          </Button>
          <Button
            variant="flat"
            className={baseBtnsClasses}
            onClick={handleFetchShipment}
          >
            <TruckIcon /> Update Shipment status
          </Button>
        </>
      )}

      {/* Main Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4">Create Shipment</h2>
            {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
            <form onSubmit={handleModalSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Courier</label>
                <input
                  type="text"
                  name="courier"
                  value={formData.courier}
                  onChange={e => setFormData({ ...formData, courier: e.target.value })}
                  className="w-full border rounded px-2 py-1"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tracking Number</label>
                <input
                  type="text"
                  name="trackingNumber"
                  value={formData.trackingNumber}
                  onChange={e => setFormData({ ...formData, trackingNumber: e.target.value })}
                  className="w-full border rounded px-2 py-1"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full border rounded px-2 py-1"
                  rows={3}
                />
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button type="button" variant="flat" onClick={onClose} style={{ backgroundColor: 'red', color: 'white', padding: '8px 16px' }}>
                  Cancel
                </Button>
                <Button type="submit" style={{ backgroundColor: '#15A46D', padding: '8px 16px' }}>
                  Submit
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Shipment Status Modal */}
      {showShipmentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg w-full max-w-lg max-h-[90vh] flex flex-col">
            <div className="p-4 border-b">
              <h2 className="text-lg font-semibold text-gray-900">Shipment Status</h2>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              {error && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-md text-sm">
                  {error}
                </div>
              )}
              
              {loading ? (
                <div className="flex items-center justify-center h-32">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#15A46D]"></div>
                </div>
              ) : fetchedShipment && fetchedShipment.data && fetchedShipment.data.length > 0 ? (
                <div className="space-y-4">
                  {fetchedShipment.data.map((shipment, index) => (
                    <div key={shipment._id} className="bg-gray-50 rounded-lg p-3">
                      <div className="space-y-2">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <span className="text-xs text-gray-500">Type</span>
                            <p className="font-medium text-sm">{shipment.type}</p>
                          </div>
                          <div>
                            <span className="text-xs text-gray-500">Status</span>
                            <p className="font-medium text-sm">{shipment.status}</p>
                          </div>
                          <div>
                            <span className="text-xs text-gray-500">Courier</span>
                            <p className="font-medium text-sm">{shipment.courier || 'N/A'}</p>
                          </div>
                          <div>
                            <span className="text-xs text-gray-500">Tracking Number</span>
                            <p className="font-medium text-sm">{shipment.trackingNumber || 'N/A'}</p>
                          </div>
                        </div>
                        
                        <div>
                          <span className="text-xs text-gray-500">Notes</span>
                          <p className="font-medium text-sm mt-1">{shipment.notes || 'N/A'}</p>
                        </div>
                        
                        <div>
                          <span className="text-xs text-gray-500">Created At</span>
                          <p className="font-medium text-sm mt-1">{new Date(shipment.createdAt).toLocaleString()}</p>
                        </div>

                        <div className="pt-2">
                          <Button 
                            type="button" 
                            variant="flat" 
                            onClick={() => handleUpdateShipmentStatus(shipment._id, shipment.type)}
                            isDisabled={shipment.status === 'received' || shipment.status === 'sent'}
                            className={`w-full py-2 rounded-md transition-colors text-sm ${
                              shipment.status === 'received' || shipment.status === 'sent'
                                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                : 'bg-[#15A46D] text-white hover:bg-[#138a5a]'
                            }`}
                          >
                            Update Shipment Status
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 text-gray-500 text-sm">
                  No shipment data found.
                </div>
              )}
            </div>

            <div className="p-4 border-t bg-gray-50">
              <div className="flex justify-end">
                <Button 
                  type="button" 
                  variant="flat" 
                  onClick={() => { setShowShipmentModal(false); onClose(); }} 
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors text-sm"
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Message Modal */}
      {successMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4 text-green-600">Success!</h2>
            <p>{successMessage}</p>
            <div className="flex justify-end gap-2 mt-4">
              <Button type="button" variant="flat" onClick={() => { setSuccessMessage(null); onClose(); }} style={{ backgroundColor: 'red', color: 'white', padding: '8px 16px' }}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RowItemActionPopup;
