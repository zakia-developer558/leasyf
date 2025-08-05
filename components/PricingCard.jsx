import CheckIcon from "./icons/CheckIcon";
import CheckIconHighlighted from "./icons/CheckIconHighlighted";
import Image from "next/image";
import whitearrow from "@/assets/pricingcards/whitearrow.svg";
import Ogłoszeniezielonedark from "@/assets/pricingcards/Ogłoszeniezielone.svg";
import ogłoszbiałelight from "@/assets/pricingcards/ogłoszbiałe1.svg";
import wyrozbiałelight from "@/assets/pricingcards/wyrozbiałe.svg";
import WyróżZielonedark from "@/assets/pricingcards/WyróżZielone.svg";
import { useState } from "react";
import { useRouter } from "next/navigation";

const PricingCard = ({
  img,
  title,
  description,
  price,
  priceTag,
  features,
  isHighlighted,
  imglight,
  imgdark,
  keepWyroznione = false,
  _id, // planId from the API
}) => {
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();

  const handleSubscribe = async () => {
    setIsSubscribing(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        throw new Error('Authentication required. Please log in.');
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/sub/subscribe`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          planId: _id,
          paymentMethod: "T-Pay"
        }),
        credentials: 'include'
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Subscription failed');
      }

      const data = await response.json();
      
      // Check if the response contains a payment URL
      if (data.paymentUrl) {
        // Redirect to the T-Pay payment URL
        window.location.href = data.paymentUrl;
      } else {
        // Fallback if no URL is provided
        console.log('Subscription successful:', data);
        router.push('/subscription/success');
      }
      
    } catch (err) {
      console.error('Subscription error:', err);
      setError(err.message || 'Failed to subscribe. Please try again.');
      
      if (err.message.includes('Authentication') || err.message.includes('unauthorized')) {
        router.push('/login');
      }
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <div
      className={`relative p-7 sm:p-10 rounded-[26px] ${
        isHighlighted
          ? "bg-[#075A39] text-white scale-105 border-green shadow-[0px_42px_34px_-20px_#b2a9f3] z-50"
          : "bg-white text-[#848199]"
      } transition-transform duration-300 w-[250px] sm:w-full flex flex-col gap-7`}
    >
      {/* Error message */}
      {error && (
        <div className="text-red-500 text-sm mb-2">
          {error}
        </div>
      )}

      {/* Rest of the component remains the same */}
      <Image
        src={
          title === "Ogłoszenie"
            ? isHighlighted
              ? imglight
              : imgdark
            : title === "Wyróżnienie"
            ? isHighlighted
              ? imglight
              : imgdark
            : isHighlighted
            ? whitearrow
            : img
        }
        alt={title}
        height={60}
        width={60}
        className="absolute top-4 left-2 sm:left-4"
      />

      <div className="mt-10">
        <h2
          className={`text-2xl font-extrabold ${
            isHighlighted ? "text-white" : "text-black"
          }`}
        >
          {price}
          <span className="text-sm font-medium">{priceTag}</span>
        </h2>
        <h3
          className={`text-xl font-semibold mt-2 ${
            isHighlighted ? "text-white" : "text-black"
          }`}
        >
          {title}
        </h3>
        <p className="text-[13px] sm:text-[16px] mt-1">{description}</p>
      </div>

      <ul className="space-y-3 text-sm">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center space-x-2">
            <span
              className={`rounded-full flex justify-center items-center shrink-0 ${
                isHighlighted ? "bg-[rgba(203,255,234,0.1)]" : "bg-[#effaf6]"
              }`}
              style={{ width: "40px", height: "40px" }}
            >
              {index === 0 && (!keepWyroznione || (keepWyroznione && title !== "Wyróżnienie")) ? (
                <Image
                  src={
                    isHighlighted
                      ? ogłoszbiałelight
                      : Ogłoszeniezielonedark
                  }
                  alt="Ikona 1"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              ) : index === 1 || keepWyroznione? (
                <Image
                  src={
                    isHighlighted
                      ? wyrozbiałelight
                      : WyróżZielonedark
                  }
                  alt="Ikona 2"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              ) : isHighlighted ? (
                <CheckIconHighlighted />
              ) : (
                <CheckIcon />
              )}
            </span>
            <span className="text-[12px] sm:text-[15px]">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={handleSubscribe}
        disabled={isSubscribing}
        className={`w-full py-3 px-6 rounded-[24px] font-medium text-lg shadow-md active:bg-[#15A46D] active:text-white ${
          isHighlighted
            ? "bg-[#15A46D] text-white"
            : "bg-[#e6fff5] text-[#15A46D] hover:bg-green-700"
        } transition flex justify-center items-center ${
          isSubscribing ? "opacity-70 cursor-not-allowed" : ""
        }`}
      >
        {isSubscribing ? (
          <span className="flex items-center">
            <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
          </span>
        ) : (
          "Wybierz plan"
        )}
      </button>
    </div>
  );
};

export default PricingCard;