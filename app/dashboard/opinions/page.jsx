"use client";

import { useState } from "react";
import Tabs from "@/components/Tabs";
import AvatarOne from "@/assets/avatars/avatar-1.png";
import AvatarTwo from "@/assets/avatars/avatar-2.png";
import AvatarThree from "@/assets/avatars/avatar-3.png";
import AvatarFour from "@/assets/avatars/avatar-4.png";
import AvatarFive from "@/assets/avatars/avatar-5.png";
import AvatarSix from "@/assets/avatars/avatar-6.png";
import AvatarSeven from "@/assets/avatars/avatar-7.png";
import AvatarEight from "@/assets/avatars/avatar-8.png";
import AvatarNine from "@/assets/avatars/avatar-9.png";
import CarImage from "@/assets/car.png";
import StarsRating from "@/components/StarsRating";
import FocusIcon from "@/components/icons/FocusIcon";
import ReadOpinionModal from "@/components/ReadOpinionModal";

const RatingComponent = ({ item }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <StarsRating />
      <div onClick={() => setIsModalOpen(true)} className="cursor-pointer">
        <FocusIcon />
      </div>
      <ReadOpinionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        item={item}
      />
    </div>
  );
};

const RENTALS_DATA = [
  {
    Nr: "1045",
    Data: "Pon 29.10.2024",
    Status: "AKTYWNE",
    produkt: {
      name: "Koparka",
      photo: AvatarOne,
    },
    kategoria: "Jachty",
    cenaZaDzien: "1 114 zł",
  },
  {
    Nr: "1046",
    Data: "Pon 29.10.2024",
    Status: "AKTYWNE",
    produkt: {
      name: "Koparka",
      photo: AvatarTwo,
    },
    kategoria: "Jachty",
    cenaZaDzien: "1 114 zł",
  },
  {
    Nr: "1047",
    Data: "Pon 29.10.2024",
    Status: "USUNIĘTE",
    produkt: {
      name: "Koparka",
      photo: AvatarThree,
    },
    kategoria: "Jachty",
    cenaZaDzien: "1 114 zł",
  },
  {
    Nr: "1048",
    Data: "Pon 29.10.2024",
    Status: "AKTYWNE",
    produkt: {
      name: "Koparka",
      photo: AvatarFour,
    },
    kategoria: "Jachty",
    cenaZaDzien: "1 114 zł",
  },
  {
    Nr: "1049",
    Data: "Pon 29.10.2024",
    Status: "USUNIĘTE",
    produkt: {
      name: "Koparka",
      photo: AvatarFour,
    },
    kategoria: "Jachty",
    cenaZaDzien: "1 114 zł",
  },
  {
    Nr: "1050",
    Data: "Pon 29.10.2024",
    Status: "ROBOCZE",
    produkt: {
      name: "Koparka",
      photo: AvatarFive,
    },
    kategoria: "Jachty",
    cenaZaDzien: "1 114 zł",
  },
  {
    Nr: "1051",
    Data: "Pon 29.10.2024",
    Status: "AKTYWNE",
    produkt: {
      name: "Koparka",
      photo: AvatarSix,
    },
    kategoria: "Jachty",
    cenaZaDzien: "1 114 zł",
  },
  {
    Nr: "1052",
    Data: "Pon 29.10.2024",
    Status: "ROBOCZE",
    produkt: {
      name: "Koparka",
      photo: AvatarSeven,
    },
    kategoria: "Jachty",
    cenaZaDzien: "1 114 zł",
  },
  {
    Nr: "1053",
    Data: "Pon 29.10.2024",
    Status: "AKTYWNE",
    produkt: {
      name: "Koparka",
      photo: AvatarEight,
    },
    kategoria: "Jachty",
    cenaZaDzien: "1 114 zł",
  },
  {
    Nr: "1054",
    Data: "Pon 29.10.2024",
    Status: "AKTYWNE",
    produkt: {
      name: "Koparka",
      photo: AvatarNine,
    },
    kategoria: "Jachty",
    cenaZaDzien: "1 114 zł",
  },
];

