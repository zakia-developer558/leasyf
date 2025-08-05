'use client';

import { useEffect, useState } from 'react';
import ReviewSection from '@/components/general-sections/ReviewSection';
import { EmptyReviewsIcon } from '@/components/icons/EmptyReviewIcon';
import StarsRating from '@/components/StarsRating';

export const ReviewsList = ({ adId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReviews = async () => {
      if (!adId) return;
      
      try {
        setLoading(true);
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/review/ad-reviews/${adId}`
        );
        
        if (!response.ok) throw new Error('Failed to fetch reviews');
        
        const data = await response.json();
        
        if (data.status === "success") {
          setReviews(data.data || []);
        }
      } catch (err) {
        console.error('Error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [adId]);

  if (loading) return <div className="p-4 text-center">Loading reviews...</div>;
  if (error) return <div className="p-4 text-center text-red-500">Error: {error}</div>;

  if (reviews.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10">
        <EmptyReviewsIcon className="w-16 h-16 text-gray-400 mb-4" />
        <p className="text-gray-500 text-lg">No reviews available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {reviews.map((review) => (
        <ReviewItem key={review._id} review={review} />
      ))}
    </div>
  );
};

const ReviewItem = ({ review }) => {
  const date = new Date(review.createdAt).toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <ReviewSection>
      <div className="flex justify-between items-start">
        <div>
          <p className="font-bold">
            {review.fromUser?.first_name} {review.fromUser?.last_name}
          </p>
          <p className="text-sm text-gray-500 pt-1">{date}</p>
        </div>
        <StarsRating rating={review.adRating} />
      </div>
      
      <div className="py-4">
        <p>{review.adComment}</p>
      </div>
    </ReviewSection>
  );
};