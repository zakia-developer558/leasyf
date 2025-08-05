import { cn } from '@/lib/utils';
import Button from '@/components/Button';
import MessageIcon from '@/components/icons/MessageIcon';
import FocusIcon from '@/components/icons/FocusIcon';
import TrashIcon from './icons/Trash';
import PencilIcon from './icons/PencilIcon';
import { useState } from 'react';
import ShipmentIcon from './icons/ShipmentIcon';

const RowItemActionPopupNew = ({ isLast, showLoadEditForm, showCancelButton = true, bookingId, onConfirm, onReject, onCancel, onShipmentStatus }) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const [isRejecting, setIsRejecting] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [cancellationReason, setCancellationReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showShipmentModal, setShowShipmentModal] = useState(false);

  const baseBtnsClasses =
    'gap-1 text-sm leading-6 font-normal text-chineseBlack py-1';

  const handleConfirm = async () => {
    setIsConfirming(true);
    try {
      await onConfirm(bookingId);
    } finally {
      setIsConfirming(false);
    }
  };

  const handleReject = async () => {
    setIsRejecting(true);
    try {
      await onReject(bookingId, rejectionReason);
      setShowRejectModal(false);
      setRejectionReason('');
    } finally {
      setIsRejecting(false);
    }
  };

  const handleCancel = async () => {
    setIsCancelling(true);
    try {
      await onCancel(bookingId, cancellationReason);
      setShowCancelModal(false);
      setCancellationReason('');
    } finally {
      setIsCancelling(false);
    }
  };

  const handleShipmentStatus = async () => {
    try {
      await onShipmentStatus(bookingId);
    } catch (error) {
      console.error('Error handling shipment status:', error);
    }
  };

  return (
    <>
      <div
        className={cn(
          'absolute z-10 right-4 top-full py-1.5 px-2 pl-3 space-y-[2px] border border-lightSilver rounded-xl bg-white max-620:right-0 w-[192px]',
          isLast && '-top-16'
        )}
      >
        <Button 
          variant="flat" 
          className={baseBtnsClasses} 
          onClick={handleConfirm}
          disabled={isConfirming}
        >
          <PencilIcon width={15} height={15} className="mt-[2px]" /> 
          {isConfirming ? 'Potwierdzanie...' : 'Potwierdź'}
        </Button>

        <Button 
          variant="flat" 
          className={baseBtnsClasses}
          onClick={() => setShowRejectModal(true)}
          disabled={isRejecting}
        >
          <FocusIcon /> 
          {isRejecting ? 'Odrzucanie...' : 'Odrzuć'}
        </Button>

        {showCancelButton && (
          <Button 
            variant="flat" 
            className={baseBtnsClasses}
            onClick={() => setShowCancelModal(true)}
            disabled={isCancelling}
          >
            <TrashIcon width={15} height={15} className="mt-[2px]" />
            {isCancelling ? 'Anulowanie...' : 'Anuluj'}
          </Button>
        )}

        <Button 
          variant="flat" 
          className={baseBtnsClasses}
          onClick={handleShipmentStatus}
        >
          <ShipmentIcon width={15} height={15} className="mt-[2px]" />
          Shipment Status
        </Button>
      </div>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-96">
            <h3 className="text-lg font-semibold mb-4">Odrzuć rezerwację</h3>
            <textarea
              className="w-full p-2 border rounded mb-4"
              placeholder="Podaj powód odrzucenia..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <Button onClick={() => setShowRejectModal(false)}>Anuluj</Button>
              <Button onClick={handleReject} disabled={!rejectionReason.trim()}>
                Potwierdź
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-96">
            <h3 className="text-lg font-semibold mb-4">Anuluj rezerwację</h3>
            <textarea
              className="w-full p-2 border rounded mb-4"
              placeholder="Podaj powód anulowania..."
              value={cancellationReason}
              onChange={(e) => setCancellationReason(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <Button onClick={() => setShowCancelModal(false)}>Anuluj</Button>
              <Button onClick={handleCancel} disabled={!cancellationReason.trim()}>
                Potwierdź
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RowItemActionPopupNew;
