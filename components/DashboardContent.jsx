'use client';

import { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import DashboardPageTitle from '@/components/DashboardPageTitle';
import SearchInput from '@/components/SearchInput';
import Table from '@/components/Table';
import Pagination from '@/components/Pagination';
import RentalsInfo from '@/components/RentalsInfo';
import CarImage from "@/assets/car.png";
import axios from 'axios';
import { cn } from '@/lib/utils';
import Button from '@/components/Button';
import MessageIcon from '@/components/icons/MessageIcon';
import FocusIcon from '@/components/icons/FocusIcon';
import TruckIcon from './icons/TruckIcon';
import { formatDate, formatDateTime } from "@/utils/dateFormat";

// Embedded ShipmentModal component
const ShipmentModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    courier: '',
    trackingNumber: '',
    notes: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Create Shipment</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Courier</label>
            <input
              type="text"
              name="courier"
              value={formData.courier}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Tracking Number</label>
            <input
              type="text"
              name="trackingNumber"
              value={formData.trackingNumber}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              rows="3"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};



export default function DashboardContent() {
  const [isLenderDetailsVisible, setIsLenderDetailsVisible] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isShipmentModalOpen, setIsShipmentModalOpen] = useState(false);

  // Pagination state and logic
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalItems = bookings.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = bookings.slice(startIndex, endIndex);

  const showLenderDetails = async (booking) => {
    window.scrollTo({ top: 0 });
    setLoading(true);
    
    try {
      const token = localStorage.getItem('token');
      const bookingId = booking._id || booking.id;
      
      if (!bookingId) {
        throw new Error('Booking ID is missing');
      }

      // First API call: Get booking details
      const bookingResponse = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/book/${bookingId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const bookingData = bookingResponse.data.data.booking;
      const renterEmail = bookingData.renterContact?.email;

      let profileData = null;
      
      // Second API call: Get profile by email if email exists
      if (renterEmail) {
        try {
          const profileResponse = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/auth/get-profile-by-email?email=${renterEmail}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          profileData = profileResponse.data.user;
        } catch (profileError) {
          console.warn('Failed to fetch profile data:', profileError);
          // Continue without profile data
        }
      }

      // Transform and set the booking data
      setSelectedBooking({
        number: `#${bookingData.id || 'N/A'}`,
        product: bookingData.ad?.title || 'N/A',
        status: bookingData.status || 'N/A',
        order_date: new Date(bookingData.createdAt).toLocaleDateString() || 'N/A',
        lender: {
          name: profileData ? `${profileData.first_name || ''} ${profileData.last_name || ''}`.trim() : 'N/A',
          email: renterEmail || 'N/A',
          phoneNumber: bookingData.renterContact?.phone || profileData?.phoneNumber || 'N/A',
          rating_score: profileData?.sellerRating?.average || 0,
          reviews_count: profileData?.sellerRating?.count || 0,
          used_leasy_from: profileData ? new Date(profileData.createdAt).toLocaleDateString() : 'N/A',
          location: profileData?.address || 'N/A',
          languages: 'N/A', // Not available in API response
          number_of_ads_posted: 0, // Not available in API response
          avatar: '/avatar.png', // Default avatar
        },
        tenant: {
          name: bookingData.renter ? `${bookingData.renter.first_name || ''} ${bookingData.renter.last_name || ''}`.trim() : 'N/A',
          email: bookingData.renter?.email || 'N/A',
          phone: bookingData.renter?.phoneNumber || 'N/A',
        },
        rent_items: [
          {
            id: bookingData.id || 0,
            label: bookingData.ad?.title || 'N/A',
            image: bookingData.ad?.photos?.[0] || CarImage,
            reception__address: bookingData.ad?.pickupLocation?.address || 'N/A',
            return__address: bookingData.ad?.returnLocation?.address || 'N/A',
            pickup_date: new Date(bookingData.startDate).toLocaleDateString() || 'N/A',
            pickup_time: new Date(bookingData.startDate).toLocaleTimeString() || 'N/A',
            return_date: new Date(bookingData.endDate).toLocaleDateString() || 'N/A',
            return_time: new Date(bookingData.endDate).toLocaleTimeString() || 'N/A',
            price_per_day: `${bookingData.ad?.price || 'N/A'} zł`,
            rent_days: bookingData.duration || 0,
            total_price: `${bookingData.totalAmount || 'N/A'} zł`,
            deposit_price: `${bookingData.deposit || 'N/A'} zł`,
            final_price: `${(bookingData.totalAmount + bookingData.deposit) || 'N/A'} zł`,
          },
        ],
      });
      
      setIsLenderDetailsVisible(true);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to fetch booking details');
      toast.error('Failed to load booking details');
    } finally {
      setLoading(false);
    }
  };

  const hideLenderDetails = () => {
    window.scrollTo({ top: 0 });
    setSelectedBooking(null);
    setIsLenderDetailsVisible(false);
  };

  const handleCreateShipment = (shipmentData) => {
    console.log('Shipment created:', shipmentData);
    // Replace with API call:
    // await axios.post('/api/shipments', shipmentData);
  };

  useEffect(() => {
    const fetchBookings = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Authentication token not found. Please log in.');
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/book/renter`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBookings(response.data.bookings);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch data. Please check your token and try again.');
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <Toaster position="top-right" />
      <div className='flex justify-between items-center gap-4'>
        <DashboardPageTitle title="Rentals - Details" />
        <SearchInput id="search-rentals" placeholder="What are you looking for...?" className='w-[260px]' />
      </div>
      {isLenderDetailsVisible ? (
        <div className="container mx-auto px-4 py-8">
          <div className="text-[16px] font-[400] mb-2">
            Ad &gt; SPORT CRUISER &gt; Confirm Rental &gt; Rental #{selectedBooking.number}
          </div>
          <div className="flex items-center gap-4 mb-2">
            <h1 className="font-[700] text-[28px] uppercase">
              RENTAL CONFIRMATION #{selectedBooking.number}
            </h1>
            <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">
              {selectedBooking.status}
            </span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-[16px] font-[400]">Date of order: {selectedBooking.order_date}</span>
            <span className="text-red-600 text-sm cursor-pointer">Report a problem with your order to Leasy</span>
          </div>
          <RentalsInfo
            className="mt-8"
            rentalsData={selectedBooking}
            showOptions={true}
            showLenderDetails={true}
            hideLenderDetails={hideLenderDetails}
            islogin={false}
            confirmRental={false}
            autoPayMethod={false}
          />
          <div className="mt-8">
            <button onClick={hideLenderDetails} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
              Back to list
            </button>
          </div>
        </div>
      ) : (
        <>
          <Table
            data={currentData.map((booking) => {
              const pickupDateTime = formatDateTime(booking.startDate);
              const returnDateTime = formatDateTime(booking.endDate);
              return {
                _id: booking._id, // Keep for modal but don't display in table
                label: booking.ad?.title || 'N/A',
                image: (
                  <img
                    src={booking.ad?.photos?.[0] || CarImage}
                    alt={booking.ad?.title || 'Rental Image'}
                    style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '25px' }}
                  />
                ),
                Status: booking.status || 'N/A',
                pickup_date: pickupDateTime.date,
                pickup_time: pickupDateTime.time,
                return_date: returnDateTime.date,
                return_time: returnDateTime.time,
                price_per_day: `${booking.ad?.price || 'N/A'} zł`,
                rent_days: booking.duration || 0,
                total_price: `${booking.totalAmount || 'N/A'} zł`,
                deposit_price: `${booking.deposit || 'N/A'} zł`,
                final_price: `${(booking.totalAmount + booking.deposit) || 'N/A'} zł`,
                ownerId: booking.owner?._id || booking.owner?.id,
                adId: booking.ad?._id || booking.ad?.id,
              };
            })}
            className='mt-4'
            showLenderDetails={showLenderDetails}
          />
          <Pagination
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            className='mt-8'
          />
        </>
      )}
      <ShipmentModal
        isOpen={isShipmentModalOpen}
        onClose={() => setIsShipmentModalOpen(false)}
        onSubmit={handleCreateShipment}
      />
    </div>
  );
} 