"use client";
import React, { useState } from "react";
import SectionTitle from "./pages/SectionTitle";

function ProductDescription({ description }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const maxLength = 500; // Adjust this value based on your needs

  const toggleDescription = () => {
    setIsExpanded(!isExpanded);
  };

  const displayText = isExpanded ? description : description.slice(0, maxLength) + "...";

  return (
    <div className=" pt-4">
      <SectionTitle>Opis</SectionTitle>
      <p className="flex flex-col gap-2 pt-4">
        {displayText}
        {description.length > maxLength && (
          <span 
            className="ml-auto underline cursor-pointer font-[700] text-[14px]"
            onClick={toggleDescription}
          >
            {isExpanded ? "Czytaj mniej" : "Czytaj więcej"}
          </span>
        )}
      </p>
    </div>
  );
}

export default ProductDescription;
