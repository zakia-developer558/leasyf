import { useState, useEffect } from "react";
import Table_loan from "../Table_loan";
import Pagination from "../Pagination";
import { Star } from 'lucide-react';

const Aboutyou = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    owner: { totalReviews: 0, averageRating: "0.0" },
    ads: { totalReviews: 0, averageRating: "0.0" }
  });

  useEffect(() => {
    const fetchOwnerReviews = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        if (!token) {
          throw new Error('No authentication token found');
        }

        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/review/owner-reviews`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error('Failed to fetch reviews');
        }

        const result = await response.json();
        if (result.status === 'success') {
          setReviews(result.data.reviews);
          setStats(result.data.stats);
        }
      } catch (err) {
        setError(err.message);
        console.error('Error fetching reviews:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOwnerReviews();
  }, []);

  // Transform reviews data for the table
  const tableData = reviews.map((review, index) => ({
    id: index + 1,
    date: new Date(review.createdAt).toLocaleDateString('pl-PL', {
      weekday: 'short',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }),
    reviewer: `${review.fromUser.first_name} ${review.fromUser.last_name}`,
    product: review.ad.title,
    productRating: review.adRating,
    ownerRating: review.ownerRating,
    comment: review.ownerComment,
    editable: review.editable
  }));

  return (
    <div className="p-4">
      {/* Stats Section */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Your Review Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-gray-200 p-4 rounded-lg bg-gray-50">
            <h3 className="font-medium text-gray-700 mb-2">Your Ratings as Owner</h3>
            <div className="flex items-center">
              <div className="flex items-center mr-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(parseFloat(stats.owner.averageRating)) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                  />
                ))}
              </div>
              <div>
                <span className="text-3xl font-bold mr-2">{stats.owner.averageRating}</span>
                <span className="text-sm text-gray-500">({stats.owner.totalReviews} reviews)</span>
              </div>
            </div>
          </div>
          <div className="border border-gray-200 p-4 rounded-lg bg-gray-50">
            <h3 className="font-medium text-gray-700 mb-2">Your Product Ratings</h3>
            <div className="flex items-center">
              <div className="flex items-center mr-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(parseFloat(stats.ads.averageRating)) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                  />
                ))}
              </div>
              <div>
                <span className="text-3xl font-bold mr-2">{stats.ads.averageRating}</span>
                <span className="text-sm text-gray-500">({stats.ads.totalReviews} reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loans Section - Empty for now */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Loans</h2>
        <div className="text-gray-500 italic">
          Loan information will be displayed here in future updates.
        </div>
      </div>

      {/* Reviews Table */}
      {loading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : error ? (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded" role="alert">
          <p className="font-medium">Error loading reviews</p>
          <p>{error}</p>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <Table_loan 
              data={tableData} 
              className="mt-4" 
              iconType="pencil" 
            />
          </div>
          {reviews.length > 0 && (
            <Pagination 
              totalItems={reviews.length} 
              className="mt-6"
              itemsPerPage={10}
            />
          )}
        </>
      )}
    </div>
  );
};

export default Aboutyou;