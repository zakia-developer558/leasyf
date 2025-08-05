"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

// Array of carousel images
// const images = ["/aboutus1.jpeg", "/aboutus2.jpeg"];

const MobileCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  // Auto-slide every 3 seconds
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setFade(false);
  //     setTimeout(() => {
  //       setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  //       setFade(true);
  //     }, 300);
  //   }, 3000);

  //   return () => clearInterval(interval);
  // }, []);

  return (
    <div className="relative flex justify-center items-center">
      {/* Mobile Image */}
      <Image
        src="/Samsung.png"
        alt="Samsung Mobile"
        width={380}
        height={700}
        className="relative z-10"
      />

      {/* Display only the mobile logo image */}
      <div className="absolute h-[760px] overflow-hidden rounded-[40px] shadow-lg z-20 bg-[#F6F5EE] w-[360px] flex justify-center items-center">
        <Image
          src="/mobilelogo.png"
          alt={`Mobile Logo`}
          width={380}
          height={700}
          className="h-[100%] w-[300px] object-contain"
        />
      </div>

      {/* Removed carousel and manual navigation buttons */}
    </div>
  );
};

export default MobileCarousel;
