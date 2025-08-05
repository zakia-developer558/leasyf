// components/AddressInput.jsx
import { MdLocationOn } from "react-icons/md";

export default function AddressInput({ label, placeholder, ...props }) {
    return (
        <div>
            <label className="block text-gray-700 font-bold">{label}</label>
            <div className="relative">
                <MdLocationOn className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-300 text-xl" />
                <input
                    type="text"
                    className="w-full border p-2 pl-10 rounded-xl"
                    placeholder={placeholder}
                    {...props}
                />
            </div>
        </div>
    );
}