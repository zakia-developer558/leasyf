import React, { useEffect, useState } from 'react';
import SectionTitle from './pages/SectionTitle';
import ProductCard from './ProductCard';
import Button from './Button';
import axios from 'axios';

const ProductDetailsProducts = ({ currentProductId }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/ad/ad-ranking`
        );
        if (response.data && response.data.success) {
          setProducts(response.data.ads || []);
        }
      } catch (err) {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter out the current product and limit to 4
  const filteredProducts = products
    .filter(product => product._id !== currentProductId)
    .slice(0, 4);

  return (
    <section className="px-7 py-8 flex flex-col max-620:px-4">
      <div className='flex justify-between'>
        <SectionTitle>Nowo dodane</SectionTitle>
        <p className="mt-2 text-raisinBlack capitalize">
          Zobacz więcej
        </p>
      </div>

      {loading ? (
        <div className="text-center py-10">Ładowanie produktów...</div>
      ) : (
        <ul className="mt-6 grid grid-cols-4 gap-x-5 gap-y-8 max-1250:grid-cols-3 max-768:grid-cols-2 max-620:gap-x-3">
          {filteredProducts.map(product => (
            <li key={product._id}>
              <ProductCard
                product={{
                  id: product._id,
                  title: product.title,
                  description: product.description,
                  location: product.location?.address || product.pickupLocation?.address || 'Brak lokalizacji',
                  price_per_day: `${product.price} zł`,
                  images: product.photos && product.photos.length > 0 ? product.photos : [],
                  isInWishlist: false,
                  rating: product.rankingData?.score ? Math.min(5, Math.max(0, product.rankingData.score / 25)) : 0,
                  reviewsCount: product.rankingData?.engagement?.viewCount || 0,
                }}
              />
            </li>
          ))}
        </ul>
      )}

      <Button
        path="/search"
        className="inline-flex mx-auto mt-10 min-w-[204px] min-h-[60px] uppercase rounded-xl"
      >
        ZOBACZ WIĘCEJ
      </Button>
    </section>
  );
};

export default ProductDetailsProducts;
