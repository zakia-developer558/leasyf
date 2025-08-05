'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Card from '@/components/Card';
import FormInput from '@/components/FormInput';
import DateFormInput from '@/components/DateFormInput';

import RentFormBgImage from '@/assets/home_rent_form_bg.webp';
import RentFormBgImage1 from '@/assets/leasy-glowna-zdjecie.png';
import RentFormBgMobileImage from '@/assets/home_rent_form_bg_mob.webp';
import LocationIcon from '@/components/icons/LocationIcon';
import Button from '@/components/Button';
import SearchIcon1 from '@/components/icons/SearchIcon1';

const RentFormSection = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    search: '',
    city: '',
    startDate: new Date(),
    endDate: new Date(),
  });

  const onFormFieldChange = (fieldName, newValue) => {
    setFormData((prevData) => ({ ...prevData, [fieldName]: newValue }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const queryParams = new URLSearchParams({
      title: formData.search,
      location: formData.city,
      startDate: formData.startDate.toISOString().split('T')[0],
      endDate: formData.endDate.toISOString().split('T')[0],
    });

    router.push(`/search?${queryParams.toString()}`);
  };

  return (
    <section className="relative pt-[53px] pb-[51px] px-16 max-620:px-6 max-620:py-8 bg-auroMetal">
      <div
        className="px-9 py-5 relative z-10 w-[460px] max-w-full text-chineseBlack max-768:mx-auto max-620:p-4 rounded-xl"
        style={{ backgroundColor: 'rgba(252, 252, 252, 0.7)' }}
      >
        <p className="text-xl max-620:text-lg">Sprawdź, co możesz wypożyczyć</p>

        <h1 className="mt-2 text-[28px] leading-[36px] uppercase font-black max-620:text-2xl">
          Wypożycz to, czego tytuł
        </h1>

        <p className="mt-2.5 text-raisinBlack">
          Od sprzętu budowlanego po luksusowe samochody. Wybierz swoją
          lokalizację i sprawdź dostępne terminy.
        </p>

        <form onSubmit={handleSubmit} className="mt-5">
          <div className="relative bg-white rounded-xl">
            <SearchIcon1 className="absolute left-7 top-1/2 -translate-y-1/2" />
            <FormInput
              id="search"
              value={formData.search}
              onChange={(e) => onFormFieldChange('search', e.target.value)}
              placeholder="Wpisz, co chcesz tytuł"
              className="pl-[60px] h-[60px] placeholder:text-chineseBlack text-chineseBlack rounded-xl"
            />
          </div>

          <div className="relative bg-white rounded-xl mt-3">
            <LocationIcon className="absolute left-7 top-1/2 -translate-y-1/2" />
            <FormInput
              id="city"
              value={formData.city}
              onChange={(e) => onFormFieldChange('city', e.target.value)}
              placeholder="Miejscowość"
              className="pl-[60px] h-[60px] placeholder:text-chineseBlack text-chineseBlack rounded-xl"
            />
          </div>

          <DateFormInput
            label="Odbiór"
            value={formData.startDate}
            onChange={(date) => onFormFieldChange('startDate', date)}
            isSecondary
            className="mt-3 bg-white"
          />

          <DateFormInput
            label="Zwrot"
            value={formData.endDate}
            onChange={(date) => onFormFieldChange('endDate', date)}
            isSecondary
            className="mt-3 bg-white"
          />

          <Button type="submit" className="w-full min-h-[30px] mt-4 text-lotion rounded-xl">
            WYSZUKAJ
          </Button>
        </form>
      </div>

      <picture>
        <source srcSet={RentFormBgImage1.src} media="(max-width: 620px)" />
        <img
          src={RentFormBgImage1.src}
          alt="Rent form background"
          className="absolute left-0 top-0 w-full h-full object-cover object-bottom"
        />
      </picture>
    </section>
  );
};

export default RentFormSection;
