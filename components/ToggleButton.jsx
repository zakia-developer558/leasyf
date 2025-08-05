"use client";

import { cn } from "@/lib/utils";
import React, { useState } from "react";

const ToggleButton = ({ name = "agreement", label, className = "" }) => {
  const [isOn, setIsOn] = useState(false);
  return (
    <div className={cn("flex gap-2 items-center", className)}>
      <button
        onClick={(e) => {
          e.preventDefault();
          setIsOn(!isOn);
        }}
        className={`w-12 h-6 flex items-center bg-gray-300 rounded-full p-1 transition-colors duration-300 ${
          isOn ? "bg-green" : "bg-gray-200"
        }`}
      >
        <div
          className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
            isOn ? "translate-x-6" : "translate-x-0"
          }`}
        />
      </button>
      <label
        htmlFor={name}
        className="text-darkSlateGray text-md leading-[24px]"
      >
        {label}
      </label>
    </div>
  );
};

export default ToggleButton;
