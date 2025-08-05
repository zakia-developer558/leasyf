'use client';

import React from 'react';
import ViewAdAnnouncementCard from './ViewAdAnnouncementCard';

const ViewAdModal = ({ ad, user, ads, onClose }) => {
  if (!ad || !user) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center p-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl max-w-7xl w-full max-h-[95vh] overflow-y-auto p-8 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
          aria-label="Zamknij modal"
        >
          X
        </button>
        <ViewAdAnnouncementCard ad={ad} user={user} ads={ads} />
        <div className="mt-6 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
          >
            Zamknij
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewAdModal; 