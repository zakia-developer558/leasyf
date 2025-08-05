'use client';

import { useEffect } from 'react';

const Modal = ({ isOpen, onClose, children }) => {
  useEffect(() => {
    const handleEsc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center px-4 overflow-y-auto">
      <div className="relative bg-white rounded-lg p-6 max-w-2xl w-full my-10 max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-2 right-3 text-gray-500 text-2xl">&times;</button>
        {children}
      </div>
    </div>
  );
};
export default Modal;