const Opinion_LOAN_DATA = [
  {
    Nr: "1045",
    "Data Dodania": "Pon 29.10.2024",
    OCENA: "Dodaj opinie",
    właściciel: {
      name: "Koparka",
      photo: AvatarOne,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
    // Wartość: '1 114 zł',
  },
  {
    Nr: "1046",
    Data: "Pon 29.10.2024",
    Status: "Dodano",
    klient: {
      name: "Koparka",
      photo: AvatarTwo,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
    // Wartość: '1 114 zł',
  },
  {
    Nr: "1047",
    Data: "Pon 29.10.2024",
    Status: "Dodaj opinie",
    klient: {
      name: "Koparka",
      photo: AvatarThree,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
    // Wartość: '1 114 zł',
  },
  {
    Nr: "1048",
    Data: "Pon 29.10.2024",
    Status: "Dodaj opinie",
    klient: {
      name: "Koparka",
      photo: AvatarFour,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
    // Wartość: '1 114 zł',
  },
  {
    Nr: "1049",
    Data: "Pon 29.10.2024",
    Status: "Dodaj opinie",
    klient: {
      name: "Koparka",
      photo: AvatarFour,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
    // Wartość: '1 114 zł',
  },
  {
    Nr: "1050",
    Data: "Pon 29.10.2024",
    Status: "Dodano",
    klient: {
      name: "Koparka",
      photo: AvatarFive,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
    // Wartość: '1 114 zł',
  },
  {
    Nr: "1051",
    Data: "Pon 29.10.2024",
    Status: "Dodano",
    klient: {
      name: "Koparka",
      photo: AvatarSix,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
    // Wartość: '1 114 zł',
  },
  {
    Nr: "1052",
    Data: "Pon 29.10.2024",
    Status: "Dodano",
    klient: {
      name: "Koparka",
      photo: AvatarSeven,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  },
  {
    Nr: "1053",
    Data: "Pon 29.10.2024",
    Status: "Dodano",
    klient: {
      name: "Koparka",
      photo: AvatarEight,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
    // Wartość: '1 114 zł',
  },
  {
    Nr: "1054",
    Data: "Pon 29.10.2024",
    Status: "Dodano",
    klient: {
      name: "Koparka",
      photo: AvatarNine,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
    // Wartość: '1 114 zł',
  },
];

const Opinion_YOURLOAN_DATA = [
  {
    Nr: "1045",
    "Data Dodania": "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    "Kto dodał?": {
      name: "Koparka",
      photo: AvatarOne,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  },
  {
    Nr: "1046",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarTwo,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  },
  {
    Nr: "1047",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarThree,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  },
  {
    Nr: "1048",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarFour,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  },
  {
    Nr: "1049",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarFour,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  },
  {
    Nr: "1050",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarFive,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  },
  {
    Nr: "1051",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarSix,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  },
  {
    Nr: "1052",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarSeven,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  },
  {
    Nr: "1053",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarEight,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  },
  {
    Nr: "1054",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarNine,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  },
];

const Opinion_ABOUTYOU_DATA = [
  {
    Nr: "1045",
    "Data Dodania": "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    "Kto dodał?": {
      name: "Koparka",
      photo: AvatarOne,
    },
  },
  {
    Nr: "1046",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarTwo,
    },
  },
  {
    Nr: "1047",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarThree,
    },
  },
  {
    Nr: "1048",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarFour,
    },
  },
  {
    Nr: "1049",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarFour,
    },
  },
  {
    Nr: "1050",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarFive,
    },
  },
  {
    Nr: "1051",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarSix,
    },
  },
  {
    Nr: "1052",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarSeven,
    },
  },
  {
    Nr: "1053",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarEight,
    },
  },
  {
    Nr: "1054",
    Data: "Pon 29.10.2024",
    OCENA: <RatingComponent item={{ ownerRating: 4, productRating: 5, ownerOpinion: "Great experience", productOpinion: "Excellent product" }} />,
    klient: {
      name: "Koparka",
      photo: AvatarNine,
    },
  },
];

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
 
const OPINIONS_DATA = [
  {
    Nr: "1045",
    "Data Dodania": "Pon 29.10.2024",
    OCENA: "Dodaj opinie",
    właściciel: {
      name: "Katarzyna Niedbała",
      photo: AvatarOne,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  },
  {
    Nr: "1046",
    "Data Dodania": "Pon 29.10.2024",
    OCENA: "Dodano",
    właściciel: {
      name: "Jan Kowalski",
      photo: AvatarTwo,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 245 zł",
  },
  {
    Nr: "1047",
    "Data Dodania": "Pon 29.10.2024",
    OCENA: "Dodaj opinie",
    właściciel: {
      name: "Anna Nowak",
      photo: AvatarThree,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  },
  {
    Nr: "1048",
    "Data Dodania": "Pon 29.10.2024",
    OCENA: "Dodano",
    właściciel: {
      name: "Marek Wiśniewski",
      photo: AvatarFour,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 245 zł",
  },
  {
    Nr: "1049",
    "Data Dodania": "Pon 29.10.2024",
    OCENA: "Dodaj opinie",
    właściciel: {
      name: "Ewa Kowalczyk",
      photo: AvatarFive,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  },
  {
    Nr: "1050",
    "Data Dodania": "Pon 29.10.2024",
    OCENA: "Dodano",
    właściciel: {
      name: "Piotr Lewandowski",
      photo: AvatarSix,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 245 zł",
  },
  {
    Nr: "1051",
    "Data Dodania": "Pon 29.10.2024",
    OCENA: "Dodaj opinie",
    właściciel: {
      name: "Magdalena Wójcik",
      photo: AvatarSeven,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  },
  {
    Nr: "1052",
    "Data Dodania": "Pon 29.10.2024",
    OCENA: "Dodano",
    właściciel: {
      name: "Tomasz Kamiński",
      photo: AvatarEight,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 245 zł",
  },
  {
    Nr: "1053",
    "Data Dodania": "Pon 29.10.2024",
    OCENA: "Dodaj opinie",
    właściciel: {
      name: "Agnieszka Zielińska",
      photo: AvatarNine,
    },
    Produkt: "Koparka Sport Cruiser",
    koszt: "1 114 zł",
  }
];

const OpinionsPage = () => {
  return (
    <div className="">
      <Tabs
        data={RENTALS_DATA}
        loanData={OPINIONS_DATA}
        yourLoanData={Opinion_YOURLOAN_DATA}
        aboutYouData={Opinion_ABOUTYOU_DATA}
        lenderData={LENDER_DATA}
        type="opinion"
      />
    </div>
  );
};

export default OpinionsPage;
