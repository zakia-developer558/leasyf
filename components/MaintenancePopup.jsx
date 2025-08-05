"use client";
import { useEffect } from "react";

const MaintenancePopup = () => {
  // Popup zawsze otwarty
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4">
      <div className="relative max-w-2xl w-full bg-white rounded-lg overflow-hidden shadow-lg">

        {/* Usuń/zakomentuj ten blok, żeby ukryć przycisk "X"
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-2 right-2 text-white bg-black bg-opacity-50 hover:bg-opacity-80 p-1 rounded-full z-10"
          aria-label="Zamknij"
        >
          <X size={18} />
        </button>
        */}

        {/* Obrazek desktop */}
        <img
          src="/banner-desktop-popup.jpg"
          alt="Baner desktop"
          className="hidden sm:block w-full h-auto"
        />

        {/* Obrazek mobile */}
        <img
          src="/banner-mobile-popup.jpg"
          alt="Baner mobile"
          className="block sm:hidden w-full h-auto"
        />
      </div>
    </div>
  );
};

export default MaintenancePopup;
