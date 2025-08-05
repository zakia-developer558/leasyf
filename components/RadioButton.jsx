const RadioButton = ({ checked, onChange }) => (
  <div
    className={`w-[20px] h-[20px] border rounded-[10px] flex items-center justify-center cursor-pointer ${
      checked ? "border-[#15A46D] bg-[#15A46D]" : "border-[#15A46D]"
    }`}
    onClick={onChange}
  >
    {checked && <div className="w-[10px] h-[10px] bg-white rounded-full" />}
  </div>
);
export default RadioButton;