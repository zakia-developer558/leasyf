"use client";

import React from "react";
import Image from "next/image";
const SettingsNavbar = ({ activeTab, setActiveTab, tabs }) => {
  return (
    <div className="flex flex-wrap justify-center md:justify-start space-x-4 md:space-x-6 py-2 mt-4 text-gray-600">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex items-center space-x-2 pb-2 relative transition-all duration-200 ease-in-out ${
            activeTab === tab.id ? "text-black font-semibold" : "text-gray-500"
          }`}
        >
          <tab.icon className="mr-1 sm:mr-2" />
          <span className="text-sm sm:text-base">{tab.name}</span>
          {activeTab === tab.id && (
            <span
              className="absolute bottom-[-2px] right-0 w-full h-[3px] rounded-full"
              style={{
                background:
                  "linear-gradient(to right, #34D399 15%, #ffffff 55%)",
              }}
            ></span>
          )}
        </button>
      ))}
    </div>
  );
};

export default SettingsNavbar;
