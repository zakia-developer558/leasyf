import FavouritesSection from "@/components/dashboard/FavouritesSection";
import DashboardPageTitle from "@/components/DashboardPageTitle";
import Pagination from "@/components/Pagination";
import SearchInput from "@/components/SearchInput";
import React from "react";

const Favourites = () => {
  return (
    <div className="px-0 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6 mb-6">
        <DashboardPageTitle title="Ulubione" />
        <SearchInput
          id="search-favourite"
          placeholder="Szukaj..."
          className="w-full sm:w-[260px]"
        />
      </div>

      <FavouritesSection />

      
    </div>
  );
};

export default Favourites;
