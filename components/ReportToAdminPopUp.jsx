import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import Button from '@/components/Button';

const ReportToAdminPopUp = ({ isOpen, onClose }) => {
  const [isReported, setIsReported] = useState(false);
  
  if (!isOpen) return null;

  const handleReport = () => {
    setIsReported(true);
  };

  // Only render portal on client side
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div 
      className='fixed inset-0 flex items-center justify-center z-50'
      onClick={onClose}
    >
      <div
        className='bg-white px-10 py-7 rounded-[12px] w-[95%] sm:w-[500px] relative border-2'
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-3 right-5 text-gray-500 hover:text-gray-800 text-3xl"
        >
          &times;
        </button>
        
        {!isReported ? (
          <>
            <h2 className="text-xl font-semibold mb-4 text-center">
              Czy chcesz zgłosić opinie do administratora strony Leasy?
            </h2>
            <div className='flex gap-4 justify-center mt-8'>
              <button 
                onClick={handleReport}
                className='px-6 py-2 bg-[#A41F15] hover:bg-red-800 text-white rounded-lg'
              >
                Tak, zgłoś
              </button>
              <button 
                onClick={onClose}
                className='px-6 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded-lg'
              >
                Nie, Anuluj
              </button>
            </div>
          </>
        ) : (
          <div className="text-center">
            <p className="text-lg">
              Dziękujemy. Twoje zgłoszenie zostało wysłane do administratora strony Leasy. Odpowiemy w ciągu 48h.
            </p>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};

export default ReportToAdminPopUp; 