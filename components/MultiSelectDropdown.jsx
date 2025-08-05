'use client';

import React, { useState, useRef, useEffect } from "react";

const MultiSelectDropdown = ({ label, options = [], selected = [], onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef();

  const handleToggle = (value) => {
    const isSelected = selected.includes(value);
    if (isSelected) {
      onChange(selected.filter((item) => item !== value));
    } else {
      onChange([...selected, value]);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col md:flex-row md:items-center md:gap-4 md:space-y-2 relative" ref={dropdownRef}>
      <label className="text-gray-700 font-bold whitespace-nowrap md:w-1/2">{label}</label>

      <div className="w-full md:w-1/2 relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full border border-gray-300 p-2 rounded-lg text-sm text-gray-700 bg-white text-left"
        >
          {selected.length > 0 ? selected.join(", ") : "Wybierz..."}
        </button>

        {isOpen && (
          <div className="absolute z-20 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow max-h-60 overflow-y-auto">
            {options.map((option, index) => (
              <label
                key={index}
                className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 text-sm cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(option)}
                  onChange={() => handleToggle(option)}
                  className="w-4 h-4 accent-green-600"
                />
                {option}
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiSelectDropdown;
