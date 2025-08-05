'use client';

import React, { useState, useEffect } from 'react';
import { LuX, LuTrash } from 'react-icons/lu';
import axios from 'axios';
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { toast } from 'react-hot-toast';

// Available options for dropdowns (defined outside the component)
const monthOptions = ["Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec", "Lipiec", "Sierpień", "Wrzesień", "Październik", "Listopad", "Grudzień"];
const weekdayOptions = ["Pon", "Wto", "Śro", "Czw", "Pią", "Sob", "Ndz"];
const pickupTimeOptions = ["od 10:00 do 12:00", "od 12:00 do 14:00", "od 14:00 do 16:00", "od 16:00 do 18:00"];
const returnTimeOptions = ["od 10:00 do 12:00", "od 11:00 do 14:00", "od 14:00 do 16:00", "od 16:00 do 18:00"];
const paymentMethodOptions = ["Gotówka", "Przelew tradycyjny", "BLIK", "Revolut", "PayPal", "Karta"];

// Import MultiSelectDropdown component
const MultiSelectDropdown = ({ label, options, selected, onChange }) => {
  return (
    <div className="flex flex-col space-y-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <div className="border border-gray-300 rounded p-2 max-h-48 overflow-y-auto">
        {options.map((option, index) => (
          <div key={index} className="flex items-center mb-2">
            <input
              type="checkbox"
              id={`${label.toLowerCase().replace(/\s+/g, '-')}-${index}`}
              checked={selected.includes(option)}
              onChange={() => {
                if (selected.includes(option)) {
                  onChange(selected.filter(item => item !== option));
                } else {
                  onChange([...selected, option]);
                }
              }}
              className="mr-2 h-4 w-4 rounded border-gray-300 focus:ring-castletonGreen"
            />
            <label 
              htmlFor={`${label.toLowerCase().replace(/\s+/g, '-')}-${index}`} 
              className="text-sm text-gray-700 cursor-pointer"
            >
              {option}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

const EditAdModal = ({
  isOpen,
  onClose,
  adData,
  onSave, // Callback to refresh data after successful update
  // isSaving // Add later for loading state
}) => {
  if (!isOpen || !adData) return null;

  // State for saving
  const [isSaving, setIsSaving] = useState(false);

  // Initialize form state with adData
  const [formData, setFormData] = useState({
    title: adData.title || '',
    description: adData.description || '',
    price: adData.price || 0,
    deposit: adData.deposit || 0,
    category: adData.category?._id || adData.category || '',
    subcategory: adData.subcategory?._id || adData.subcategory || '',
    pickupAddress: adData.pickupLocation?.address || '',
    returnAddress: adData.returnLocation?.address || '',
    loanPeriod: adData.loanPeriod || '',
    paymentMethods: adData.paymentMethods || [],
    pickupHours: adData.availability?.pickupHours || '',
    returnHours: adData.availability?.returnHours || '',
    months: adData.availability?.months || [],
    daysOfWeek: adData.availability?.daysOfWeek || [],
    status: adData.status || 'draft',
    photos: adData.photos || [],
    contractTemplate: adData.contractTemplate || null,
    loanCondition: adData.loanCondition || null
  });
  
  // File upload states
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [isUploadingContract, setIsUploadingContract] = useState(false);
  const [isUploadingTerms, setIsUploadingTerms] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  
  // Category states
  const [allCategories, setAllCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [categoryError, setCategoryError] = useState(null);
  
  // Multi-select states - initialized directly from adData for simplicity
  const [selectedMonths, setSelectedMonths] = useState(adData.availability?.months?.filter(month => monthOptions.includes(month)) || []);
  const [selectedWeekdays, setSelectedWeekdays] = useState(adData.availability?.daysOfWeek?.filter(day => weekdayOptions.includes(day)) || []);
  const [selectedPickupTimes, setSelectedPickupTimes] = useState(
    adData.availability?.pickupHours ? 
      adData.availability.pickupHours.split(', ').filter(time => pickupTimeOptions.includes(time)) : []
  );
  const [selectedReturnTimes, setSelectedReturnTimes] = useState(
    adData.availability?.returnHours ? 
      adData.availability.returnHours.split(', ').filter(time => returnTimeOptions.includes(time)) : []
  );
  const [selectedPaymentMethods, setSelectedPaymentMethods] = useState(adData.paymentMethods?.filter(method => paymentMethodOptions.includes(method)) || []);
  
  // Initialize Firebase Storage (assuming app is imported elsewhere)
  let storage;
  try {
    // Import dynamically
    const { app } = require('@/lib/firebase');
    storage = getStorage(app);
  } catch (error) {
    console.error("Error initializing Firebase storage:", error);
  }
  
  // Update form data's arrays/strings when MultiSelect states change
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      months: selectedMonths,
      daysOfWeek: selectedWeekdays,
      pickupHours: selectedPickupTimes.join(', '),
      returnHours: selectedReturnTimes.join(', '),
      paymentMethods: selectedPaymentMethods
    }));
  }, [selectedMonths, selectedWeekdays, selectedPickupTimes, selectedReturnTimes, selectedPaymentMethods]);
  
  // Initialize form state and multi-select states only when adData changes
  useEffect(() => {
    if (adData) {
      setFormData({
        title: adData.title || '',
        description: adData.description || '',
        price: adData.price || 0,
        deposit: adData.deposit || 0,
        category: adData.category?._id || adData.category || '',
        subcategory: adData.subcategory?._id || adData.subcategory || '',
        pickupAddress: adData.pickupLocation?.address || '',
        returnAddress: adData.returnLocation?.address || '',
        loanPeriod: adData.loanPeriod || '',
        paymentMethods: adData.paymentMethods || [],
        pickupHours: adData.availability?.pickupHours || '',
        returnHours: adData.availability?.returnHours || '',
        months: adData.availability?.months || [],
        daysOfWeek: adData.availability?.daysOfWeek || [],
        status: adData.status || 'draft',
        photos: adData.photos || [],
        contractTemplate: adData.contractTemplate || null,
        loanCondition: adData.loanCondition || null
      });

      // Initialize multi-select states based on the new adData
      setSelectedMonths(adData.availability?.months?.filter(month => monthOptions.includes(month)) || []);
      setSelectedWeekdays(adData.availability?.daysOfWeek?.filter(day => weekdayOptions.includes(day)) || []);
      setSelectedPickupTimes(
        adData.availability?.pickupHours ? 
          adData.availability.pickupHours.split(', ').filter(time => pickupTimeOptions.includes(time)) : []
      );
      setSelectedReturnTimes(
        adData.availability?.returnHours ? 
          adData.availability.returnHours.split(', ').filter(time => returnTimeOptions.includes(time)) : []
      );
      
      // Correctly parse paymentMethods: check if it's an array with a string, then split
      let parsedPaymentMethods = [];
      if (Array.isArray(adData.paymentMethods) && adData.paymentMethods.length > 0 && typeof adData.paymentMethods[0] === 'string') {
        parsedPaymentMethods = adData.paymentMethods[0]
                                .split(', ')
                                .map(method => method.trim())
                                .filter(method => paymentMethodOptions.includes(method));
      } else if (Array.isArray(adData.paymentMethods)) {
        // Handle case where it might be an array of strings directly (more robust)
        parsedPaymentMethods = adData.paymentMethods.filter(method => paymentMethodOptions.includes(method));
      }
      setSelectedPaymentMethods(parsedPaymentMethods);
      
      // Fetch categories based on the new adData (this effect handles category selection)
      // No need to reset selectedCategory/Subcategory here, the fetch effect does it
    }
  }, [adData]); // Only depend on adData
  
  // Fetch categories and set selected category/subcategory based on adData
  useEffect(() => {
    if (!adData) return; // Don't run if adData is not yet available

    const fetchCategoriesAndSetSelection = async () => {
      setIsLoadingCategories(true);
      setCategoryError(null);
      try {
        const token = localStorage.getItem('token');
        const headers = {};
        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/cat/get-categories`,
          { headers }
        );

        if (response.data && response.data.success) {
          const fetchedCategories = response.data.categories || [];
          setAllCategories(fetchedCategories);
          
          // Set selected category and subcategory based on current adData
          if (adData.category) {
            const currentCategoryId = typeof adData.category === 'object' ? adData.category._id : adData.category;
            const categoryObj = fetchedCategories.find(cat => cat._id === currentCategoryId);
            
            if (categoryObj) {
              setSelectedCategory(categoryObj.name);
              const currentSubcategories = categoryObj.subcategories || [];
              setSubcategories(currentSubcategories);
              
              if (adData.subcategory) {
                const currentSubcategoryId = typeof adData.subcategory === 'object' ? adData.subcategory._id : adData.subcategory;
                const subcategoryObj = currentSubcategories.find(sub => sub._id === currentSubcategoryId);
                
                if (subcategoryObj) {
                  setSelectedSubcategory(subcategoryObj.name);
                }
              }
            }
          }
        } else {
          throw new Error(response.data?.message || 'Failed to fetch categories');
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
        setCategoryError(error.message || 'An error occurred while fetching categories.');
      } finally {
        setIsLoadingCategories(false);
      }
    };

    fetchCategoriesAndSetSelection();
  }, [adData]); // Depend only on adData for fetching and setting initial category selection

  // Upload file to Firebase Storage
  const uploadFileToFirebase = async (file, pathPrefix) => {
    if (!file || !storage) return null;
    
    setUploadError(null);
    const fileName = `${pathPrefix}/${Date.now()}_${file.name}`;
    const storageRef = ref(storage, fileName);

    try {
      const snapshot = await uploadBytes(storageRef, file);
      const downloadUrl = await getDownloadURL(snapshot.ref);
      console.log('File uploaded successfully:', downloadUrl);
      return downloadUrl;
    } catch (error) {
      console.error("Error uploading file:", error);
      setUploadError(`Error uploading file: ${error.message}`);
      return null;
    }
  };

  // Handle photo removal
  const handleRemovePhoto = (index) => {
    const updatedPhotos = [...formData.photos];
    updatedPhotos.splice(index, 1);
    setFormData(prev => ({ ...prev, photos: updatedPhotos }));
  };

  // Handle adding a new photo
  const handleAddPhoto = async (e) => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    const file = e.target.files[0];
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select an image file');
      return;
    }
    
    // Check if we already have 3 photos
    if (formData.photos.length >= 3) {
      setUploadError('Maximum 3 photos allowed');
      return;
    }
    
    setIsUploadingPhoto(true);
    const imageUrl = await uploadFileToFirebase(file, 'images');
    
    if (imageUrl) {
      setFormData(prev => ({
        ...prev,
        photos: [...prev.photos, imageUrl]
      }));
    }
    
    setIsUploadingPhoto(false);
    // Reset file input
    e.target.value = null;
  };

  // Handle document uploads (contract/terms)
  const handleDocumentChange = async (e, docType) => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    const file = e.target.files[0];
    const acceptedTypes = ['.pdf', '.doc', '.docx'];
    const fileExtension = file.name.substring(file.name.lastIndexOf('.'));
    
    if (!acceptedTypes.some(type => fileExtension.toLowerCase().includes(type))) {
      setUploadError(`Please select a PDF or Word document`);
      return;
    }
    
    const setLoading = docType === 'contract' ? setIsUploadingContract : setIsUploadingTerms;
    setLoading(true);
    
    const fileUrl = await uploadFileToFirebase(file, docType === 'contract' ? 'contracts' : 'terms');
    
    if (fileUrl) {
      setFormData(prev => ({
        ...prev,
        [docType === 'contract' ? 'contractTemplate' : 'loanCondition']: fileUrl
      }));
    }
    
    setLoading(false);
    // Reset file input
    e.target.value = null;
  };

  // Handle document removal
  const handleRemoveDocument = (docType) => {
    setFormData(prev => ({
      ...prev,
      [docType === 'contract' ? 'contractTemplate' : 'loanCondition']: null
    }));
  };

  // Handle category change
  const handleCategoryChange = (e) => {
    const categoryName = e.target.value;
    setSelectedCategory(categoryName);
    setSelectedSubcategory(''); // Reset subcategory when category changes

    const category = allCategories.find(cat => cat.name === categoryName);
    if (category) {
      setSubcategories(category.subcategories || []);
      // Update form data with category ID
      setFormData(prev => ({
        ...prev,
        category: category._id,
        subcategory: '' // Clear subcategory ID as well
      }));
    } else {
      setSubcategories([]);
      // Clear category ID if no category is selected
      setFormData(prev => ({
        ...prev,
        category: '',
        subcategory: ''
      }));
    }
  };

  // Handle subcategory change
  const handleSubcategoryChange = (e) => {
    const subcategoryName = e.target.value;
    setSelectedSubcategory(subcategoryName);
    
    const category = allCategories.find(cat => cat.name === selectedCategory);
    if (category) {
      const subcategory = category.subcategories?.find(sub => sub.name === subcategoryName);
      if (subcategory) {
        // Update form data with subcategory ID
        setFormData(prev => ({
          ...prev,
          subcategory: subcategory._id
        }));
      } else {
        // Clear subcategory ID if no subcategory is selected
        setFormData(prev => ({ ...prev, subcategory: '' }));
      }
    } else {
      // Clear subcategory ID if parent category is somehow lost
      setFormData(prev => ({ ...prev, subcategory: '' }));
    }
  };

  // Handle input changes for text fields, textareas, number inputs, etc.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Clear any previous errors
    setUploadError(null);
    
    // Basic validation
    if (!formData.title || !formData.description || !formData.category) {
      setUploadError('Please fill in all required fields (title, description, category)');
      return;
    }
    
    // Log selected values for debugging (can be removed in production)
    console.log('Selected months:', selectedMonths);
    console.log('Selected weekdays:', selectedWeekdays);
    console.log('Selected pickup times:', selectedPickupTimes);
    console.log('Selected return times:', selectedReturnTimes);
    console.log('Selected payment methods:', selectedPaymentMethods);
    
    // Format the data according to the API structure
    const submitData = {
      title: formData.title,
      description: formData.description,
      price: Number(formData.price),
      deposit: Number(formData.deposit),
      category: formData.category,
      subcategory: formData.subcategory,
      photos: formData.photos,
      status: formData.status,
      loanPeriod: formData.loanPeriod,
      contractTemplate: formData.contractTemplate,
      loanCondition: formData.loanCondition,
      pickupLocation: {
        address: formData.pickupAddress
      },
      returnLocation: {
        address: formData.returnAddress
      },
      availability: {
        months: selectedMonths,
        daysOfWeek: selectedWeekdays,
        pickupHours: selectedPickupTimes.join(', '),
        returnHours: selectedReturnTimes.join(', ')
      },
      paymentMethods: selectedPaymentMethods.join(', ') // Join the array into a string
    };
    
    setIsSaving(true);
    
    try {
      // Get token from local storage
      const token = localStorage.getItem('token');
      
      // Call the PATCH API endpoint to update the listing
      const response = await axios.patch(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/ad/update-listing/${adData._id}`,
        submitData,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      if (response.data && response.data.success) {
        // Show success toast
        toast.success('Ogłoszenie zostało zaktualizowane!');
        
        // Call the onSave callback if provided
        if (typeof onSave === 'function') {
          onSave(response.data.ad);
        }
        
        // Close the modal
        onClose();
        
        // Reload the page
        window.location.reload();
        
      } else {
        throw new Error(response.data?.message || 'Failed to update the listing');
      }
    } catch (error) {
      console.error('Error updating listing:', error);
      
      // Handle API errors
      let errorMessage = 'An error occurred while updating the listing';
      
      if (error.response && error.response.data) {
        errorMessage = error.response.data.message || errorMessage;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setUploadError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center p-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto p-8 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
          aria-label="Zamknij modal"
        >
          <LuX className="w-6 h-6" />
        </button>

        <h2 className="text-2xl font-semibold mb-6 text-chineseBlack">Edytuj ogłoszenie</h2>
        
        {uploadError && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
            {uploadError}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* LEFT COLUMN */}
            <div className="flex flex-col gap-4">
              {/* Title */}
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                  Tytuł ogłoszenia
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-castletonGreen focus:border-castletonGreen"
                  required
                />
              </div>
              {/* Price */}
              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                  Cena za dzień wypożyczenia
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-castletonGreen focus:border-castletonGreen"
                    required
                  />
                  <span className="text-gray-500">zł za dzień</span>
                </div>
              </div>
              {/* Deposit */}
              <div>
                <label htmlFor="deposit" className="block text-sm font-medium text-gray-700 mb-1">
                  Kaucja (zwrotna po oddaniu)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    id="deposit"
                    name="deposit"
                    value={formData.deposit}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-castletonGreen focus:border-castletonGreen"
                  />
                  <span className="text-gray-500">zł</span>
                </div>
              </div>
              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                  Opis przedmiotu
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-castletonGreen focus:border-castletonGreen"
                  required
                ></textarea>
              </div>
              {/* Pickup Address */}
              <div>
                <label htmlFor="pickupAddress" className="block text-sm font-medium text-gray-700 mb-1">
                  Adres odbioru
                </label>
                <input
                  type="text"
                  id="pickupAddress"
                  name="pickupAddress"
                  value={formData.pickupAddress}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-castletonGreen focus:border-castletonGreen"
                />
              </div>
              {/* Return Address */}
              <div>
                <label htmlFor="returnAddress" className="block text-sm font-medium text-gray-700 mb-1">
                  Adres zwrotu
                </label>
                <input
                  type="text"
                  id="returnAddress"
                  name="returnAddress"
                  value={formData.returnAddress}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-castletonGreen focus:border-castletonGreen"
                />
              </div>
              {/* Loan Period */}
              <div>
                <label htmlFor="loanPeriod" className="block text-sm font-medium text-gray-700 mb-1">
                  Okres wypożyczenia (min.)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    id="loanPeriod"
                    name="loanPeriod"
                    value={formData.loanPeriod}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-castletonGreen focus:border-castletonGreen"
                  />
                  <span className="text-gray-500">dni</span>
                </div>
              </div>
              {/* Category */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                  Kategoria
                </label>
                {isLoadingCategories ? (
                  <p className="text-sm text-gray-500">Ładowanie kategorii...</p>
                ) : categoryError ? (
                  <p className="text-sm text-red-500">{categoryError}</p>
                ) : (
                  <select
                    id="category"
                    name="category"
                    value={selectedCategory}
                    onChange={handleCategoryChange}
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-castletonGreen focus:border-castletonGreen"
                  >
                    <option value="">Wybierz kategorię</option>
                    {allCategories.map(cat => (
                      <option key={cat._id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              {/* Subcategory */}
              <div>
                <label htmlFor="subcategory" className="block text-sm font-medium text-gray-700 mb-1">
                  Podkategoria
                </label>
                <select
                  id="subcategory"
                  name="subcategory"
                  value={selectedSubcategory}
                  onChange={handleSubcategoryChange}
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-castletonGreen focus:border-castletonGreen"
                  disabled={!selectedCategory || subcategories.length === 0 || isLoadingCategories}
                >
                  <option value="">
                    {!selectedCategory 
                      ? "Najpierw wybierz kategorię" 
                      : subcategories.length === 0 
                        ? "Brak podkategorii" 
                        : "Wybierz podkategorię"
                    }
                  </option>
                  {subcategories.map(sub => (
                    <option key={sub._id} value={sub.name}>
                      {sub.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-4">
              {/* Photos */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Zdjęcia (max 3)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {formData.photos.map((photo, index) => (
                    <div key={index} className="relative group">
                      <img 
                        src={photo} 
                        alt={`Zdjęcie ${index + 1}`} 
                        className="w-full h-24 object-cover rounded border border-gray-200"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center">
                        <button 
                          type="button"
                          onClick={() => handleRemovePhoto(index)}
                          className="text-white bg-red-500 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        >
                          <LuTrash className="w-5 h-5" />
                        </button>
                      </div>
                      <span className="absolute bottom-0 right-0 bg-white text-xs px-1 rounded-tl">
                        {index + 1}/{formData.photos.length}
                      </span>
                    </div>
                  ))}
                  {formData.photos.length < 3 && (
                    <div className="border-2 border-dashed border-gray-300 rounded flex items-center justify-center h-24 bg-gray-50">
                      <label htmlFor="add-photo" className="cursor-pointer text-center p-2">
                        <span className="block text-sm font-medium text-gray-700">
                          {isUploadingPhoto ? "Uploading..." : "Dodaj zdjęcie"}
                        </span>
                        <span className="text-xs text-gray-500 block">Kliknij, aby wybrać</span>
                        <input
                          type="file"
                          id="add-photo"
                          accept="image/*"
                          className="hidden"
                          onChange={handleAddPhoto}
                          disabled={isUploadingPhoto}
                        />
                      </label>
                    </div>
                  )}
                </div>
              </div>
              {/* Months */}
              <div>
                <MultiSelectDropdown
                  label="Miesiąc"
                  options={monthOptions}
                  selected={selectedMonths}
                  onChange={setSelectedMonths}
                />
              </div>
              {/* Days of week */}
              <div>
                <MultiSelectDropdown
                  label="Dni tygodnia"
                  options={weekdayOptions}
                  selected={selectedWeekdays}
                  onChange={setSelectedWeekdays}
                />
              </div>
              {/* Pickup hours */}
              <div>
                <MultiSelectDropdown
                  label="Godziny odbioru"
                  options={pickupTimeOptions}
                  selected={selectedPickupTimes}
                  onChange={setSelectedPickupTimes}
                />
              </div>
              {/* Return hours */}
              <div>
                <MultiSelectDropdown
                  label="Godziny zwrotu"
                  options={returnTimeOptions}
                  selected={selectedReturnTimes}
                  onChange={setSelectedReturnTimes}
                />
              </div>
              {/* Payment methods */}
              <div>
                <MultiSelectDropdown
                  label="Metody płatności"
                  options={paymentMethodOptions}
                  selected={selectedPaymentMethods}
                  onChange={setSelectedPaymentMethods}
                />
              </div>
              {/* Contract template */}
              <div>
                <label className="text-gray-700 font-medium whitespace-nowrap">Wzór umowy</label>
                <div className="flex items-center gap-2 flex-1">
                  {formData.contractTemplate ? (
                    <div className="flex items-center justify-between w-full p-2 border border-gray-300 rounded">
                      <a 
                        href={formData.contractTemplate} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-blue-600 hover:underline text-sm truncate max-w-[calc(100%-30px)]"
                        title={formData.contractTemplate}
                      >
                        {formData.contractTemplate.split('/').pop().length > 25 
                          ? formData.contractTemplate.split('/').pop().substring(0, 25) + '...' 
                          : formData.contractTemplate.split('/').pop() || 'Pobierz wzór umowy'}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleRemoveDocument('contract')}
                        className="text-red-500 hover:text-red-700 flex-shrink-0"
                      >
                        <LuX className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => handleDocumentChange(e, 'contract')}
                        className="hidden"
                        id="contract-upload"
                        disabled={isUploadingContract}
                      />
                      <label 
                        htmlFor="contract-upload" 
                        className="px-3 py-1 bg-gray-700 text-white text-sm rounded cursor-pointer"
                      >
                        {isUploadingContract ? "Uploading..." : "Dodaj plik"}
                      </label>
                    </>
                  )}
                </div>
              </div>
              {/* Loan condition */}
              <div>
                <label className="text-gray-700 font-medium whitespace-nowrap">Warunki wypożyczenia</label>
                <div className="flex items-center gap-2 flex-1">
                  {formData.loanCondition ? (
                    <div className="flex items-center justify-between w-full p-2 border border-gray-300 rounded">
                      <a 
                        href={formData.loanCondition} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-blue-600 hover:underline text-sm truncate max-w-[calc(100%-30px)]"
                        title={formData.loanCondition}
                      >
                        {formData.loanCondition.split('/').pop().length > 25 
                          ? formData.loanCondition.split('/').pop().substring(0, 25) + '...' 
                          : formData.loanCondition.split('/').pop() || 'Pobierz warunki wypożyczenia'}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleRemoveDocument('terms')}
                        className="text-red-500 hover:text-red-700 flex-shrink-0"
                      >
                        <LuX className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => handleDocumentChange(e, 'terms')}
                        className="hidden"
                        id="terms-upload"
                        disabled={isUploadingTerms}
                      />
                      <label 
                        htmlFor="terms-upload" 
                        className="px-3 py-1 bg-gray-700 text-white text-sm rounded cursor-pointer"
                      >
                        {isUploadingTerms ? "Uploading..." : "Dodaj plik"}
                      </label>
                    </>
                  )}
                </div>
              </div>
              {/* Leasy auto contract */}
              <div className="border border-dashed border-gray-300 rounded-lg bg-gray-50 p-4 mt-4 space-y-2">
                <label className="flex items-start gap-2 text-sm text-gray-700 font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-1 w-4 h-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    id="leasy-template"
                    name="leasy-template"
                  />
                  <div>
                    <span className="font-semibold">Dodaj automatyczny wzór umowy od Leasy</span>
                    <p className="text-xs text-gray-500 mt-1">
                      Jeśli nie posiadasz własnej umowy – możemy użyć uniwersalnego wzoru Leasy. 
                      Dane zostaną uzupełnione automatycznie po potwierdzeniu wypożyczenia.
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>
          {/* Action Buttons */}
          <div className="mt-8 pt-4 border-t flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
              disabled={isSaving}
            >
              Anuluj
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green text-white rounded hover:opacity-90 disabled:opacity-70 disabled:cursor-not-allowed"
              disabled={isSaving || isUploadingPhoto || isUploadingContract || isUploadingTerms}
            >
              {isSaving ? 'Zapisywanie...' : 'Zapisz zmiany'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditAdModal;
