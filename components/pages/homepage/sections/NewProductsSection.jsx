'use client';

import ProductCard from '@/components/ProductCard';
import SectionTitle from '@/components/pages/SectionTitle';
import Button from '@/components/Button';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const NewProductsSection = () => {
  const [ads, setAds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAds = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem('token');
        const headers = {};
        if (token) headers['Authorization'] = `Bearer ${token}`;
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/ad/ad-ranking`,
          { headers }
        );
        if (response.data && response.data.success) {
          setAds(response.data.ads || []);
        } else {
          throw new Error(response.data?.message || 'Failed to fetch ads');
        }
      } catch (err) {
        console.error('Error fetching ads:', err);
        const errMsg = err.response?.data?.message || err.message || 'An error occurred while fetching ads.';
        setError(errMsg);
        toast.error(errMsg);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAds();
  }, []);

  if (isLoading) {
    return <div className="text-center py-10">Ładowanie ogłoszeń...</div>;
  }
  if (error) {
    return <div className="text-center py-10 text-red-600">Błąd: {error}</div>;
  }
  if (ads.length === 0) {
    return <div className="text-center py-10">Nie znaleziono żadnych ogłoszeń.</div>;
  }

  // Sort ads by createdAt descending and take the first 8
  const sortedAds = [...ads].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8);

  return (
    <section className="px-7 py-8 flex flex-col max-620:px-4">
      <SectionTitle>Nowo dodane</SectionTitle>
      <p className="mt-2 text-raisinBlack capitalize">
        Przeglądaj nowo dodane ogłoszenia
      </p>

      <ul className="mt-6 grid grid-cols-4 gap-x-5 gap-y-8 max-1250:grid-cols-3 max-768:grid-cols-2 max-620:gap-x-3">
        {sortedAds.map((ad, index) => {
          const productCardProps = {
            id: ad._id,
            title: ad.title,
            description: ad.description,
            location: ad.location?.address || ad.pickupLocation?.address || 'Brak lokalizacji',
            price_per_day: `${ad.price} zł`,
            images: ad.photos && ad.photos.length > 0 ? ad.photos : [],
            isInWishlist: false,
            rating: ad.rankingData?.score ? Math.min(5, Math.max(0, ad.rankingData.score / 25)) : 0,
            reviewsCount: ad.rankingData?.engagement?.viewCount || 0,
          };
          return (
            <li key={ad._id}>
              <ProductCard product={productCardProps} />
            </li>
          );
        })}
      </ul>

      <Button
        path="/search"
        className="inline-flex mx-auto mt-10 min-w-[204px] min-h-[60px] uppercase rounded-xl"
      >
        Zobacz więcej
      </Button>
    </section>
  );
};

export default NewProductsSection;
