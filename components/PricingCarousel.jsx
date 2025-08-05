"use client";
import { useEffect, useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PricingCard from "./PricingCard";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const PricingCarousel = ({ selectedPlans }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Create references for navigation buttons and swiper
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  // Reset activeIndex and Swiper position when selectedPlans changes
  useEffect(() => {
    setActiveIndex(0);
    if (swiperRef.current) {
      swiperRef.current.slideTo(0);
    }
  }, [selectedPlans]);

  return (
    <div className="relative w-full max-w-5xl mx-auto block sm:hidden">
      <style jsx global>{`
        .swiper-pagination-bullet {
          background: #808080 !important;
        }
        .swiper-pagination-bullet-active {
          background: #15A46D !important;
        }
      `}</style>
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        modules={[Navigation, Pagination]}
        spaceBetween={-90}
        slidesPerView={1.2}
        centeredSlides={true}
        loop={selectedPlans.length > 4}
        pagination={{ clickable: true }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="py-5 h-[500px] rounded-[26px]"
        breakpoints={{
          640: {
            slidesPerView: 1.2,
          },
          768: {
            slidesPerView: 1.2,
          },
        }}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
      >
        {selectedPlans.map((plan, index) => (
          <SwiperSlide
            key={index}
            className={`flex justify-center relative transition-all duration-300 ease-in-out ${
              activeIndex === index ? "z-50" : "z-10"
            }`}
          >
            <div
              className={`w-[80%] sm:w-[60%] lg:w-[50%] scale-95 rounded-[26px] p-5 transition-all duration-300 ease-in-out relative ${
                activeIndex === index ? "scale-100" : "scale-95"
              }`}
              style={{
                marginRight: index === selectedPlans.length - 1 ? 0 : "20px", // Add margin to right of each card, except the last one
              }}
            >
              <PricingCard {...plan} isHighlighted={activeIndex === index} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation Buttons */}
      <div className="absolute inset-0 flex justify-between items-center px-4 pointer-events-none z-20">
        <button
          ref={prevRef} // Attach the ref for the previous button
          className={`p-2 rounded-full shadow-md transition-all duration-300 pointer-events-auto ${
            activeIndex === 0
              ? "bg-gray-300 cursor-not-allowed opacity-50"
              : "bg-gradient-to-r from-green to-castletonGreen hover:scale-110 text-white"
          }`}
          disabled={activeIndex === 0} // Disable if first item
        >
          <ChevronLeft size={15} />
        </button>

        <button
          ref={nextRef} // Attach the ref for the next button
          className={`p-2 rounded-full shadow-md transition-all duration-300 pointer-events-auto ${
            activeIndex === selectedPlans.length - 1
              ? "bg-gray-300 cursor-not-allowed opacity-50"
              : "bg-gradient-to-r from-green to-castletonGreen hover:scale-110 text-white"
          }`}
          disabled={activeIndex === selectedPlans.length - 1} // Disable if last item
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
};

export default PricingCarousel;
