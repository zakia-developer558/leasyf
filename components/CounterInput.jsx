// components/CounterInput.jsx
export default function CounterInput({ label, value, onChange, unit }) {
    const increaseValue = () => onChange(value + 1);
    const decreaseValue = () => onChange(Math.max(0, value - 1));

    return (
        <div>
            <label className="block text-gray-700 font-bold mb-1">{label}</label>
            <div className="flex items-center border rounded-xl overflow-hidden w-full bg-white shadow-sm p-2 bg-gradient-to-l from-[#F5F5F5] to-[#FFFFFF]">
                <input
                    type="number"
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    className="px-3 w-20 font-semibold text-gray-900 text-center outline-none  appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <span className=" text-xs md:text-sm whitespace-nowrap font-extrabold mr-24">{unit}</span>
                <div className="ml-auto flex gap-1 mr-4">
                    <button
                        type="button"
                        onClick={decreaseValue}
                        className="px-2 text-gray-500 rounded-md bg-gray-100 border-2"
                        aria-label="Decrease value"
                    >
                        −
                    </button>
                    <button
                        type="button"
                        onClick={increaseValue}
                        className="px-2 text-gray-500 rounded-md bg-gray-100 border-2"
                        aria-label="Increase value"
                    >
                        +
                    </button>
                </div>
            </div>
        </div>
    );
}
