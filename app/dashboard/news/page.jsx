"use client";

import DashboardPageTitle from "@/components/DashboardPageTitle";
import SettingsNavbar from "@/components/SettingsNavbar";
import React, { useState } from "react";
import Rentals from "./Rentals";
import YourRentals from "./YourRentals";
import CartIcon from "@/components/icons/CartIcon";
import BagIcon from "@/components/icons/BagIcon";

const News = () => {
  const [activeTab, setActiveTab] = useState(1);

  const tabs = [
    { id: 1, name: "Wypożyczenia", icon: CartIcon },
    { id: 2, name: "Twoja wypożyczalnia", icon: BagIcon },
  ];

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <DashboardPageTitle title="Wiadomości" />

      <SettingsNavbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabs={tabs}
      />

      <div className="mt-6">
        {activeTab === 1 && <Rentals />}
        {activeTab === 2 && <YourRentals />}
      </div>
    </div>
  );
};

export default News;
