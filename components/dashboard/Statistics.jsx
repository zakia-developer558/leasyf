import React from "react";
import PeopleIcon from "../icons/PeopleIcon";
import GreenBagIcon from "../icons/GreenBagIcon";
import CheckIcon from "../icons/GreenCheckIcon";
import GreenArrowIcon from "../icons/GreenArrowIcon";

const statisticsData = {
  ogloszenia: {
    title: "Ogłoszenia",
    stats: [
      { value: 124, label: "Ogłoszeń", icon: <PeopleIcon /> },
      { value: 100, label: "Dostępnych", icon: <GreenBagIcon /> },
      { value: 24, label: "Wypożyczonych", icon: <CheckIcon /> },
      { value: 4, label: "Do zwrotu za 24h", icon: <GreenArrowIcon /> },
    ],
  },
  platnosci: {
    title: "Płatności",
    stats: [
      { value: "1 245 zł", label: "Płatności", icon: <PeopleIcon /> },
      { value: "1 000 zł", label: "Zapłaconych", icon: <GreenBagIcon /> },
      { value: "200 zł", label: "W trakcie", icon: <CheckIcon /> },
      {
        value: "400 zł",
        label: "Kaucji do zwrotu za 24h",
        icon: <GreenArrowIcon />,
      },
    ],
  },
};

const Statistics = () => {
  const StatSection = ({ data }) => (
    <>
      <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">
        {data.title}
      </h2>
      <div className="bg-white rounded-[12px] p-2 sm:p-3 md:p-4 shadow-sm max-w-5xl border border-[#E6EDFF]">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {data.stats.map((stat, index) => (
            <div
              key={index}
              className={`flex flex-col gap-2 ${
                index % 2 === 1 ? "border-l border-[#E6EDFF]" : ""
              } ${index >= 1 ? "md:border-l" : "md:border-l-0"}`}
            >
              <div className="flex items-center gap-1 sm:gap-2 justify-between p-2 sm:p-3 md:p-4 px-2 sm:px-3 md:px-6">
                <div className="text-xl sm:text-2xl md:text-[28px] font-semibold text-gray-800">
                  {stat.value}
                  <p className="text-[10px] sm:text-base md:text-[14px] whitespace-nowrap font-[400]">
                    {stat.label}
                  </p>
                </div>
                <div
                  className="h-[32px] w-[32px] sm:h-[38px] sm:w-[38px] md:h-[44px] md:w-[44px] rounded-[12px] flex justify-center items-center mb-2 sm:mb-3 md:mb-5"
                  style={{
                    boxShadow: "0px 2px 10px 0px rgba(124, 141, 181, 0.12)",
                  }}
                >
                  {stat.icon}
                </div>
              </div>
              {/* <div className="text-[16px] text-gray-600">{stat.label}</div> */}
            </div>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <div className="flex flex-col gap-8 p-4">
      <StatSection data={statisticsData.ogloszenia} />
      <StatSection data={statisticsData.platnosci} />
    </div>
  );
};

export default Statistics;
