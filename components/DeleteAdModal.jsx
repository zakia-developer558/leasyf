'use client';

import React from 'react';
import { LuX } from 'react-icons/lu';

const DeleteAdModal = ({
  isOpen,
  onClose,
  onConfirm,
  adTitle,
  isDeleting // To disable button during API call
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative">
        {/* Close Button (Top Right) */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
          aria-label="Zamknij modal"
          disabled={isDeleting}
        >
          <LuX className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-semibold mb-4 text-gray-800">Potwierdź usunięcie</h2>

        <p className="mb-6 text-gray-600">
          Czy na pewno chcesz usunąć ogłoszenie:
          <strong className="ml-1">{adTitle || 'to ogłoszenie'}?</strong>
          <br />
          Tej operacji nie można cofnąć.
        </p>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 disabled:opacity-50"
          >
            Anuluj
          </button>
          <button
            onClick={onConfirm}
            disabled={isDeleting}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDeleting ? 'Usuwanie...' : 'Usuń'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteAdModal; 