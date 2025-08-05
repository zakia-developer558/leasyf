"use client";

import React, { useState } from "react";
import { createPortal } from "react-dom";
import Button from "@/components/Button";

const DeleteAccountPopup = ({ isOpen, onClose, children }) => {
  const [isDeleted, setIsDeleted] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  if (!isOpen || typeof document === "undefined") return null;

  const handleDelete = () => {
    if (isChecked) {
      setIsDeleted(true);
      // Tu możesz dodać faktyczne usunięcie konta (API call, itp.)
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-30"
      onClick={onClose}
    >
      <div
        className="bg-white px-10 py-7 rounded-[12px] w-[95%] sm:w-[500px] relative border-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-5 text-gray-500 hover:text-gray-800 text-3xl"
        >
          &times;
        </button>

        <>
          <h2 className="text-xl font-semibold mb-4 text-center">{children}</h2>

          <div className="mt-4 text-sm">
            <label className="flex items-start gap-2">
             <input
  type="checkbox"
  checked={isChecked}
  onChange={() => setIsChecked(!isChecked)}
  className="w-4 h-4 mt-1 accent-blue-600 border-gray-400 rounded"
 />
              <span>
                Zapoznałem się i Akceptuję{" "}
                <a
                  href="https://www.leasy.com.pl/regulamin-test"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  Regulamin
                </a>{" "}
                oraz{" "}
                <a
                  href="https://www.leasy.com.pl/regulamin-test"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  Instrukcję usunięcia danych użytkownika
                </a>
              </span>
            </label>
          </div>

          <div className="flex gap-4 justify-center mt-8">
            <button
              onClick={handleDelete}
              disabled={!isChecked}
              className={`px-6 py-2 rounded-lg text-white ${
                isChecked
                  ? "bg-[#A41F15] hover:bg-red-800"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              Tak, usuń
            </button>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded-lg"
            >
              Nie, Anuluj
            </button>
          </div>
        </>
      </div>
    </div>,
    document.body
  );
};

export default DeleteAccountPopup;
