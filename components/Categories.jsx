'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { cn } from '@/lib/utils';

import CategoryOneImage from '@/assets/category_1_image.png';
import CategoryTwoImage from '@/assets/category_2_image.png';
import CategoryThreeImage from '@/assets/category_3_image.png';
import CategoryFourImage from '@/assets/category_4_image.png';

const CATEGORIES_DATA = [
  {
    id: 1,
    title: 'Sprzęt budowlany i przemysłowy',
    quantity: 245,
    image: CategoryOneImage,
    subcategories: [
      { name: 'Koparki', count: 120 },
      { name: 'Ładowarki', count: 85 },
      { name: 'Rusztowania', count: 40 },
    ],
  },
  {
    id: 2,
    title: 'Pojazdy i transport',
    quantity: 453,
    image: CategoryTwoImage,
    subcategories: [
      { name: 'Samochody osobowe', count: 200 },
      { name: 'Busy', count: 150 },
      { name: 'Dostawcze', count: 103 },
    ],
  },
  {
    id: 3,
    title: 'Sprzęt imprezowy',
    quantity: 567,
    image: CategoryThreeImage,
    subcategories: [
      { name: 'Namioty', count: 250 },
      { name: 'Nagłośnienie', count: 180 },
      { name: 'Światła', count: 137 },
    ],
  },
  {
    id: 4,
    title: 'Sprzęt medyczny i rehabilitacyjny',
    quantity: 134,
    image: CategoryFourImage,
    subcategories: [
      { name: 'Wózki inwalidzkie', count: 55 },
      { name: 'Łóżka szpitalne', count: 45 },
      { name: 'Sprzęt ortopedyczny', count: 34 },
    ],
  },
];

const Categories = () => {
  const router = useRouter();
  const [activeCategoryId, setActiveCategoryId] = useState(null);

  const toggleCategory = (id) => {
    setActiveCategoryId((prevId) => (prevId === id ? null : id));
  };

  const goToCategory = (categoryTitle) => {
    router.push(`/search?category=${encodeURIComponent(categoryTitle)}`);
  };

  const goToSubcategory = (categoryTitle, subcategory) => {
    router.push(`/search?category=${encodeURIComponent(categoryTitle)}&subcategory=${encodeURIComponent(subcategory)}`);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-3">
      {CATEGORIES_DATA.map((category) => (
        <div key={category.id} className="relative">
          {/* Kafelek kategorii */}
          <button
            onClick={() => toggleCategory(category.id)}
            className="relative flex flex-col justify-end w-full min-h-[300px] sm:min-h-[320px] md:min-h-[350px] lg:min-h-[420px] text-lotion bg-auroMetal rounded-xl overflow-hidden text-left"
          >
            <div className="relative z-10 px-5 py-4 bg-gradient-to-b from-transparent to-chineseBlack">
              <h3 className="text-xl font-bold drop-shadow-md">{category.title}</h3>
              <span className="drop-shadow-md">Ilość: {category.quantity}</span>
            </div>

            <Image
              src={category.image}
              width={321}
              height={420}
              alt=""
              className="absolute top-0 left-0 w-full h-full object-cover"
            />
          </button>

          {/* Podkategorie */}
          {activeCategoryId === category.id && (
            <div className="mt-2 p-3 bg-white rounded-xl shadow-md">
              <button
                onClick={() => goToCategory(category.title)}
                className="block text-sm font-semibold text-green hover:underline mb-2"
              >
                Zobacz wszystkie ogłoszenia z kategorii
              </button>

              <ul className="space-y-1">
                {category.subcategories.map((sub, i) => (
                  <li key={i}>
                    <button
                      onClick={() => goToSubcategory(category.title, sub.name)}
                      className="text-base text-gray-600 hover:text-black transition"
                    >
                      {sub.name} ({sub.count})
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Categories;
