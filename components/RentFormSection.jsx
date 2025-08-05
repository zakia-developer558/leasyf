import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@nextui-org/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

const RentFormSection = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    startDate: '',
    endDate: '',
    location: '',
    months: [],
    daysOfWeek: []
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = () => {
    try {
      // Construct the availability object
      const availability = {
        months: formData.months.length > 0 ? formData.months : ['August', 'September'],
        daysOfWeek: formData.daysOfWeek.length > 0 ? formData.daysOfWeek : ['aa']
      };

      // Encode the availability object for the URL
      const encodedAvailability = encodeURIComponent(JSON.stringify(availability));

      // Construct the search URL with all parameters
      const searchParams = new URLSearchParams({
        availability: encodedAvailability,
        title: formData.title || '',
        startDate: formData.startDate || '',
        endDate: formData.endDate || '',
        location: formData.location || ''
      });

      // Store the search parameters in localStorage
      localStorage.setItem('searchParams', searchParams.toString());

      // Redirect to search page
      window.location.href = '/search';

    } catch (err) {
      console.error('Search error:', err);
      setError(err.message);
    }
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6">Find Your Perfect Rental</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#15A46D]"
              placeholder="Search by title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#15A46D]"
              placeholder="Enter location"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Date
            </label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#15A46D]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End Date
            </label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#15A46D]"
            />
          </div>
        </div>
        
        <div className="mt-6">
          <Button
            className="w-full bg-[#15A46D] text-white"
            onClick={handleSearch}
            isLoading={loading}
          >
            {!loading && <MagnifyingGlassIcon className="w-5 h-5 mr-2" />}
            Search
          </Button>
          {error && (
            <p className="text-red-500 text-sm mt-2">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default RentFormSection; 