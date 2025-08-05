"use client";
import { cn } from "@/lib/utils";
import Image from "next/image";
import SectionTitle from "./pages/SectionTitle";
import FeaturedTag from "./FeaturedTag";
import ShareIcon from "./icons/ShareIcon";
import WishlistHearthIcon from "./icons/WishlistHearthIcon";
import ProductImageGallery from "./ProductImageGallery";
import ProductDescription from "./ProductDescription";
import ProductSpecification from "./ProductSpecification";
import LenderInfoCard from "./LenderInfoCard";
import MapCard from "./MapCard";
import ProductRentCard from "./ProductRentCard";
import ProductAvailability from "./ProductAvailability";
import { useState } from "react";
import Modal from "./Modal";
import Contactus from "./ContactUs";

const ViewAdAnnouncementCard = ({ ad, user, ads }) => {
  const [showModal, setShowModal] = useState(false);

  // Fallbacks for missing data
  const images = ad?.photos && ad.photos.length > 0 ? ad.photos : ["/placeholder.png", "/placeholder.png", "/placeholder.png"];
  const category = ad?.category?.name || "Brak kategorii";
  const subcategory = ad?.subcategory?.name || "Brak podkategorii";
  const location = ad?.pickupLocation?.address || ad?.location?.address || "Brak lokalizacji";
  const description = ad?.description || "Brak opisu";
  const price = ad?.price || 0;
  const deposit = ad?.deposit || 0;
  const paymentMethods = ad?.paymentMethods?.join(", ") || "Brak danych";
  const minRentalPeriod = ad?.loanPeriod || ad?.rentalDuration || "Brak danych";

  // Calculate number of ads posted by the user
  const numberOfAdsPosted = Array.isArray(ads) ? ads.length : 0;

  // Lender data from user (not ad.createdBy)
  const lenderData = user
    ? {
        name: `${user.first_name || user.name || "Brak imienia"} ${user.last_name || ""}`.trim(),
        phoneNumber: user.phoneNumber || user.phone || "Brak telefonu",
        rating_score: user.sellerRating?.average || 0,
        reviews_count: user.sellerRating?.count || 0,
        used_leasy_from: user.createdAt
          ? new Date(user.createdAt).toLocaleDateString()
          : "Brak danych",
        location: location,
        languages: user.languages || "Brak danych",
        number_of_ads_posted: numberOfAdsPosted,
      }
    : {
        name: "Brak danych",
        phoneNumber: "Brak telefonu",
        rating_score: 0,
        reviews_count: 0,
        used_leasy_from: "Brak danych",
        location: location,
        languages: "Brak danych",
        number_of_ads_posted: 0,
      };

  // Specification items for ProductSpecification
  const specificationItems = [
    { label: "Kategoria", value: category },
    { label: "Podkategoria", value: subcategory },
    { label: "Metody Płatności", value: paymentMethods },
    { label: "Min. Okres Wypożyczenia", value: minRentalPeriod },
  ];

  // For ProductRentCard
  const boatDetails = {
    pricePerDay: price,
    rating: lenderData.rating_score,
    // reviews: lenderData.reviews_count,
    deposit: deposit,
  };

  return (
    <div className="px-6 sm:px-10">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 lg:gap-40 py-3 sm:py-4 lg:py-6">
        <div className="w-full sm:w-auto order-2 sm:order-1">
          <p className="text-sm sm:text-base font-normal">{location}</p>
          <SectionTitle className="font-bold text-xl sm:text-2xl lg:text-3xl uppercase">
            {ad?.title || "Brak tytułu"}
          </SectionTitle>
          <p className="text-sm sm:text-base font-normal">
            {category} . {subcategory}
          </p>
        </div>
        <div className="flex items-center gap-2 justify-center sm:justify-center w-full sm:w-auto order-1 sm:order-2">
          {ad?.isHighlighted && <FeaturedTag />}
          <div className="h-10 sm:h-[52px] w-10 sm:w-[52px] bg-[#F1F1F1] rounded-full flex justify-center items-center">
            <ShareIcon className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="h-10 sm:h-[52px] w-10 sm:w-[52px] bg-[#F1F1F1] rounded-full flex justify-center items-center">
            <WishlistHearthIcon className="w-5 h-5 sm:w-6 sm:h-6" stroke="#000000" />
          </div>
        </div>
      </div>
      <ProductImageGallery images={images} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-1 md:col-span-2">
          <ProductDescription description={description} />
          <ProductSpecification
            specificationItems={specificationItems}
            contractTemplate={ad?.contractTemplate}
            loanCondition={ad?.loanCondition}
          />
          <div className="flex flex-col md:flex-row gap-4 mt-6">
            <LenderInfoCard
              lenderData={lenderData}
              className="shadow-none p-0"
              showButton={true}
              showShareButton={false}
              showReviewButton={false}
              look2={true}
              onMessageClick={() => setShowModal(true)}
            />
            <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
              <Contactus tematRemoved={true} productpage={true} productdetails={ad?.title || ""} />
            </Modal>
            <MapCard
              coordinates={ad?.pickupLocation?.coordinates}
              address={ad?.pickupLocation?.address}
            />
          </div>
        </div>
        <div className="col-span-1 flex flex-col gap-6">
          <div className="relative">
            <ProductRentCard boatDetails={boatDetails} />
          </div>
          <div className="relative">
            <ProductAvailability />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewAdAnnouncementCard; 