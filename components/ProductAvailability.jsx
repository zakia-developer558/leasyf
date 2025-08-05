"use client";
import React, { useState } from "react";
import SectionTitle from "./pages/SectionTitle";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  isSameDay,
} from "date-fns";
import { pl } from "date-fns/locale";
import ArrowLeftIcon1 from "./icons/ArrowLeftIcon1";
import ArrowRightIcon1 from "./icons/ArrowRightIcon1";

function ProductAvailability() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDates, setSelectedDates] = useState([]);

  const daysOfWeek = ["Pon", "Wt", "Śro", "Czw", "Pią", "Sob", "Nie"];

  const handlePrevMonth = () => {
    setCurrentDate((prevDate) => subMonths(prevDate, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate((prevDate) => addMonths(prevDate, 1));
  };

  const handleDateClick = (date) => {
    setSelectedDates((prev) => {
      const isSelected = prev.some((selectedDate) =>
        isSameDay(selectedDate, date)
      );
      if (isSelected) {
        return prev.filter((selectedDate) => !isSameDay(selectedDate, date));
      } else {
        return [...prev, date];
      }
    });
  };

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Adjust the first day of the month to start from Monday (1) instead of Sunday (0)
  const firstDayOfMonth = monthStart.getDay() || 7;
  const emptyDays = Array(firstDayOfMonth - 1).fill(null);

  return (
    <div className="w-full max-w-md px-6">
      <SectionTitle className='mb-2'>Dostępność</SectionTitle>
      <div className="flex flex-col justify-center gap-3">
        <span className="text-[16px] font-[400] text-[#3B505A]">
          Wybierz datę dostawy
        </span>
        <div className="flex items-center gap-3">
          <span className="w-4 h-4 border-gray-300 rounded bg-[#EAEAEA]"></span>
          <span className="text-[16px] font-[400] text-[#3B505A]">
            Niedostępne
          </span>
        </div>
      </div>
      <div className="mt-4 bg-white py-4 px-2">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={handlePrevMonth}
            className="text-gray-600 hover:text-gray-800"
          >
            <ArrowLeftIcon1 />
          </button>
          <h2 className="text-[20px] font-[700]">
            {format(currentDate, "LLLL yyyy", { locale: pl })}
          </h2>
          <button
            onClick={handleNextMonth}
            className="text-gray-600 hover:text-gray-800"
          >
            <ArrowRightIcon1 />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-y-2">
          {daysOfWeek.map((day) => (
            <div
              key={day}
              className="text-center text-[16px] font-[700] text-gray-600 py-2"
            >
              {day}
            </div>
          ))}

          {emptyDays.map((_, index) => (
            <div key={`empty-${index}`} className="h-10" />
          ))}

          {monthDays.map((day) => {
            const isSelected = selectedDates.some((date) =>
              isSameDay(date, day)
            );
            return (
              <button
                key={day.toString()}
                onClick={() => handleDateClick(day)}
                className={`
                  h-10 text-sm font-medium
                  ${
                    isSelected
                      ? "bg-[#EAEAEA] text-[#9C9C9C]"
                      : "hover:bg-gray-100"
                  }
                  ${!isSameMonth(day, currentDate) ? "text-gray-400" : ""}
                  ${isToday(day) ? "border border-blue-500" : ""}
                `}
              >
                {format(day, "d")}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ProductAvailability;
