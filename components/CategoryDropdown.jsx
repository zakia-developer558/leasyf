import React, { useState } from "react";
import BoatImg from "@/assets/boat.png";
import Image from "next/image";

const CategoryDropdown = () => {
  const [selectedCategory, setSelectedCategory] = useState("Łodzie i jachty");
  const handleChange = (e) => {
    setSelectedCategory(e.target.value);
  };
  return (
    <div className="flex h-11 items-center space-x-2 w-full py-2 px-4 pr-10 text-sonicSilver border border-lightSilver rounded-md  placeholder:text-sm placeholder:text-auroMetal focus:outline-none focus:ring-2 focus:ring-blue-500">
      <Image src={BoatImg} alt="Boat" width={20} height={20} />
      <select
        value={selectedCategory}
        onChange={handleChange}
        className="w-full text-sm text-darkSlateGray"
      >
        <option value="Łodzie i jachty">Łodzie i jachty</option>
        <option value="Najstarsze">Najstarsze</option>
        <option value="Alfabetycznie">Alfabetycznie</option>
        <option value="Cena Rosnąco">Cena Rosnąco</option>
      </select>
    </div>
  );
};

export default CategoryDropdown;
