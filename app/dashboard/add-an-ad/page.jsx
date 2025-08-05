'use client';

import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from 'next/navigation';
import toast, { Toaster } from 'react-hot-toast';
import InputField from "@/components/InputField";
import CounterInput from "@/components/CounterInput";
import FileUpload from "@/components/FileUpload";
import SelectField from "@/components/SelectField";
import Button from "@/components/FormButton";
import AddressInput from "@/components/AddressInput";
import { LuScanEye, LuX } from "react-icons/lu";
import Image from 'next/image';
import MultiSelectDropdown from "@/components/MultiSelectDropdown";

// Import Firebase Storage functions and app
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { app } from '@/lib/firebase'; // Assuming app is exported from your firebase.js

// Initialize Firebase Storage
const storage = getStorage(app);

export default function AddListingForm() {
    const router = useRouter();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [pickupAddress, setPickupAddress] = useState('');
    const [returnAddress, setReturnAddress] = useState('');
    const [isHighlighted, setIsHighlighted] = useState(false);
    const [price, setPrice] = useState(10);
    const [deposit, setDeposit] = useState(10);
    const [rentalPeriod, setRentalPeriod] = useState(10);
    const [isChecked, setIsChecked] = useState(false);

    // State for files and their URLs
    const [imageFiles, setImageFiles] = useState([]); // Holds File objects
    const [imageUrls, setImageUrls] = useState([]); // Holds uploaded image URLs
    const [contractFile, setContractFile] = useState(null); // Holds File object
    const [contractUrl, setContractUrl] = useState(null); // Holds uploaded contract URL
    const [termsFile, setTermsFile] = useState(null); // Holds File object
    const [termsUrl, setTermsUrl] = useState(null); // Holds uploaded terms URL

    // Loading states for uploads
    const [isUploadingImages, setIsUploadingImages] = useState(false);
    const [isUploadingContract, setIsUploadingContract] = useState(false);
    const [isUploadingTerms, setIsUploadingTerms] = useState(false);

    // Submission state
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState(null);
    const [isSavingDraft, setIsSavingDraft] = useState(false);

    const [months, setMonths] = useState([]);
    const [weekdays, setWeekdays] = useState([]);
    const [pickupTimes, setPickupTimes] = useState([]);
    const [returnTimes, setReturnTimes] = useState([]);
    const [paymentMethods, setPaymentMethods] = useState([]);

    const [allCategories, setAllCategories] = useState([]);
    const [subcategories, setSubcategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedSubcategory, setSelectedSubcategory] = useState('');
    const [isLoadingCategories, setIsLoadingCategories] = useState(true);
    const [categoryError, setCategoryError] = useState(null);

    useEffect(() => {
        const fetchCategories = async () => {
            setIsLoadingCategories(true);
            setCategoryError(null);
            try {
                // Get token from local storage
                const token = localStorage.getItem('token');

                // Prepare headers
                const headers = {};
                if (token) {
                    headers['Authorization'] = `Bearer ${token}`;
                }

                const response = await axios.get(
                    `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/cat/get-categories`,
                    { headers } // Pass headers to the request
                );

                if (response.data && response.data.success) {
                    setAllCategories(response.data.categories || []);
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

        fetchCategories();
    }, []);

    const handleCheckboxChange = () => {
        setIsChecked(!isChecked);
    };

    // --- Firebase Upload Logic ---

    const uploadFileToFirebase = async (file, pathPrefix) => {
        if (!file) return null;

        const fileName = `${pathPrefix}/${Date.now()}_${file.name}`;
        const storageRef = ref(storage, fileName);

        try {
            const snapshot = await uploadBytes(storageRef, file);
            const downloadUrl = await getDownloadURL(snapshot.ref);
            console.log('File uploaded successfully:', downloadUrl); // For debugging
            return downloadUrl;
        } catch (error) {
            console.error("Error uploading file:", error);
            // Handle upload error (e.g., show a toast notification)
            return null;
        }
    };

    // Handle Document Uploads (Contract/Terms)
    const handleDocumentChange = async (e, docType) => {
        if (e.target.files.length > 0) {
            const file = e.target.files[0];
            const setFile = docType === 'contract' ? setContractFile : setTermsFile;
            const setUrl = docType === 'contract' ? setContractUrl : setTermsUrl;
            const setIsLoading = docType === 'contract' ? setIsUploadingContract : setIsUploadingTerms;

            setFile(file); // Show selected file name immediately
            setUrl(null); // Clear previous URL
            setIsLoading(true);
            const uploadedUrl = await uploadFileToFirebase(file, docType === 'contract' ? 'contracts' : 'terms');
            setUrl(uploadedUrl);
            setIsLoading(false);
        }
    };

    const handleCategoryChange = (event) => {
        const categoryName = event.target.value;
        setSelectedCategory(categoryName);
        setSelectedSubcategory('');

        const category = allCategories.find(cat => cat.name === categoryName);
        if (category && category.subcategories) {
            setSubcategories(category.subcategories);
        } else {
            setSubcategories([]);
        }
    };

    const handleSubcategoryChange = (event) => {
        setSelectedSubcategory(event.target.value);
    };

    // --- Handle Image Uploads ---
    const handleImageChange = async (filesOrEvent) => {
        let files = [];
        // Check if it's an event or a FileList/Array
        if (filesOrEvent.target && filesOrEvent.target.files) {
            files = Array.from(filesOrEvent.target.files);
        } else if (Array.isArray(filesOrEvent)) {
            files = filesOrEvent;
        } else {
            console.error("Unsupported argument type for handleImageChange");
            return;
        }

        if (files.length > 0) {
            const currentImageCount = imageFiles.length;

            const newFiles = [...imageFiles, ...files];
            setImageFiles(newFiles); // Update file state immediately for UI feedback

            setIsUploadingImages(true);
            const uploadPromises = files.map(file => uploadFileToFirebase(file, 'images'));
            const uploadedUrls = await Promise.all(uploadPromises);
            const successfulUrls = uploadedUrls.filter(url => url !== null); // Filter out failed uploads

            setImageUrls(prevUrls => [...prevUrls, ...successfulUrls]);
            setIsUploadingImages(false);

            // Reset the file input value if needed to allow selecting the same file again
            filesOrEvent.target.value = null;
        }
    };

    // Remove File (Updated for Images and Docs)
    const removeFile = (index, fileType) => {
        if (fileType === 'image') {
            setImageFiles(prev => prev.filter((_, i) => i !== index));
            setImageUrls(prev => prev.filter((_, i) => i !== index));
             // Note: You might want to delete from Firebase Storage here too
        } else if (fileType === 'contract') {
            setContractFile(null);
            setContractUrl(null);
        } else if (fileType === 'terms') {
            setTermsFile(null);
            setTermsUrl(null);
        }
    };

    // --- Helper to prepare payload ---
    const preparePayload = () => {
        // Find category and subcategory IDs
        const categoryObj = allCategories.find(cat => cat.name === selectedCategory);
        const subcategoryObj = categoryObj?.subcategories.find(sub => sub.name === selectedSubcategory);

        return {
            title,
            description,
            price,
            deposit,
            photos: imageUrls,
            category: categoryObj?._id,
            subcategory: subcategoryObj?._id, // Will be undefined if no subcategory selected/exists
            pickupAddress: pickupAddress, // Assuming AddressInput component provides a string value
            returnAddress: returnAddress, // Assuming AddressInput component provides a string value
            isHighlighted,
            availability: {
                months: months, // Assuming API accepts the selected strings
                daysOfWeek: weekdays, // Assuming API accepts the selected strings
                pickupHours: pickupTimes.join(', '), // Join array into a string, adjust if API needs different format
                returnHours: returnTimes.join(', ') // Join array into a string, adjust if API needs different format
            },
            loanPeriod: "daily", // Hardcoded as per example
            paymentMethods: paymentMethods, // Assuming API accepts the selected strings
            contractTemplate: contractUrl, // URL from Firebase
            loanCondition: termsUrl // URL from Firebase
        };
    };

    // --- Form Submission ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitError(null);

        if (!isChecked) {
            toast.error("Musisz zaakceptować Regulamin i Politykę Prywatności, aby dodać ogłoszenie.");
            return;
        }

        // Basic validation (add more as needed)
        if (!title || !description || !selectedCategory || !pickupAddress || !returnAddress || imageUrls.length < 3) {
             toast.error("Proszę wypełnić wszystkie wymagane pola i dodać co najmniej trzy zdjęcia.");
            return;
        }

        setIsSubmitting(true);
        const payload = preparePayload();

        try {
            const token = localStorage.getItem('token');
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/ad/create-ad`,
                payload,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            if (response.data && response.data.success) {
                toast.success('Ogłoszenie dodane pomyślnie!');
                // Optionally reset form state here
                // Consider redirecting the user
                // router.push('/dashboard/my-ads'); // Example redirect
            } else {
                throw new Error(response.data?.message || 'Nie udało się dodać ogłoszenia.');
            }

        } catch (error) {
            console.error("Submission error:", error);
            let apiErrorMessage = 'Wystąpił błąd podczas dodawania ogłoszenia.'; // Default

            if (error.response?.data) {
                // Check for message, errors, or the specific 'error' key
                const { message, errors, error: errorKeyMessage } = error.response.data;

                if (errors && Array.isArray(errors) && errors.length > 0) {
                    // Format validation errors if they exist
                     // Example: Taking the first error's message, or joining messages
                    apiErrorMessage = errors.map(err => err.msg || err.message).filter(Boolean).join('. ') || message || apiErrorMessage;
                 } else if (message) {
                    // Use the primary message if no 'errors' array
                    apiErrorMessage = message;
                } else if (errorKeyMessage) {
                    // Use the message from the 'error' key if present
                    apiErrorMessage = errorKeyMessage;
                }
            } else if (error.message) {
                 // Fallback to generic error message
                apiErrorMessage = error.message;
            }

            setSubmitError(apiErrorMessage); // Update state for potential display elsewhere
            toast.error(apiErrorMessage); // Show the most specific error message available in the toast
        } finally {
            setIsSubmitting(false);
        }
    };

    // --- Save Draft Logic ---
    const handleSaveDraft = async () => {
        // Basic validation (optional for draft, maybe just check title?)
        // if (!title) {
        //     toast.error("Proszę podać przynajmniej tytuł, aby zapisać wersję roboczą.");
        //     return;
        // }
        setIsSavingDraft(true);
        const payload = preparePayload();

        try {
            const token = localStorage.getItem('token');
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/ad/create-draft-ad`,
                payload,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

             if (response.data && response.data.success) {
                toast.success('Wersja robocza zapisana pomyślnie!');
            } else {
                 // Use the refined error message extraction
                 let apiErrorMessage = response.data?.message || 'Nie udało się zapisać wersji roboczej.';
                 if (response.data?.error) apiErrorMessage = response.data.error;
                 if (response.data?.errors && Array.isArray(response.data.errors) && response.data.errors.length > 0) {
                    apiErrorMessage = response.data.errors.map(err => err.msg || err.message).filter(Boolean).join('. ') || apiErrorMessage;
                 }
                 throw new Error(apiErrorMessage);
            }

        } catch (error) {
            console.error("Save draft error:", error);
            let apiErrorMessage = 'Wystąpił błąd podczas zapisywania wersji roboczej.';
             if (error.response?.data) {
                 const { message, errors, error: errorKeyMessage } = error.response.data;
                 if (errors && Array.isArray(errors) && errors.length > 0) {
                    apiErrorMessage = errors.map(err => err.msg || err.message).filter(Boolean).join('. ') || message || apiErrorMessage;
                 } else if (message) {
                    apiErrorMessage = message;
                 } else if (errorKeyMessage) {
                     apiErrorMessage = errorKeyMessage;
                 }
             } else if (error.message && error.message !== 'Request failed with status code 400') { // Avoid generic axios message if we have api message
                apiErrorMessage = error.message;
            }
            toast.error(apiErrorMessage);
        } finally {
            setIsSavingDraft(false);
        }
    };

    return (
        <div className="max-w-screen-2xl p-6 bg-white rounded-lg">
            <Toaster position="top-right" />
            <h2 className="text-xl font-semibold mb-6">Dodaj ogłoszenie - uzupełnij dane</h2>
            {isLoadingCategories && <p>Ładowanie kategorii...</p>}
            {categoryError && <p className="text-red-500">Błąd ładowania kategorii: {categoryError}</p>}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-4">
                    <InputField
                        label="Tytuł ogłoszenia" 
                        placeholder=""
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                    <span className="text-sm">0/24</span>
                    <CounterInput label="Cena za dzień wypożyczenia" value={price} onChange={setPrice} unit="zł za dzień" />
                    <CounterInput label="Kaucja (zwrotna po oddaniu)" value={deposit} onChange={setDeposit} unit="zł" />
                    <InputField
                        label="Opis przedmiotu"
                        placeholder=""
                        type="textarea"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                    <span className="text-sm">0/300</span>
                    <AddressInput
                        label="Adres odbioru"
                        placeholder=""
                        value={pickupAddress}
                        onChange={(e) => setPickupAddress(e.target.value)}
                        required
                     />
                    <AddressInput
                        label="Adres zwrotu"
                        placeholder=""
                        value={returnAddress}
                        onChange={(e) => setReturnAddress(e.target.value)}
                        required
                    />
                    <CounterInput label="Okres wypożyczenia (min.)" value={rentalPeriod} onChange={setRentalPeriod} unit="dni" />
                    <SelectField
                        label="Kategoria"
                        options={allCategories.map(cat => cat.name)}
                        value={selectedCategory}
                        onChange={handleCategoryChange}
                        placeholder="Wybierz kategorię"
                        disabled={isLoadingCategories}
                    />
                    <SelectField
                        label="Podkategoria"
                        options={subcategories.map(sub => sub.name)}
                        value={selectedSubcategory}
                        onChange={handleSubcategoryChange}
                        placeholder="Najpierw wybierz kategorię"
                        disabled={!selectedCategory || subcategories.length === 0 || isLoadingCategories}
                    />
                    <div className="flex flex-col items-start mt-4">
                        <label className="flex items-center gap-2 text-sm text-gray-700">
                            <input
                                type="checkbox"
                                id="wyroznienie"
                                name="wyroznienie"
                                className="w-4 h-4"
                                checked={isHighlighted}
                                onChange={(e) => setIsHighlighted(e.target.checked)}
                            />
                            Dodaj wyróżnienie ogłoszenia. Pozostaną: 3/5 wyróżnień.
                        </label>
                        <Image src="/wyroznieniacheckbox.svg" alt="Ikona wyróżnienia" width={350} height={350} className="mt-2" />
                    </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                    <FileUpload
                        label="Zdjęcia (max 3)"
                        onFileSelect={handleImageChange}
                        files={imageFiles}
                        urls={imageUrls}
                        onRemove={removeFile}
                        maxFiles={3}
                        disabled={isUploadingImages}
                        isLoading={isUploadingImages}
                    />

                    <label className="block text-gray-700 font-bold mt-12">Dostępność</label>
                    <MultiSelectDropdown label="Miesiąc" options={["Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec"]} selected={months} onChange={setMonths} />
                    <MultiSelectDropdown label="Dni tygodnia" options={["Pon", "Wto", "Śro", "Czw", "Pią", "Sob", "Ndz"]} selected={weekdays} onChange={setWeekdays} />
                    <MultiSelectDropdown label="Godziny odbioru" options={["od 10:00 do 12:00", "od 14:00 do 16:00"]} selected={pickupTimes} onChange={setPickupTimes} />
                    <MultiSelectDropdown label="Godziny zwrotu" options={["od 11:00 do 14:00", "od 16:00 do 18:00"]} selected={returnTimes} onChange={setReturnTimes} />
                    <MultiSelectDropdown label="Metody płatności" options={["Gotówka", "Przelew tradycyjny", "BLIK", "Revolut", "PayPal"]} selected={paymentMethods} onChange={setPaymentMethods} />
                    {/* Wzór umowy */}
                    <div className="flex flex-col md:flex-row md:items-center md:gap-4 md:space-y-2">
                        <label className="text-gray-700 font-bold whitespace-nowrap md:w-1/2">Wzór umowy</label>
                        <div className="flex items-center gap-2">
                            <input
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={(e) => handleDocumentChange(e, 'contract')}
                                className="hidden"
                                id="contract-upload"
                                disabled={isUploadingContract}
                            />
                            <label htmlFor="contract-upload" className="px-3 py-1 bg-gray-700 text-white text-sm rounded cursor-pointer">Dodaj plik</label>
                            {isUploadingContract && <span className="text-sm text-gray-500">Uploading...</span>}
                            {contractUrl && contractFile && <span className="text-sm text-green-600">Uploaded!</span>}
                            {contractFile && !isUploadingContract && (
                                <div className="flex items-center gap-1 group max-w-[200px]">
                                    <span className="text-sm text-gray-700 truncate cursor-default" title={contractFile.name}>
                                        {contractFile.name}
                                    </span>
                                    <button type="button" onClick={() => removeFile(null, 'contract')} className="text-gray-500 hover:text-red-600">
                                        <LuX className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Warunki wypożyczenia */}
                    <div className="flex flex-col md:flex-row md:items-center md:gap-4 md:space-y-2">
                        <label className="text-gray-700 font-bold whitespace-nowrap md:w-1/2">Warunki wypożyczenia</label>
                        <div className="flex items-center gap-2">
                            <input
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={(e) => handleDocumentChange(e, 'terms')}
                                className="hidden"
                                id="terms-upload"
                                disabled={isUploadingTerms}
                            />
                            <label htmlFor="terms-upload" className="px-3 py-1 bg-gray-700 text-white text-sm rounded cursor-pointer">Dodaj plik</label>
                            {isUploadingTerms && <span className="text-sm text-gray-500">Uploading...</span>}
                            {termsUrl && termsFile && <span className="text-sm text-green-600">Uploaded!</span>}
                            {termsFile && !isUploadingTerms && (
                                <div className="flex items-center gap-1 group max-w-[200px]">
                                    <span className="text-sm text-gray-700 truncate cursor-default" title={termsFile.name}>
                                        {termsFile.name}
                                    </span>
                                    <button type="button" onClick={() => removeFile(null, 'terms')} className="text-gray-500 hover:text-red-600">
                                        <LuX className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Leasy Auto Contract Box */}
                    <div className="border border-dashed border-[#CBD5E1] rounded-lg bg-[#F8FAFC] p-4 mt-4 space-y-2">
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
                                    Jeśli nie posiadasz własnej umowy – możemy użyć uniwersalnego wzoru Leasy. Dane zostaną uzupełnione automatycznie po potwierdzeniu wypożyczenia.
                                    <span className="ml-1 relative group">
                                        <span className="underline decoration-dotted cursor-help">Co to znaczy?</span>
                                        <div className="absolute z-10 hidden group-hover:block bg-white text-xs text-gray-700 border border-gray-300 rounded-md p-2 mt-1 shadow-lg w-64">
                                            Wzór umowy od Leasy automatycznie wypełni dane właściciela i wypożyczającego po akceptacji wypożyczenia. Dokument można następnie wydrukować lub wysłać mailem do podpisu.
                                        </div>
                                    </span>
                                </p>
                            </div>
                        </label>
                    </div>
                </div>

                {/* Buttons (Now inside the form grid) */}
                <div className="flex flex-col items-center justify-center md:col-span-2 gap-4 mt-6">
                    {submitError && <p className="text-red-500 text-sm">Błąd: {submitError}</p>}
                    <div className="flex justify-center items-center gap-4">
                        <Button type="button" className="text-gray-600 border">
                            <LuScanEye className="inline mr-1" /> Zobacz
                        </Button>
                        <Button
                            type="button"
                            className={`text-gray-600 border text-xs ${isSavingDraft ? 'opacity-50 cursor-not-allowed' : ''}`}
                            onClick={handleSaveDraft}
                            disabled={isSavingDraft || isSubmitting || isUploadingImages || isUploadingContract || isUploadingTerms}
                        >
                            {isSavingDraft ? 'Zapisywanie...' : 'Zapisz Wersję Roboczą'}
                        </Button>
                        <Button
                            type="submit"
                            className={`px-7 text-white ${isChecked && !isSubmitting ? 'bg-green hover:opacity-80' : 'bg-gray-400 cursor-not-allowed'}`}
                            disabled={!isChecked || isSubmitting || isUploadingImages || isUploadingContract || isUploadingTerms}
                        >
                            {isSubmitting ? 'Dodawanie...' : 'Dodaj ogłoszenie'}
                        </Button>
                    </div>
                    <div>
                        <span className="text-center flex gap-2 md:text-sm text-xs text-gray-400 items-center">
                            <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={handleCheckboxChange}
                                className="w-4 h-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                            />
                            Zapoznałem się i Akceptuję Regulamin i Politykę Prywatności
                        </span>
                    </div>
                </div>
            </form>
        </div>
    );
}
