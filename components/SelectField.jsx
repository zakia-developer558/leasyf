export default function SelectField({ label, options, ...props }) {
    return (
        <div className="flex flex-col md:flex-row md:items-center md:gap-4 md:space-y-2">
            {/* Label with Equal Width on Medium Screens */}
            <label className="text-gray-700 font-bold  whitespace-nowrap md:w-1/2">
                {label}
            </label>

            {/* Select Field with Equal Width on Medium Screens */}
            <select
                className="w-full md:w-1/2 border p-2 rounded-lg text-gray-400 bg-white text-sm"
                {...props}
            >
                {options.map((option, index) => (
                    <option key={index}>{option}</option>
                ))}
            </select>
        </div>
    );
}