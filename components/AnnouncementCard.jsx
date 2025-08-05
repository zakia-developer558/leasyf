"use client";
import { cn } from "@/lib/utils";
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
import AddOpinionButton from "./AddOpinionButton";
import { useState } from "react";
import Modal from "./Modal";
import Contactus from "./ContactUs";

const AnnouncementCard = ({ ad, isModal = false }) => {
  const [showContactModal, setShowContactModal] = useState(false);

  // Fallbacks for missing data
  const images = ad?.photos?.length > 0 ? ad.photos : ["/placeholder.png"];
  const category = ad?.category?.name || "Brak kategorii";
  const subcategory = ad?.subcategory?.name || "Brak podkategorii";
  const location = ad?.pickupLocation?.address || "Brak lokalizacji";
  const description = ad?.description || "Brak opisu";
  const price = ad?.price || 0;
  const deposit = ad?.deposit || 0;
  const paymentMethods = ad?.paymentMethods?.join(", ") || "Brak danych";
  const minRentalPeriod = ad?.loanPeriod || "Brak danych";

  // Lender data
  const lenderData = {
    name: `${ad?.createdBy?.first_name || ""} ${ad?.createdBy?.last_name || ""}`.trim() || "Brak danych",
    email: ad?.createdBy?.email || "Brak emaila",
    phone: ad?.createdBy?.phoneNumber || "Brak telefonu",
    rating_score: ad?.createdBy?.sellerRating?.average || 0,
    reviews_count: ad?.createdBy?.sellerRating?.count || 0,
    used_leasy_from: ad?.createdBy?.createdAt ? new Date(ad.createdBy.createdAt).toLocaleDateString() : "Brak danych",
    location: location,
    languages: ad?.createdBy?.languages || "Brak danych",
    number_of_ads_posted: ad?.createdBy?.publishedAdsCount || 0,
    adId: ad?._id || "unknown",
    productName: ad?.title || "Produkt"
  };

  return (
    <div className="px-6 sm:px-10">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 lg:gap-40 py-3 sm:py-4 lg:py-6">
        <div className="w-full sm:w-auto order-2 sm:order-1">
          <p className="text-sm sm:text-base font-normal">{location}</p>
          <SectionTitle className="font-bold text-xl sm:text-2xl lg:text-3xl uppercase">
            {ad?.title || "Brak tytułu"}
          </SectionTitle>
          <p className="text-sm sm:text-base font-normal">
            {category} • {subcategory}
          </p>
        </div>
        <div className="flex items-center gap-2 justify-center sm:justify-center w-full sm:w-auto order-1 sm:order-2">
          {ad?.isHighlighted && <FeaturedTag />}
          <button className="h-10 sm:h-[52px] w-10 sm:w-[52px] bg-[#F1F1F1] rounded-full flex justify-center items-center">
            <ShareIcon className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <button className="h-10 sm:h-[52px] w-10 sm:w-[52px] bg-[#F1F1F1] rounded-full flex justify-center items-center">
            <WishlistHearthIcon className="w-5 h-5 sm:w-6 sm:h-6" stroke="#000000" />
          </button>
        </div>
      </div>

      {/* Product gallery */}
      <ProductImageGallery images={images} />

      {/* Main content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-1 md:col-span-2 flex flex-col gap-4">
          <ProductDescription description={description} />
          <ProductSpecification
            specificationItems={[
              { label: "Kategoria", value: category },
              { label: "Podkategoria", value: subcategory },
              { label: "Metody Płatności", value: paymentMethods },
              { label: "Min. Okres Wypożyczenia", value: minRentalPeriod },
            ]}
          />
          
          {/* Lender info and map */}
          <div className="flex flex-col md:flex-row gap-4 mt-6">
            <LenderInfoCard
              lenderData={lenderData}
              onMessageClick={() => setShowContactModal(true)}
            />
            <MapCard coordinates={ad?.pickupLocation?.coordinates} />
          </div>

          {/* Reviews section */}
          {!isModal && <AddOpinionButton lenderData={lenderData} />}
        </div>

        {/* Sidebar */}
        <div className="col-span-1 flex flex-col gap-6">
          <ProductRentCard 
            boatDetails={{
              pricePerDay: price,
              rating: lenderData.rating_score,
              reviews: lenderData.reviews_count,
              deposit: deposit
            }} 
            adId={ad?._id} 
          />
          <ProductAvailability />
        </div>
      </div>

      {/* Contact modal */}
      <Modal isOpen={showContactModal} onClose={() => setShowContactModal(false)}>
        <Contactus 
          tematRemoved 
          productpage 
          productdetails={ad?.title} 
          lenderEmail={lenderData.email}
        />
      </Modal>
    </div>
  );
};

export default AnnouncementCard;