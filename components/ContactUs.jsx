'use client';

import { useState, useEffect } from 'react';
import Heading from "./Heading";
import Link from 'next/link';


const Contactus = ({tematRemoved = false, productpage = false, productdetails = ''}) => {
    const initialFormState = {
        imie: '',
        nazwisko: '',
        email: '',
        temat: '',
        sprawa: '',
        wiadomosc: '',
        regulaminAccepted: false
    };

    const [formData, setFormData] = useState(initialFormState);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            // Your API call or form submission logic here
            // await submitForm(formData);
            
            // Set submitted state
            setIsSubmitted(true);
            
            // Reset form
            setFormData(initialFormState);
            
            // Reset button text after 12 seconds
            setTimeout(() => {
                setIsSubmitted(false);
            }, 12000);
            
        } catch (error) {
            console.error('Error submitting form:', error);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        // Prevent checkbox changes if form is in submitted state
        if (isSubmitted && type === 'checkbox') return;
        
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const inputClasses = "w-full p-2 border rounded transition-colors outline-none  focus:outline-emerald-300 active:border-green-600 focus:ring-1 focus:ring-green-600 active:ring-green-600";
    const inputClasses2 = "w-full p-2 border rounded transition-colors outline-none  focus:outline-emerald-300 active:border-green-600 focus:ring-1 focus:ring-green-600 active:ring-green-600 resize-none h-[214px]";

    // Clean up timeout if component unmounts
    useEffect(() => {
        let timeoutId;
        if (isSubmitted) {
            timeoutId = setTimeout(() => {
                setIsSubmitted(false);
            }, 12000);
        }
        return () => {
            if (timeoutId) {
                clearTimeout(timeoutId);
            }
        };
    }, [isSubmitted]);

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto pt-11 pb-6 sm:px-[65px] px-[25px] shadow-[0px_30px_60px_0px_#0013570F] rounded-[10px] ">
            <h1 className="text-3xl font-bold mb-3">WYŚLIJ WIADOMOŚĆ</h1>
            <p className="mb-6 text-[#3B505A]">Napisz do nas.</p>

            <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-4 space-y-4 lg:space-y-0 mb-4">
                <div>
                    <label htmlFor="imie" className="block mb-2 font-bold text-sm">Imie</label>
                    <input
                        type="text"
                        id="imie"
                        name="imie"
                        value={formData.imie}
                        onChange={handleChange}
                        className={inputClasses}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="nazwisko" className="block mb-2 font-bold text-sm">Nazwisko</label>
                    <input
                        type="text"
                        id="nazwisko"
                        name="nazwisko"
                        value={formData.nazwisko}
                        onChange={handleChange}
                        className={inputClasses}
                        required
                    />
                </div>
            </div>

            <div className="mb-4">
                <label htmlFor="email" className="block mb-2 font-bold text-sm">Email</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClasses}
                    required
                />
            </div>

            <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-4 space-y-4 lg:space-y-0 mb-4">
              {!tematRemoved &&  <div>
                    <label htmlFor="temat" className="block mb-2 font-bold text-sm">Temat</label>
                    <select
                        id="temat"
                        name="temat"
                        value={formData.temat}
                        onChange={handleChange}
                        className={inputClasses}
                        required
                    >
                        <option value="">Wybierz temat</option>
                        <option value="Wybierz temat 1">Wybierz temat 1</option>
                        <option value="Wybierz temat 2">Wybierz temat 2</option>
                        
                    </select>
                </div>}
                
                <div>
                    <label htmlFor="sprawa" className="block mb-2 font-bold text-sm">W jakiej sprawie piszesz?</label>
                    {productpage ? (
                        <div>
                            <p className={inputClasses}>{productdetails}</p>
                        </div>
                    ) : (
                        <select
                            id="sprawa"
                            name="sprawa"
                        value={formData.sprawa}
                        onChange={handleChange}
                        className={inputClasses}
                        required
                    >
                        <option value="">Wybierz sprawę</option>
                        <option value="Wybierz sprawę 1">Wybierz sprawę 1</option>
                        <option value="Wybierz sprawę 2">Wybierz sprawę 2</option>
                    </select>
                    )}
                </div>
            </div>

            <div className="mb-4">
                <label htmlFor="wiadomosc" className="block mb-2 font-bold text-sm">Wiadomość</label>
                <textarea
                    id="wiadomosc"
                    name="wiadomosc"
                    value={formData.wiadomosc}
                    onChange={handleChange}
                    className={inputClasses2}
                    rows={4}
                    required
                />
            </div>

            <div className="mb-6">
                <label className={`flex items-center gap-2 ${isSubmitted ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}>
                    <input
                        type="checkbox"
                        name="regulaminAccepted"
                        checked={formData.regulaminAccepted}
                        onChange={handleChange}
                        disabled={isSubmitted}
                        className={`border rounded border-gray-300 mr-1 w-4 h-4 ${
                            isSubmitted 
                                ? 'cursor-not-allowed bg-gray-200' 
                                : 'text-green-600 focus:ring-green-600 cursor-pointer'
                        }`}
                        required
                    />
                    <span className="text-sm">
                        Wysyłając ten formularz, zgadzasz się na nasz{' '}
                        <Link href="/regulamin" className={`${
                            isSubmitted ? 'text-gray-500 pointer-events-none' : 'text-green-600 hover:underline'
                        }`}>Regulamin</Link>
                        {' '}i{' '}
                        <Link href="/polityka-prywatnosci" className={`${
                            isSubmitted ? 'text-gray-500 pointer-events-none' : 'text-green-600 hover:underline'
                        }`}>Politykę Prywatności</Link>
                    </span>
                </label>
            </div>

            <button
                type="submit"
                disabled={!formData.regulaminAccepted || isSubmitted}
                className={`w-full py-3 rounded transition-all duration-300 ${
                    !formData.regulaminAccepted 
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : isSubmitted
                            ? 'bg-green-700 text-white cursor-default'
                            : 'bg-green hover:bg-green text-white cursor-pointer'
                }`}
            >
                {isSubmitted ? 'Wiadomość została wysłana' : 'Wyślij wiadomość'}
            </button>
        </form>
    );
};

 
export default Contactus;
