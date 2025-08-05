import React from 'react'

const EditBillingDetailsModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null

    return (
        <div
            className='fixed inset-0 flex items-center justify-center bg-opacity-30 z-50'
            onClick={onClose}>
            <div
                className='bg-white p-10 rounded-xl shadow-lg w-[648px] h-[300px] relative top-10 border-2'
                onClick={(e) => e.stopPropagation()}>
                {/* Form Fields */}
                <form action=''>
                    <h2 className='text-lg font-semibold mb-4'>
                        Edytuj Dane rozliczeniowe
                    </h2>
                    <div className='space-y-3'>
                        <div>
                            <label className='block text-sm font-medium'>
                                Adres
                            </label>
                            <input
                                type='text'
                                placeholder=''
                                className='w-full px-3 py-2 border rounded-lg'
                            />
                        </div>

                        <div className='grid grid-cols-2 gap-3'>
                            <div>
                                <label className='block text-sm font-medium'>
                                    Nazwa firmy
                                </label>
                                <input
                                    type='text'
                                    placeholder=''
                                    className='w-full px-3 py-2 border rounded-lg'
                                />
                            </div>
                            <div>
                                <label className='block text-sm font-medium'>
                                    NIP
                                </label>
                                <input
                                    type='password'
                                    placeholder=''
                                    className='w-full px-3 py-2 border rounded-lg'
                                />
                            </div>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className='flex gap-2 justify-center mt-5'>
                        <button
                            onClick={onClose}
                            className='px-6 py-3 w-[192px] h-[45px] border rounded-lg text-gray-700'>
                            Anuluj Zmianę
                        </button>
                        <button className='px-4 py-2 bg-green w-[129px] h-[45px] text-white rounded-lg'>
                            Zmień
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default EditBillingDetailsModal
