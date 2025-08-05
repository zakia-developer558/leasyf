"use client"

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import Glide from "@glidejs/glide";
import "@glidejs/glide/dist/css/glide.core.min.css";
import "@glidejs/glide/dist/css/glide.theme.min.css";
import styles from "./ProductCard.module.css";
import Button from "@/components/Button";
import StarsRating from "@/components/StarsRating";
import { useRouter } from "next/navigation";
import Image from "next/image";
import WishlistHearthIcon from "@/components/icons/WishlistHearthIcon";
import LocationIcon from "./icons/LocationIcon";
import DeleteAccountPopup from "@/components/DeleteAccountPopup";

const ProductCard = ({ product, isFirstProduct }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const glideRef = useRef(null);
  const glideInstanceRef = useRef(null);
  const [isInWishList, setIsInWishList] = useState(product.isInWishlist);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [reviewsData, setReviewsData] = useState({
    count: 0,
    averageRating: 0
  });
  const [loadingReviews, setLoadingReviews] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoadingReviews(true);
        const token = localStorage.getItem('token');
        const response = await fetch(
          `http://localhost:5000/api/v1/review/ad-reviews/${product.id}`,
          {
            headers: token ? { 'Authorization': `Bearer ${token}` } : {}
          }
        );

        if (!response.ok) {
          throw new Error('Failed to fetch reviews');
        }

        const data = await response.json();
        if (data.status === 'success') {
          // Calculate average rating
          const ratings = data.data.map(review => review.adRating);
          const average = ratings.length > 0 
            ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1)
            : 0;
          
          setReviewsData({
            count: data.results,
            averageRating: parseFloat(average)
          });
        }
      } catch (error) {
        console.error('Error fetching reviews:', error);
      } finally {
        setLoadingReviews(false);
      }
    };

    fetchReviews();
  }, [product.id]);

  const toggleIsInWishList = () => {
    if (isInWishList) {
      setShowConfirmModal(true);
    } else {
      setIsInWishList(true);
    }
  };

  const handleConfirmRemove = () => {
    setIsInWishList(false);
    setShowConfirmModal(false);
  };

  const handleCancelRemove = () => {
    setShowConfirmModal(false);
  };

  useEffect(() => {
    const initializeCarousel = () => {
      glideInstanceRef.current = new Glide(glideRef.current, {
        type: "carousel",
        gap: 0,
        perView: 1,
      });

      glideInstanceRef.current.on("run.after", () => {
        setActiveSlide(glideInstanceRef.current.index);
      });

      glideInstanceRef.current.mount();
    };

    initializeCarousel();

    return () => {
      if (glideInstanceRef.current) {
        glideInstanceRef.current.destroy();
      }
    };
  }, []);

  const truncateDescription = (desc, maxLength = 100) => {
    if (!desc) return '';
    return desc.length > maxLength ? desc.slice(0, maxLength) + '...' : desc;
  };

  const generateSlug = () => {
    return `${product.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')}_${product.id}`;
  };

  return (
    <>
      <DeleteAccountPopup
        isOpen={showConfirmModal}
        onClose={handleCancelRemove}
        children={"Chcesz usunąć z Ulubionych?"}
      />

      <div className={`w-full h-full flex flex-col ${isFirstProduct ? "bg-green text-white rounded-xl" : ""}`}>
        <div
          ref={glideRef}
          className="relative h-[236px] rounded-xl overflow-hidden max-620:h-[180px]"
        >
          <div className={cn("glide__track", styles.glideTrack)} data-glide-el="track">
            <div className={cn("glide__slides", styles.glideSlides)}>
              {product.images.map((image, index) => (
                <Image
                  key={index}
                  src={image}
                  alt=""
                  width={400}
                  height={236}
                  className="w-full h-full object-cover"
                />
              ))}
            </div>
          </div>

          <Button
            onClick={toggleIsInWishList}
            variant="flat"
            className={`absolute z-10 top-3 right-3 p-0 w-8 h-8 flex justify-center items-center rounded-full`}
          >
            <WishlistHearthIcon
              fill={isInWishList ? "#B6BCC7" : "transparent"}
              stroke={isInWishList ? "#B6BCC7" : "#FCFCFC"}
              className="drop-shadow-lg"
            />
          </Button>

          <div className={cn("glide__bullets", styles.bullets)} data-glide-el="controls[nav]">
            {product.images.map((_, index) => (
              <button
                key={index}
                className={cn(
                  "glide__bullet",
                  styles.bullet,
                  index === activeSlide && styles.bulletActive
                )}
                data-glide-dir={`=${index}`}
              ></button>
            ))}
          </div>
        </div>

        <div className={`mt-3 flex flex-col grow ${isFirstProduct ? "px-2 pb-2" : ""}`}>
          <div className="flex flex-wrap justify-between gap-x-4 text-chineseBlack">
            <h3 className={`font-bold ${isFirstProduct ? "text-white" : ""}`}>{product.title}</h3>
            {loadingReviews ? (
              <div className="flex items-center">
                <div className="animate-pulse h-4 w-20 bg-gray-200 rounded"></div>
              </div>
            ) : (
              <StarsRating
                rating={reviewsData.averageRating}
                reviewsCount={reviewsData.count}
                className={`${isFirstProduct ? "text-white" : ""}`}
              />
            )}
          </div>
          <p className={`mt-1 ${isFirstProduct ? "text-white" : ""} line-clamp-2 sm:line-clamp-none`}>
            {truncateDescription(product.description)}
          </p>

          <p className={`mt-1 mb-1 text-independence flex gap-1 text-gray-400 text-[15px] lg:items-center md:items-center sm:items-start ${isFirstProduct ? "text-white" : ""} hidden sm:flex`}>
            <LocationIcon className="lg:h-4 lg:w-4 md:h-3 md:w-3 sm:h-2 sm:w-2" fill={isFirstProduct ? "#FFFFFF" : "#9CA3AF"} />
            {product.location}
          </p>

          <div className="flex gap-4 justify-between items-end mt-auto max-620:flex-col max-620:items-start max-620:gap-2">
            <p className="text-lg font-bold">
              {product.price_per_day}{" "}
              <span className="text-base text-independence font-normal">
                /dzień
              </span>
            </p>
            <Button
              onClick={() => router.push(`/productdetails?_id=${generateSlug()}`)}
              className={`py-1 rounded-lg text-lotion max-620:w-full ${isFirstProduct ? "bg-castletonGreen" : ""}`}
            >
              Wypożycz
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCard;