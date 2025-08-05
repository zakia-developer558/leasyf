"use client";
import { Suspense } from "react";
import CarImage from "@/assets/car.png";
import RentalsInfo from "@/components/RentalsInfo";
import { useSearchParams } from "next/navigation";

function RentalsInfoContent() {
  const searchParams = useSearchParams();
  const isLogin = searchParams.get("login") === "true";
  const autoPayMethod = searchParams.get("autoPayMethod") === "false";
  const LENDER_DATA = {
    number: "#256717",
    product: "SPORT CRUISER",
    status: "Zakończono",
    order_date: "07.10.2024",
    lender: {
      name: "Katarzyna Niedbała",
      email: "katarzyna.niedbała@gmail.com",
      phone: "601-829-947",
      rating_score: 4.5,
      reviews_count: 35,
      used_leasy_from: "Styczeń 2025",
      location: "Poznań, Wielkopolska",
      languages: "Polski & Angielski",
      number_of_ads_posted: 127,
    },
    tenant: {
      name: "Jan Nowak",
      email: "jan.nowak@gmail.com",
      phone: "601-889-987",
    },
    rent_items: [
      {
        id: Math.random(),
        label: "SPORT CRUISER — OCEANIS 35 (2017)",
        image: CarImage,
        reception__address: "ul. Kaszubska 4, Poznań",
        return__address: "ul. Kaszubska 4, Poznań",
        pickup_date: "Wtorek 06.10.2024",
        pickup_time: "11:00",
        return_date: "Środa, 07.10.2024",
        return_time: "12:00",
        price_per_day: "215 zł",
        rent_days: 3,
        total_price: "645 zł",
        deposit_price: "500 zł",
        final_price: "1 145 zł",
      },
      {
        id: Math.random(),
        label: "SPORT CRUISER — X 39 (2019)",
        image: CarImage,
        reception__address: "ul. Zelena 4, Warszawa",
        return__address: "ul. Zelena 4, Warszawa",
        pickup_date: "Wtorek 07.10.2024",
        pickup_time: "11:30",
        return_date: "Środa, 08.10.2024",
        return_time: "12:30",
        price_per_day: "215 zł",
        rent_days: 3,
        total_price: "645 zł",
        deposit_price: "600 zł",
        final_price: "1 245 zł",
      },
    ],
  };
  return (
    <div className="container mx-auto px-4 py-8">
      <p className="text-[16px] font-[400]">
        Ogłoszenie &gt; SPORT CRUISER &gt; Potwierdź Wypożyczenie
      </p>
      <h1 className="font-[700] text-[28px] uppercase">
        POTWIERDŹ WYPOŻYCZENIE
      </h1>
      <span className="text-[16px] font-[400]">Uzupełnij dane</span>
      <RentalsInfo
        className="mt-8"
        rentalsData={LENDER_DATA}
        showOptions={false}
        islogin={isLogin}
        autoPayMethod={autoPayMethod}
      />
    </div>
  );
}

export default function RentalsInfoPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RentalsInfoContent />
    </Suspense>
  );
}
