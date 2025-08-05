import React from "react";
import CarImg from "@/assets/car.png";
import FocusIcon from "./icons/FocusIcon";
import Image from "next/image";
import Link from "next/link";

const ItemSection = () => {
  return (
    <div className="border border-gray-300 rounded-lg p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <div className="flex items-center gap-3">
        <Image src={CarImg} alt="Product" height={60} width={60} />
        <p className="text-[13px] font-bold">SPORT CRUISER — OCEANIS 35 (2017)</p>
      </div>

      <div className="flex items-center gap-3 text-[10px] self-start sm:self-center">
        <Link href="/product" target="_blank" rel="noopener noreferrer">Zobacz ogłoszenie</Link>
        <Link href="/product" target="_blank" rel="noopener noreferrer"><FocusIcon /></Link>
      </div>
    </div>
  );
};

export default ItemSection;
