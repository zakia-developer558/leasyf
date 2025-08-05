'use client';

import { useEffect, useState } from 'react';
import StarsRating from './StarsRating';
import { EmptyReviewsIcon } from '@/components/icons/EmptyReviewIcon';

export const RatingBox = ({ adId }) => {
  const [averageRating, setAverageRating] = useState(0);
  const [reviewsCount, setReviewsCount] = useState(0);
  const [ratingData, setRatingData] = useState([
    { rating: 5, count: 0, percent: 0 },
    { rating: 4, count: 0, percent: 0 },
    { rating: 3, count: 0, percent: 0 },
    { rating: 2, count: 0, percent: 0 },
    { rating: 1, count: 0, percent: 0 }
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRatingSummary = async () => {
      if (!adId) return;
      
      try {
        setLoading(true);
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/review/ad-reviews/${adId}`
        );
        
        const data = await response.json();
        
        if (data.status === "success") {
          // Calculate average rating from all reviews
          const reviews = data.data;
          const totalReviews = reviews.length;
          
          if (totalReviews > 0) {
            const totalAdRating = reviews.reduce((sum, review) => sum + review.adRating, 0);
            const avgRating = totalAdRating / totalReviews;
            setAverageRating(parseFloat(avgRating.toFixed(1)));
            setReviewsCount(totalReviews);
            
            // Calculate rating distribution
            const ratingCounts = {
              5: 0,
              4: 0,
              3: 0,
              2: 0,
              1: 0
            };
            
            reviews.forEach(review => {
              ratingCounts[review.adRating]++;
            });
            
            setRatingData(
              [5, 4, 3, 2, 1].map(rating => ({
                rating,
                count: ratingCounts[rating],
                percent: Math.round((ratingCounts[rating] / totalReviews) * 100)
              }))
            );
          } else {
            // No reviews case
            setAverageRating(0);
            setReviewsCount(0);
            setRatingData([
              { rating: 5, count: 0, percent: 0 },
              { rating: 4, count: 0, percent: 0 },
              { rating: 3, count: 0, percent: 0 },
              { rating: 2, count: 0, percent: 0 },
              { rating: 1, count: 0, percent: 0 }
            ]);
          }
        }
      } catch (err) {
        console.error('Error fetching ratings:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRatingSummary();
  }, [adId]);

  if (loading) {
    return (
      <div className="w-full max-w-md p-4">
        <div className="animate-pulse">
          <div className="h-8 w-20 bg-gray-200 rounded mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="h-4 w-8 bg-gray-200 rounded"></div>
                <div className="flex-1 h-2 bg-gray-200 rounded-full"></div>
                <div className="h-4 w-8 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md p-4 bg-white rounded-lg shadow-sm">
      <div className="flex items-start gap-4 mb-6">
        <div className="text-4xl font-bold text-gray-800">
          {averageRating.toFixed(1)}
        </div>
        <div className="flex flex-col">
          <StarsRating rating={Math.round(averageRating)} />
          <span className="text-sm text-gray-600 mt-1">
            {reviewsCount} {reviewsCount === 1 ? 'review' : 'reviews'}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {ratingData.map(({ rating, count, percent }) => (
          <div key={rating} className="flex items-center gap-3">
            <span className="text-sm w-8 font-medium text-gray-700">
              {rating} ★
            </span>
            <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-yellow-400 rounded-full" 
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="text-xs text-gray-500 w-8 text-right">
              {count > 0 ? `${percent}%` : '0%'}
            </span>
          </div>
        ))}
      </div>

      {reviewsCount === 0 && (
        <div className="mt-6 text-center py-4">
          <EmptyReviewsIcon className="mx-auto w-10 h-10 mb-3 text-gray-400" />
          <p className="text-gray-500">No Ratings yet</p>
          <p className="text-sm text-gray-400 mt-1">
            Be the first to review this product
          </p>
        </div>
      )}
    </div>
  );
};