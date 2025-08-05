// components/InputField.jsx
import { MdLocationOn } from "react-icons/md";

export default function InputField({
  label,
  type = "text",
  placeholder,
  icon,
  className = "",
  ...props
}) {
  return (
    <div>
      <label className="block text-gray-700 font-bold">{label}</label>
      <div className="relative">
        {icon === "location" && (
          <MdLocationOn className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-300 text-xl" />
        )}
        {type === "textarea" ? (
          <textarea
            className={`w-full border p-2 h-[100px] ${
              icon ? "pl-10" : ""
            } rounded-xl resize-none ${className}`}
            placeholder={placeholder}
            {...props}
          />
        ) : (
          <input
            type={type}
            className={`w-full border p-2 ${
              icon ? "pl-10" : ""
            } rounded-xl ${className}`}
            placeholder={placeholder}
            {...props}
          />
        )}
      </div>
    </div>
  );
}
