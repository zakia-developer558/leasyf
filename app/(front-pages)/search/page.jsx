"use client";

import CategoryDropdown from "@/components/CategoryDropdown";
import ToggleBox from "@/components/dashboard/ToggleBox";
import DateFormInput from "@/components/DateFormInput";
import DropdownFilter from "@/components/DropdownFilter";
import FormAgreementCheckbox from "@/components/FormAgreementCheckbox";
import FormInput from "@/components/FormInput";
import LocationIcon from "@/components/icons/LocationIcon";
import RangeSlider from "@/components/RangeSlider";
import SearchProductSection from "@/components/SearchProductSection";
import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

const Search = () => {
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    location: "",
    distance: 0,
    pickUpDate: new Date(),
    dropDate: new Date(),
    categories: {
      motorboats: false,
      jetSkis: false,
      excursions: false,
      sport: false,
      tourist: false,
      catamarans: false,
    },
  });
  const [showFilters, setShowFilters] = useState(false);

  // Handle hydration by initializing data after mount
  useEffect(() => {
    setMounted(true);
    setFormData({
      location: searchParams.get("location") || "",
      distance: 0,
      pickUpDate: searchParams.get("startDate") ? new Date(searchParams.get("startDate")) : new Date(),
      dropDate: searchParams.get("endDate") ? new Date(searchParams.get("endDate")) : new Date(),
      categories: {
        motorboats: false,
        jetSkis: false,
        excursions: false,
        sport: false,
        tourist: false,
        catamarans: false,
      },
    });
  }, [searchParams]);

  const onFormFieldChange = (fieldName, newValue) => {
    setFormData((prevData) => ({ ...prevData, [fieldName]: newValue }));
  };

  const onCheckboxChange = (category, checked) => {
    setFormData((prevData) => ({
      ...prevData,
      categories: {
        ...prevData.categories,
        [category]: checked,
      },
    }));
  };

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return null;
  }

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-16">
      {/* Show Filters Button (Mobile Only) and Sort Dropdown */}
      <div className="flex flex-col gap-2 mb-4 lg:hidden">
        <button
          className="px-4 py-2 bg-green text-white rounded-md font-bold w-fit"
          onClick={() => setShowFilters(true)}
          aria-label="Pokaż filtry"
        >
          Pokaż filtry
        </button>
        <div className="w-full flex flex-col  mt-2 lg:mt-2">
          <DropdownFilter className="py-[2px] w-full" />
        </div>
      </div>
      <div className="flex flex-col lg:flex-row justify-between gap-8">
        {/* Sidebar Filters */}
        {/* Mobile: Block above results, Desktop: Static sidebar */}
        {showFilters && (
          <div className="block lg:hidden mb-4 bg-white p-4 rounded-xl border border-lightSilver">
            <div className="flex justify-between items-center mb-4">
              <span className="font-bold text-lg">Filtry</span>
              <button
                className="text-green font-bold text-xl px-2 py-1"
                onClick={() => setShowFilters(false)}
                aria-label="Zamknij filtry"
              >
                ×
              </button>
            </div>
            <p className="font-bold text-sm md:text-base">
              Pokazuje 1 - 20{" "}
              <span className="text-darkSlateGray font-normal">
                z 356 Ogłoszeń
              </span>
            </p>
            <form>
              <p className="font-bold py-2">Wpisz Lokalizacje</p>
              <div className="relative bg-white rounded-xl">
                <LocationIcon className="absolute left-7 top-1/2 -translate-y-1/2" />
                <FormInput
                  id="location"
                  value={formData.location}
                  onChange={(e) => onFormFieldChange("location", e.target.value)}
                  placeholder="Poznań..."
                  className="pl-[60px] h-[45px] placeholder:text-chineseBlack text-chineseBlack rounded-md w-full placeholder:text-gray-400"
                />
              </div>
              <p className="font-bold py-2">Odległość od Twojej lokalizacji</p>
              <div className="bg-white rounded-xl px-2 py-4">
                <RangeSlider
                  min={0}
                  max={100}
                  value={formData.distance}
                  onChange={(value) => onFormFieldChange("distance", value)}
                />
                <div className="flex justify-between items-center pt-4">
                  <p className="text-gray-400">0 km</p>
                  <p className="font-bold text-darkSlateGray">
                    {formData.distance} km
                  </p>
                  <p className="text-gray-400">100 km</p>
                </div>
              </div>
              <p className="font-bold py-2">Wybierz Datę Odbioru</p>
              <DateFormInput
                id="pickUpDate"
                value={formData.pickUpDate}
                onChange={(date) => onFormFieldChange("pickUpDate", date)}
                isSecondary
                classNameInput="bg-white h-[45px] rounded-md w-full text-gray-400"
              />
              <p className="font-bold py-2">Wybierz Datę Zwrotu</p>
              <DateFormInput
                id="dropDate"
                value={formData.dropDate}
                onChange={(date) => onFormFieldChange("dropDate", date)}
                isSecondary
                classNameInput="bg-white h-[45px] rounded-md w-full text-gray-400"
              />
              <div className="flex justify-between items-center pt-5">
                <ToggleBox
                  subtitle="Dostępne Dzisiaj"
                  className="border-none"
                  subtitleBlack={true}
                />
              </div>
              <div>
                <p className="font-bold pt-6 pb-2">Wybierz Kategorię</p>
                <CategoryDropdown />
              </div>
              <div>
                <p className="font-bold pt-6 pb-2">Podkategoria</p>
                <ul className="text-sonicSilver space-y-2">
                  {[
                    { key: "motorboats", label: "Motorówki" },
                    { key: "jetSkis", label: "Skutery wodne" },
                    { key: "excursions", label: "Wycieczkowe" },
                    { key: "sport", label: "Sportowe" },
                    { key: "tourist", label: "Turystyczne" },
                    { key: "catamarans", label: "Katamarany" },
                  ].map(({ key, label }) => (
                    <li key={key}>
                      <FormAgreementCheckbox
                        label={label}
                        checked={formData.categories[key]}
                        onChange={(e) =>
                          onCheckboxChange(key, e.target.checked)
                        }
                        className="flex-row-reverse justify-between"
                      />
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-bold pt-7 pb-5">Cena Za Dzień</p>
                <RangeSlider min={0} max={100} />
                <div className="flex justify-between items-center py-5 gap-4">
                  <div className="bg-gray-200 w-1/2 border border-gray-400 rounded-lg p-2">
                    <p className="text-gray-400">Min</p>
                    <p className="font-bold">0</p>
                  </div>
                  <div className="bg-gray-200 w-1/2 border border-gray-400 rounded-lg p-2">
                    <p className="text-gray-400">Max</p>
                    <p className="font-bold">1000</p>
                  </div>
                </div>
              </div>
            </form>
          </div>
        )}
        {/* Desktop Sidebar (always visible on lg+) */}
        <div className="hidden lg:block lg:w-1/3 xl:w-1/4">
          <p className="font-bold text-sm md:text-base">
            Pokazuje 1 - 20{" "}
            <span className="text-darkSlateGray font-normal">
              z 356 Ogłoszeń
            </span>
          </p>
          <p className="font-bold text-lg md:text-xl py-6">FILTRY</p>
          <form>
            <p className="font-bold py-2">Wpisz Lokalizacje</p>
            <div className="relative bg-white rounded-xl">
              <LocationIcon className="absolute left-7 top-1/2 -translate-y-1/2" />
              <FormInput
                id="location"
                value={formData.location}
                onChange={(e) => onFormFieldChange("location", e.target.value)}
                placeholder="Poznań..."
                className="pl-[60px] h-[45px] placeholder:text-chineseBlack text-chineseBlack rounded-md w-full placeholder:text-gray-400"
              />
            </div>
            <p className="font-bold py-2">Odległość od Twojej lokalizacji</p>
            <div className="bg-white rounded-xl px-2 py-4">
              <RangeSlider
                min={0}
                max={100}
                value={formData.distance}
                onChange={(value) => onFormFieldChange("distance", value)}
              />
              <div className="flex justify-between items-center pt-4">
                <p className="text-gray-400">0 km</p>
                <p className="font-bold text-darkSlateGray">
                  {formData.distance} km
                </p>
                <p className="text-gray-400">100 km</p>
              </div>
            </div>
            <p className="font-bold py-2">Wybierz Datę Odbioru</p>
            <DateFormInput
              id="pickUpDate"
              value={formData.pickUpDate}
              onChange={(date) => onFormFieldChange("pickUpDate", date)}
              isSecondary
              classNameInput="bg-white h-[45px] rounded-md w-full text-gray-400"
            />
            <p className="font-bold py-2">Wybierz Datę Zwrotu</p>
            <DateFormInput
              id="dropDate"
              value={formData.dropDate}
              onChange={(date) => onFormFieldChange("dropDate", date)}
              isSecondary
              classNameInput="bg-white h-[45px] rounded-md w-full text-gray-400"
            />
            <div className="flex justify-between items-center pt-5">
              <ToggleBox
                subtitle="Dostępne Dzisiaj"
                className="border-none"
                subtitleBlack={true}
              />
            </div>
            <div>
              <p className="font-bold pt-6 pb-2">Wybierz Kategorię</p>
              <CategoryDropdown />
            </div>
            <div>
              <p className="font-bold pt-6 pb-2">Podkategoria</p>
              <ul className="text-sonicSilver space-y-2">
                {[
                  { key: "motorboats", label: "Motorówki" },
                  { key: "jetSkis", label: "Skutery wodne" },
                  { key: "excursions", label: "Wycieczkowe" },
                  { key: "sport", label: "Sportowe" },
                  { key: "tourist", label: "Turystyczne" },
                  { key: "catamarans", label: "Katamarany" },
                ].map(({ key, label }) => (
                  <li key={key}>
                    <FormAgreementCheckbox
                      label={label}
                      checked={formData.categories[key]}
                      onChange={(e) =>
                        onCheckboxChange(key, e.target.checked)
                      }
                      className="flex-row-reverse justify-between"
                    />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-bold pt-7 pb-5">Cena Za Dzień</p>
              <RangeSlider min={0} max={100} />
              <div className="flex justify-between items-center py-5 gap-4">
                <div className="bg-gray-200 w-1/2 border border-gray-400 rounded-lg p-2">
                  <p className="text-gray-400">Min</p>
                  <p className="font-bold">0</p>
                </div>
                <div className="bg-gray-200 w-1/2 border border-gray-400 rounded-lg p-2">
                  <p className="text-gray-400">Max</p>
                  <p className="font-bold">1000</p>
                </div>
              </div>
            </div>
          </form>
        </div>
        {/* Product Results */}
        <div className="w-full lg:w-2/3 xl:w-3/4">
          <div className="w-full justify-end mb-4 hidden lg:flex">
            <DropdownFilter className="py-[2px]" />
          </div>
          <SearchProductSection searchParams={Object.fromEntries(searchParams.entries())} />
        </div>
      </div>
    </div>
  );
};

const SearchPage = () => (
  <Suspense fallback={null}>
    <Search />
  </Suspense>
);

export default SearchPage;
