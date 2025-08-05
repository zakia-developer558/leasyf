"use client";

import PricingCard from "./PricingCard";
import { useState, useEffect } from "react";
import PricingCarousel from "./PricingCarousel";
import Business from '@/assets/pricingcards/Business.svg';
import BusinessElite from '@/assets/pricingcards/BusinessElite.svg';
import BusinessPremium from '@/assets/pricingcards/BusinessPremium.svg';
import Gold from '@/assets/pricingcards/Gold.svg';
import Platinum from '@/assets/pricingcards/Platinum.svg';
import Premium from '@/assets/pricingcards/Premium.svg';
import Standard from '@/assets/pricingcards/Standard.svg';
import Ogłoszeniezielone from '@/assets/pricingcards/Ogłoszeniezielone.svg';
import ogłoszbiałe from '@/assets/pricingcards/ogłoszbiałe1.svg';
import wyrozbiałe from '@/assets/pricingcards/wyrozbiałe.svg';
import WyróżZielone from '@/assets/pricingcards/WyróżZielone.svg';

const PricingPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("Ogłoszenia");
  const [selectedPlanIndex, setSelectedPlanIndex] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pricingData, setPricingData] = useState({
    Ogłoszenia: [],
    Indywidualne: [],
    Business: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/sub/subscription-plans`);
        if (!response.ok) {
          throw new Error('Failed to fetch plans');
        }
        const data = await response.json();
        
        const transformedData = {
          Ogłoszenia: data.plans
            .filter(plan => ['Ogłoszenie', 'Wyróżnienie'].includes(plan.name))
            .map(plan => ({
              ...plan,
              imgdark: plan.name === 'Ogłoszenie' ? Ogłoszeniezielone : WyróżZielone,
              imglight: plan.name === 'Ogłoszenie' ? ogłoszbiałe : wyrozbiałe,
              price: `${plan.price.toFixed(2)} zł`,
              priceTag: "/miesiąc",
              features: [
                plan.name === 'Ogłoszenie' 
                  ? `Ogłoszenia: ${plan.listingLimit}`
                  : `Wyróżnienia: ${plan.featuredAds}`
              ],
              title: plan.name
            })),
          Indywidualne: data.plans
            .filter(plan => ['Standard', 'Premium', 'Gold', 'Platinum'].includes(plan.name))
            .sort((a, b) => a.price - b.price)
            .map(plan => ({
              ...plan,
              img: 
                plan.name === 'Standard' ? Standard :
                plan.name === 'Premium' ? Premium :
                plan.name === 'Gold' ? Gold : Platinum,
              price: `${plan.price.toFixed(2)} zł`,
              priceTag: "/miesiąc",
              features: [
                `Ogłoszenia: ${plan.listingLimit}`,
                `Wyróżnienia: ${plan.featuredAds}`
              ],
              title: plan.name
            })),
          Business: data.plans
            .filter(plan => ['Business', 'Business Premium', 'Business Elite'].includes(plan.name))
            .sort((a, b) => a.price - b.price)
            .map(plan => ({
              ...plan,
              img: 
                plan.name === 'Business' ? Business :
                plan.name === 'Business Premium' ? BusinessPremium : BusinessElite,
              price: `${plan.price.toFixed(2)} zł`,
              priceTag: "/miesiąc",
              features: [
                `Ogłoszenia: ${plan.listingLimit}`,
                `Wyróżnienia: ${plan.featuredAds}`
              ],
              title: plan.name
            }))
        };

        setPricingData(transformedData);
        setLoading(false);
      } catch (err) {
        setError(err.message || 'An unknown error occurred');
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  const selectedPlans = pricingData[selectedCategory];

  useEffect(() => {
    if (selectedPlans.length === 3) {
      setSelectedPlanIndex(1);
    } else if (selectedPlans.length === 4) {
      setSelectedPlanIndex(2);
    } else if (selectedPlans.length === 2) {
      setSelectedPlanIndex(0);
    } else {
      setSelectedPlanIndex(null);
    }
  }, [selectedCategory, selectedPlans]);

  useEffect(() => {
    setCurrentIndex(0);
  }, [selectedCategory]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % selectedPlans.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + selectedPlans.length) % selectedPlans.length);
  };

  if (loading) {
    return <div className="p-10 text-center">Loading plans...</div>;
  }

  if (error) {
    return <div className="p-10 text-center text-red-500">Error: {error}</div>;
  }

  return (
    <div className="p-10 flex flex-col items-center w-full gap-8">
      <div className="flex rounded-[6px] bg-[#F2F4F7] p-2 overflow-x-hidden whitespace-nowrap">
        {Object.keys(pricingData).map((category) => (
          <div key={category} className="relative">
            <button
              onClick={() => {
                setSelectedCategory(category);
                setSelectedPlanIndex(null);
              }}
              className={`px-7 py-3 transition-colors ${
                selectedCategory === category
                  ? "bg-[#15A46D] text-white rounded-md"
                  : ""
              }`}
            >
              {category}
            </button>
            {(category === "Ogłoszenia" || (category === "Indywidualne" && selectedCategory !== "Business")) && 
              selectedCategory !== "Indywidualne" && (
              <div className="absolute right-0 top-[20%] h-[60%] border-r-2 border-[#15A46D]" />
            )}
          </div>
        ))}
      </div>

      {selectedPlans.length > 0 ? (
        <>
          <div
            className={`hidden sm:grid gap-10 m-8 w-full justify-center mx-auto place-items-center ${
              selectedPlans.length === 4
                ? "md:grid-cols-2 lg:grid-cols-4 max-w-[1200px]"
                : selectedPlans.length === 2
                ? "md:grid-cols-2 max-w-[620px]"
                : "md:grid-cols-3 max-w-[900px]"
            }`}
          >
            {selectedPlans.map((plan, index) => (
              <div
                key={plan._id}
                onClick={() => setSelectedPlanIndex(index)}
                className={`cursor-pointer transition-all duration-300 ${
                  Array.isArray(selectedPlanIndex)
                    ? selectedPlanIndex.includes(index)
                      ? "border-green-700 bg-green-100 scale-105 text-green-800"
                      : "border-gray-300 bg-white scale-100"
                    : selectedPlanIndex === index
                    ? "border-green-700 bg-green-100 scale-105 text-green-800"
                    : "border-gray-300 bg-white scale-100"
                }`}
              >
                <PricingCard
                  {...plan}
                  title={plan.title || plan.name}
                  description={plan.description}
                  isHighlighted={
                    Array.isArray(selectedPlanIndex)
                      ? selectedPlanIndex.includes(index)
                      : selectedPlanIndex === index
                  }
                  keepWyroznione={selectedCategory === "Ogłoszenia"}
                />
              </div>
            ))}
          </div>
          <PricingCarousel selectedPlans={selectedPlans} />
        </>
      ) : (
        <div className="text-center">No plans available for this category</div>
      )}
    </div>
  );
};

export default PricingPage;