'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import DashboardPageTitle from '@/components/DashboardPageTitle';
import SearchInput from '@/components/SearchInput';
import Table from '@/components/Table';
import Pagination from '@/components/Pagination';
import RentalsInfo from '@/components/RentalsInfo';

const formatDate = (dateString) => {
  if (!dateString) return 'Brak danych';
  const date = new Date(dateString);
  return date.toLocaleDateString('pl-PL', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
};

const DashboardMainPage = () => {
  const [isLenderDetailsVisible, setIsLenderDetailsVisible] = useState(false);
  const [rentalsData, setRentalsData] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10); // 10 items per page
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchRentals = async () => {
      try {
        setIsLoading(true);
        const token = localStorage.getItem('token');
        
        if (!token) {
          throw new Error('Brak autoryzacji. Zaloguj się ponownie.');
        }

        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/book/renter`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (response.data?.success) {
          const mapped = (response.data.bookings || []).map((booking) => {
            const ownerName = booking.owner 
              ? `${booking.owner.first_name || ''} ${booking.owner.last_name || ''}`.trim() 
              : 'Brak danych';

            return {
              _id: booking._id,
              Nr: `#${booking._id.slice(-6)}`,
              produkt: booking.ad?.title || 'Brak danych',
              Status: booking.status || 'Brak danych',
              Data: formatDate(booking.createdAt),
              startDate: booking.startDate,
              endDate: booking.endDate,
              duration: booking.duration || 'Brak danych',
              koszt: `${booking.totalAmount || 0} zł`,
              deposit: booking.deposit || 0,
              owner: {
                ...booking.owner,
                name: ownerName,
                email: booking.owner?.email || 'Brak danych',
                phone: booking.owner?.phone || 'Brak danych'
              },
              ad: booking.ad,
              ownerId: booking.owner?._id || booking.owner?.id,
              adId: booking.ad?._id || booking.ad?.id,
            };
          });

          setRentalsData(mapped);
        } else {
          throw new Error('Nieprawidłowa odpowiedź z serwera');
        }
      } catch (error) {
        console.error('Error fetching rentals:', error);
        const errorMessage = error.response?.data?.message || error.message || 'Wystąpił błąd podczas pobierania danych';
        setError(errorMessage);
        toast.error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRentals();
  }, []);

  const showLenderDetails = (booking) => {
    window.scrollTo({top: 0});
    setSelectedBooking(booking);
    setIsLenderDetailsVisible(true);
  }

  const hideLenderDetails = () => {
    window.scrollTo({top: 0});
    setSelectedBooking(null);
    setIsLenderDetailsVisible(false);
  }

  const formatBookingData = (booking) => {
    if (!booking) return null;
    
    return {
      number: `#${booking.Nr}`,
      product: booking.produkt,
      status: booking.Status,
      order_date: booking.Data,
      lender: booking.owner,
      tenant: {
        name: booking.owner.name,
        email: booking.owner.email,
        phone: booking.owner.phone,
      },
      rent_items: [{
        id: booking._id,
        label: booking.produkt,
        image: booking.ad?.photos?.[0] || '/placeholder.png',
        reception__address: booking.ad?.pickupLocation?.address || 'Brak danych',
        return__address: booking.ad?.pickupLocation?.address || 'Brak danych',
        pickup_date: formatDate(booking.startDate),
        pickup_time: '00:00',
        return_date: formatDate(booking.endDate),
        return_time: '00:00',
        price_per_day: `${booking.ad?.price || 0} zł`,
        rent_days: booking.duration || Math.ceil((new Date(booking.endDate) - new Date(booking.startDate)) / (1000 * 60 * 60 * 24)),
        total_price: booking.koszt,
        deposit_price: `${booking.deposit || 0} zł`,
        final_price: booking.koszt,
        ownerId: booking.owner?._id || booking.owner?.id,
        adId: booking.ad?._id || booking.ad?.id,
      }],
    };
  };

  // Filter data based on search term
  const filteredData = rentalsData.filter(item =>
    Object.values(item).some(value =>
      value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Calculate pagination
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = filteredData.slice(startIndex, endIndex);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle search
  const handleSearch = (value) => {
    setSearchTerm(value);
    setCurrentPage(1); // Reset to first page when searching
  };

  return (
    <div>
      <Toaster position="top-right" />
      
      <div className='flex justify-between items-center gap-4'>
        <DashboardPageTitle title="Wypożyczenia" />
        <SearchInput 
          id="search-rentals" 
          placeholder="Szukaj..." 
          className='w-[260px]' 
          onChange={(e) => handleSearch(e.target.value)}
          value={searchTerm}
        />
      </div>

      {isLenderDetailsVisible ? (
        <div className="container mx-auto px-4 py-8">
          <p className="text-[16px] font-[400]">
            Ogłoszenie &gt; {selectedBooking?.produkt} &gt; Szczegóły Wypożyczenia
          </p>
          <h1 className="font-[700] text-[28px] uppercase">
            Szczegóły Wypożyczenia {selectedBooking?.Nr}
          </h1>
          <span className="text-[16px] font-[400]">
            Data złożenia zamówienia: {selectedBooking?.Data}
          </span>
          <RentalsInfo
            className="mt-8"
            rentalsData={formatBookingData(selectedBooking)}
            showOptions={false}
            showLenderDetails={true}
            hideLenderDetails={hideLenderDetails}
          />
        </div>
      ) : (
        <>
          {/* Loading and error states */}
          {isLoading && (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green mx-auto"></div>
              <p className="mt-4 text-gray-600">Ładowanie danych...</p>
            </div>
          )}
          
          {error && !isLoading && (
            <div className="text-center py-8">
              <p className="text-red-500 mb-4">{error}</p>
              <button 
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-green text-white rounded-md hover:bg-green-600 transition-colors"
              >
                Spróbuj ponownie
              </button>
            </div>
          )}

          {/* Table and pagination */}
          {!isLoading && !error && (
            <>
              {/* Pagination info */}
              <div className="mt-4 mb-4">
                <p className="text-sm text-gray-600">
                  Pokazuje {startIndex + 1} - {Math.min(endIndex, totalItems)} z {totalItems} wyników
                  {searchTerm && ` dla "${searchTerm}"`}
                </p>
              </div>

              {/* Table */}
              <Table 
                data={currentData} 
                className='mt-4' 
                showLenderDetails={showLenderDetails} 
              />
              
              {/* Pagination component */}
              {totalPages > 1 && (
                <Pagination 
                  totalItems={totalItems}
                  itemsPerPage={itemsPerPage}
                  currentPage={currentPage}
                  onPageChange={handlePageChange}
                  className='mt-8' 
                />
              )}

              {/* No results message */}
              {filteredData.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-600">
                    {searchTerm 
                      ? `Nie znaleziono wyników dla "${searchTerm}"` 
                      : 'Brak danych do wyświetlenia'
                    }
                  </p>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
};

export default DashboardMainPage; 