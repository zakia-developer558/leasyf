import React from "react";
import Image from "next/image";

function ProductImageGallery({ images, description }) {
  return (
    <div className="grid grid-cols-3 gap-2 p-4 sm:p-0">
      {/* Main large image - takes up 3 columns */}
      <div className="col-span-2 aspect-[4/3] relative overflow-hidden">
        <Image
          src={images[0]}
          alt="Boat exterior view"
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
          priority
        />
      </div>

      {/* Right column with two stacked images */}
      <div className="col-span-1 grid grid-rows-2 gap-2">
        <div className="aspect-[4/3] relative overflow-hidden">
          <Image
            src={images[1]}
            alt="Boat interior view"
            fill
            className="object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="aspect-[4/3] relative overflow-hidden">
          <Image
            src={images[2]}
            alt="Boat salon view"
            fill
            className="object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    </div>
  );
}

export default ProductImageGallery;
