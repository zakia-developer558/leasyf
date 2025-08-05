// components/FileUpload.jsx
import { useRef, useState } from 'react';
import { IoCloudUploadOutline } from "react-icons/io5";
import { LuX } from "react-icons/lu"; // Import remove icon
import Link from "next/link";

export default function FileUpload({ 
    label,
    onFileSelect,
    files = [], // Default to empty array
    urls = [], // Default to empty array (useful for previews later)
    onRemove,
    maxFiles = 3,
    disabled = false,
    isLoading = false
}) {
    const inputRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleSelectClick = (e) => {
        e.preventDefault(); // Prevent link navigation if it's a link
        if (!disabled && !isLoading) {
            inputRef.current?.click();
        }
    };

    const handleInputChange = (e) => {
        if (e.target.files) {
            onFileSelect(e); // Pass the event back to the parent
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        if (!disabled && !isLoading) {
            setIsDragging(true);
        }
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (!disabled && !isLoading && e.dataTransfer.files) {
            onFileSelect(Array.from(e.dataTransfer.files)); // Pass File array back
        }
    };

    const canUploadMore = files.length < maxFiles;
    const isDisabled = disabled || isLoading || !canUploadMore;

    return (
        <>
            <label className="block text-gray-700 font-bold">{label || 'Dodaj zdjęcia przedmiotu'}</label>
            {/* Hidden file input */}
            <input
                type="file"
                multiple
                accept="image/*"
                ref={inputRef}
                onChange={handleInputChange}
                className="hidden"
                disabled={isDisabled}
            />

            {/* Drop zone */}
            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 p-4 text-center rounded-xl flex flex-col justify-between 
                            ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300'} 
                            ${isDisabled ? 'bg-gray-100 opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
                onClick={handleSelectClick} // Allow clicking the whole area
            >
                <div className="flex flex-col justify-center items-center gap-3 py-4 min-h-[150px]">
                    <IoCloudUploadOutline className="text-4xl text-gray-400" />
                    <p className="text-lg text-gray-600">Przeciągnij zdjęcia tutaj</p>
                    <p className="text-sm text-gray-500">
                        lub <span className="text-blue-600 font-semibold hover:underline">wybierz z komputera</span>
                    </p>
                    <p className="text-xs text-gray-400 mt-1">Maksymalnie {maxFiles} pliki. Pozostało: {maxFiles - files.length}</p>
                    {isLoading && <p className="text-sm text-blue-600 mt-2">Przesyłanie...</p>}
                </div>

                {/* Selected files list */}
                {files.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-gray-200 space-y-2 text-left">
                        <h4 className="text-sm font-medium text-gray-600">Wybrane pliki:</h4>
                        <ul className="text-sm text-gray-700 space-y-1">
                            {files.map((file, index) => (
                                <li key={index} className="flex justify-between items-center p-1 bg-gray-50 rounded">
                                    <span className="truncate max-w-[80%]" title={file.name}>{file.name}</span>
                                    {!isLoading && (
                                        <button
                                            type="button"
                                            onClick={(e) => { 
                                                e.stopPropagation(); // Prevent dropzone click handler
                                                onRemove(index, 'image');
                                            }}
                                            className="text-red-500 hover:text-red-700 p-0.5"
                                            aria-label="Usuń plik"
                                        >
                                            <LuX className="w-4 h-4" />
                                        </button>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
        </div>
        </>
    );
}