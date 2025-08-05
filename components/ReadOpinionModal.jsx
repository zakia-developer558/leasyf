import React from 'react';
import Button from '@/components/Button';
import { createPortal } from 'react-dom';

const ReadOpinionModal = ({ isOpen, onClose, item }) => {
  if (!isOpen) return null;

  // Only render portal on client side
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div 
      className='fixed inset-0 flex items-center justify-center z-50'
      onClick={onClose}
    >
      <div
        className='bg-white px-10 py-7 rounded-[12px] w-[648px] relative border-2'
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-3 right-8 text-gray-500 hover:text-gray-800 text-3xl"
        >
          &times;
        </button>
        
        {/* Owner Opinion Section */}
        <h2 className='text-lg font-semibold mb-4 text-left'>
        Szczegóły opinii dla Właściciel: {item?.właściciel?.name}
        </h2>

        {/* Owner Rating */}
        <div className='mb-4'>
          {/* <label className='block text-md font-medium mb-2'>Ocena właściciela</label> */}
          <div className='flex gap-2'>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`text-2xl ${item?.ownerRating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        {/* Owner Opinion Text */}
        <div className='mb-6'>
          {/* <label className='block text-md font-medium mb-2'>Opis opinii o właścicielu</label> */}
          <div className='w-full px-3 py-2 border rounded-lg min-h-[101px]'>
            {item?.ownerOpinion || 'Brak opinii'}
          </div>
        </div>

        {/* Product Opinion Section */}
        <h2 className='text-lg font-semibold mb-4 text-left'>
        Szczegóły opinii dla Produktu: {item?.Produkt}
        </h2>

        {/* Product Rating */}
        <div className='mb-4'>
          {/* <label className='block text-md font-medium mb-2'>Ocena produktu</label> */}
          <div className='flex gap-2'>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`text-2xl ${item?.productRating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        {/* Product Opinion Text */}
        <div className='mb-6'>
          {/* <label className='block text-md font-medium mb-2'>Opis opinii o produkcie</label> */}
          <div className='w-full px-3 py-2 border rounded-lg min-h-[101px]'>
            {item?.productOpinion || 'Brak opinii'}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ReadOpinionModal; 