"use client";
import React, { useState } from "react";
import Button from "./Button";
import axios from "axios";
import { formatDateForAPI } from "@/utils/dateFormat";

function ProductRentCard({
  boatDetails = {
    pricePerDay: 215,
    rating: 4.5,
    reviews: 35,
    deposit: 500,
  },
  adId,
}) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [toggle, setToggle] = useState(null); // null | 'success' | 'error'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const calculateTotalPrice = () => {
    if (!startDate || !endDate) return null;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    if (days <= 0) return null;
    return {
      days,
      price: days * (boatDetails.pricePerDay || 215),
      deposit: boatDetails.deposit || 500,
    };
  };

  const total = calculateTotalPrice();

  const handleBooking = async () => {
    if (!startDate || !endDate) return;
    setLoading(true);
    setToggle(null);
    setError(null);
    try {
      const token = localStorage.getItem("token");
      let email = '';
      try {
        const userStr = localStorage.getItem("user");
        if (userStr) {
          const userObj = JSON.parse(userStr);
          email = userObj.email || '';
        }
      } catch (e) {}
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/book/create-booking`,
        {
          adId: adId,
          startDate: formatDateForAPI(startDate),
          endDate: formatDateForAPI(endDate),
          renterContact: {
            email: email,
          },
        },
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : undefined,
          },
        }
      );
      if (response.data?.success) {
        setToggle("success");
      } else {
        throw new Error(response.data?.message || 'Booking failed');
      }
    } catch (error) {
      console.error('Booking error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Błąd rezerwacji. Spróbuj ponownie.';
      setError(errorMessage);
      setToggle("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl border border-lightSilver">
      <div className="flex justify-between items-center">
        <div>
          <label className="block text-[10.5px] p-2 text-right font-[700]">
            DATA ODBIORU
          </label>
          <div
            className="relative rounded-md px-2 pb-2 text-right"
            onClick={() => document.getElementById("start-date").showPicker()}
          >
            <input
              id="start-date"
              type="date"
              className="w-full cursor-pointer opacity-0 absolute inset-0"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <span className="text-gray-500 text-[16px] font-[400]">
              {startDate || "Wybierz"}
            </span>
          </div>
        </div>
        <div>
          <label className="block text-[10.5px] p-2 text-right font-[700]">
            DATA ZWROTU
          </label>
          <div
            className="relative rounded-md px-2 pb-2 text-right"
            onClick={() => document.getElementById("end-date").showPicker()}
          >
            <input
              id="end-date"
              type="date"
              className="w-full cursor-pointer opacity-0 absolute inset-0"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
            <span className="text-gray-500 text-[16px] font-[400]">
              {endDate || "Wybierz"}
            </span>
          </div>
        </div>
      </div>
      <Button
        className="w-full bg-green hover:bg-green-600"
        onClick={handleBooking}
        disabled={loading || !startDate || !endDate}
      >
        {loading ? "Rezerwacja..." : "WYPOŻYCZ"}
      </Button>
      {toggle === "success" && (
        <div className="mt-2 p-2 bg-green-100 text-green-800 rounded">Rezerwacja udana!</div>
      )}
      {toggle === "error" && (
        <div className="mt-2 p-2 bg-red-100 text-red-800 rounded">
          {error || 'Błąd rezerwacji. Spróbuj ponownie.'}
        </div>
      )}
      {startDate && endDate && (
        <div className="space-y-2 mb-4 mt-2">
          <div className="flex justify-between">
            <span>
              {boatDetails.pricePerDay || 215}zł * {total?.days || 0} Dni
            </span>
            <span>{total?.price || 0}zł</span>
          </div>
          <div className="flex justify-between">
            <span>Kaucja (Zwrotna Przy Oddaniu)</span>
            <span>{boatDetails.deposit || 500}zł</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductRentCard;
