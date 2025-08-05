"use client";
import { cn } from "@/lib/utils";

const DropdownFilter = ({ 
  className = "", 
  value,
  onChange
}) => {
  return (
    <div className="flex items-center space-x-2">
      <strong className="text-sm text-gray-800 font-bold">Sortuj:</strong>
      <select
        value={value}
        onChange={onChange}
        className={cn(
          "w-full py-[12px] px-4 pr-10 text-darkSlateGray border border-lightSilver rounded-md placeholder:text-sm placeholder:text-auroMetal focus:outline-none focus:ring-2 focus:ring-blue-500 custom-arrow-down",
          className
        )}
      >
        <option value="Ostatnio Dodane">Ostatnio Dodane</option>
        <option value="Najstarsze">Najstarsze</option>
        <option value="Alfabetycznie">Alfabetycznie</option>
        <option value="Cena Rosnąco">Cena Rosnąco</option>
        <option value="Cena Malejąco">Cena Malejąco</option>
      </select>
    </div>
  );
};

export default DropdownFilter;
