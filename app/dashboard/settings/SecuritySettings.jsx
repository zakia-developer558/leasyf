"use client";
import React, { useState } from "react";
import DeleteAccountPopup from "@/components/DeleteAccountPopup";

const SecuritySettings = () => {
  const [formData, setFormData] = useState({
    newPassword: "",
    confirmPassword: "",
    currentPassword: "",
  });
  const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);

  const isFormValid = formData.newPassword && formData.confirmPassword && formData.currentPassword;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handleDeleteAccount = () => {
    setIsDeletePopupOpen(true);
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h3 className="text-[18px] font-[700] mb-4 border-b border-[#DDDDDD] pb-2">Zmiana hasła</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
            <div className="flex-1">
              <label
                htmlFor="newPassword"
                className="block text-[16px] font-[400] mb-1"
              >
                Nowe hasło
              </label>
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full h-[48px] px-3 py-2 border border-[#D1D5DB] rounded-[6px]"
                required
              />
            </div>

            <div className="flex-1">
              <label
                htmlFor="confirmPassword"
                className="block text-[16px] font-[400] mb-1 "
              >
                Potwierdź nowe hasło
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full h-[48px] px-3 py-2 border border-[#D1D5DB] rounded-[6px]"
                required
              />
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <label
              htmlFor="currentPassword"
              className="block text-[16px] font-[400] mb-1"
            >
              Obecne hasło do potwierdzenia
            </label>
            <input
              type="password"
              id="currentPassword"
              name="currentPassword"
              placeholder="••••••••"
              value={formData.currentPassword}
              onChange={handleChange}
              className="w-full h-[48px] px-3 py-2 border border-[#D1D5DB] rounded-[6px]"
              required
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={!isFormValid}
              className={`px-4 py-2 ${
                isFormValid ? 'bg-[#15A46D] hover:bg-emerald-600' : 'bg-gray-300 cursor-not-allowed'
              } text-white h-[45px] rounded-[6px] w-[98px] text-[16px] font-[700]`}
            >
              Zapisz
            </button>
          </div>
        </form>

        <div className="mt-12">
          <h3 className="text-[18px] font-[700] mb-4 border-b border-[#DDDDDD] pb-2">Konto</h3>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-[#111111] text-[18px] font-[700]">
              Usuń moje konto
            </p>
            <button
              onClick={handleDeleteAccount}
              className="py-2 px-4 bg-[#A41F15] h-[45px] rounded-[6px] w-[180px] text-white hover:bg-red-800 text-[16px] font-[700]"
            >
              Usuń konto
            </button>
          </div>
        </div>
      </div>
      <DeleteAccountPopup
        isOpen={isDeletePopupOpen}
        onClose={() => setIsDeletePopupOpen(false)}
        children={"Chcesz usunąć swoje konto? "}
      />
    </div>
  );
};

export default SecuritySettings;
