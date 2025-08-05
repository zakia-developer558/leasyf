// components/Button.jsx
import { LuScanEye } from "react-icons/lu";

export default function FormButton({ children, onClick, type = "button", className = "" }) {
    return (
        <button
            type={type}
            className={`px-3 py-2 text-sm sm:px-4 sm:py-2 sm:text-base rounded-md flex items-center justify-center gap-2 whitespace-nowrap min-w-[100px] ${className}`}
            onClick={onClick}
        >
            {children}
        </button>
    );
}