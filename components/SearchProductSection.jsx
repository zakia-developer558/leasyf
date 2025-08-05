"use client";

import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import { formatDateForAPI } from "@/utils/dateFormat";
import { toast } from 'react-hot-toast';

const SearchProductSection = ({ searchParams }) => {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const fetchAds = async () => {
      try {
        setLoading(true);
        setError(null);

        // Filter out unwanted parameters like _rsc
        const filteredParams = { ...searchParams };
        delete filteredParams._rsc;

        // Construct query parameters
        const queryParams = new URLSearchParams();
        
        // Add search parameters if they exist and are not empty
        if (filteredParams.title?.trim()) {
          queryParams.append('title', filteredParams.title.trim());
        }
        
        if (filteredParams.location?.trim()) {
          // Send location as a string
          queryParams.append('location', JSON.stringify(filteredParams.location.trim()));
        }
        
        // Format dates and availability
        if (filteredParams.startDate && filteredParams.endDate) {
          const startDate = new Date(filteredParams.startDate);
          const endDate = new Date(filteredParams.endDate);
          
          // Validate dates
          if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
            // Check if end date is after start date
            if (endDate >= startDate) {
              // Format dates as YYYY-MM-DD
              const formattedStartDate = startDate.toISOString().split('T')[0];
              const formattedEndDate = endDate.toISOString().split('T')[0];
              
              queryParams.append('startDate', formattedStartDate);
              queryParams.append('endDate', formattedEndDate);

              // Add availability object
              const availability = {
                months: [
                  startDate.toLocaleString('en-US', { month: 'long' }),
                  endDate.toLocaleString('en-US', { month: 'long' })
                ],
                daysOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
              };
              
              queryParams.append('availability', JSON.stringify(availability));
            } else {
              if (mounted) {
                toast.error('Data końcowa musi być późniejsza niż data początkowa');
                setError('Nieprawidłowy zakres dat');
              }
              setLoading(false);
              return;
            }
          }
        }

        // Optional parameters
        if (filteredParams.category?.trim()) {
          queryParams.append('category', filteredParams.category.trim());
        }
        if (filteredParams.priceMin) {
          queryParams.append('priceMin', filteredParams.priceMin);
        }
        if (filteredParams.priceMax) {
          queryParams.append('priceMax', filteredParams.priceMax);
        }

        // If no search parameters are provided, fetch all ads
        if (queryParams.toString() === '') {
          const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/ad/ad-ranking`);
          if (!response.ok) {
            throw new Error('Nie udało się pobrać ogłoszeń');
          }
          const data = await response.json();
          setAds(data.ads || []);
          return;
        }

        // Use the correct API endpoint for search
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/ad/search?${queryParams}`);
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          if (response.status === 500) {
            throw new Error('Wystąpił błąd serwera. Spróbuj ponownie później.');
          }
          throw new Error(errorData.message || 'Nie udało się wyszukać ogłoszeń');
        }

        const data = await response.json();
        
        if (!data.success) {
          throw new Error(data.message || 'Nie udało się wyszukać ogłoszeń');
        }

        // Handle the response structure
        setAds(data.results || []);
        setPagination(data.pagination || null);
      } catch (err) {
        console.error('Error fetching search results:', err);
        setError(err.message);
        if (mounted) {
          toast.error(err.message || 'Wystąpił błąd podczas wyszukiwania');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAds();
  }, [searchParams, mounted]);

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green"></div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500 mb-4">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-green text-white rounded-md hover:bg-green-600 transition-colors"
        >
          Spróbuj ponownie
        </button>
      </div>
    );
  }

  if (ads.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600 text-lg">Nie znaleziono ogłoszeń spełniających kryteria wyszukiwania.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Pagination info */}
      {pagination && (
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Pokazuje {((pagination.page - 1) * pagination.limit) + 1} - {Math.min(pagination.page * pagination.limit, pagination.total)} z {pagination.total} wyników
          </p>
        </div>
      )}
      
      {/* Results grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ads.map((ad) => {
          // Transform the API response to match ProductCard expectations
          const transformedProduct = {
            id: ad._id,
            title: ad.title,
            description: ad.description,
            price_per_day: `${ad.price} zł`,
            images: ad.photos || [],
            location: ad.pickupLocation?.address || 'Brak lokalizacji',
            isInWishlist: false,
            rating: ad.rankingData?.score ? Math.min(5, Math.max(0, ad.rankingData.score / 25)) : 0,
            reviewsCount: ad.rankingData?.engagement?.viewCount || 0,
            createdBy: ad.createdBy,
            category: ad.category,
            isHighlighted: ad.isHighlighted || false,
          };

          return (
            <ProductCard key={ad._id} product={transformedProduct} />
          );
        })}
      </div>

      {/* Pagination controls */}
      {pagination && pagination.pages > 1 && (
        <div className="flex justify-center mt-8">
          <div className="flex space-x-2">
            {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`px-3 py-2 rounded-md ${
                  page === pagination.page
                    ? 'bg-green text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
                onClick={() => {
                  // Handle pagination click - you might need to implement this
                  console.log(`Navigate to page ${page}`);
                }}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchProductSection;
