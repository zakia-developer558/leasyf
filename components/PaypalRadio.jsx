import React from "react";
import Image from "next/image";
import paypal from "../assets/paypal.png";

const RadioButton = ({ checked, onChange }) => (
  <div
    className={`w-[20px] h-[20px] border rounded-[10px] flex items-center justify-center cursor-pointer ${
      checked ? "border-[#15A46D] bg-[#15A46D]" : "border-[#15A46D]"
    }`}
    onClick={onChange}
  >
    {checked && (
      <div className="w-[10px] h-[10px] bg-white rounded-full flex items-center justify-center" />
    )}
  </div>
);

const PaypalRadio = ({ isSelected, onSelect }) => {
  return (
    <div className="flex flex-col gap-3 ">
      <div className="flex items-center gap-3 justify-between w-[360px] max-w-full">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onSelect(!isSelected)}
        >
          <RadioButton
            checked={isSelected}
            onChange={() => onSelect(!isSelected)}
          />
          <span className="text-[16px] font-medium">PayPal</span>
        </div>
        <div className="flex items-center">
          <Image
            src={paypal}
            alt="PayPal"
            width={100}
            height={100}
            className="w-[70px] h-[18px]"
          />
        </div>
      </div>
    </div>
  );
};

export default PaypalRadio;
