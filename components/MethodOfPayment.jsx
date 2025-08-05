'use client';

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import FormAgreementCheckbox from "./FormAgreementCheckbox";
import RadioButton from "./RadioButton";
import Button from "./Button";

const InputField = ({ label, className, ...props }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState("");

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(value !== "");
  const handleChange = (e) => {
    setValue(e.target.value);
    if (e.target.value !== "") setIsFocused(true);
  };

  const baseInputClass =
    "px-4 pt-2 pb-2 border border-gray-300 rounded-[16px] text-base outline-none bg-white flex items-center text-[14px]";

  return (
    <div className="relative w-full">
      <label className="absolute left-4 transition-all duration-200 px-1 bg-white text-[10px] -top-2 text-gray-500">
        {label}
      </label>
      <input
        {...props}
        value={value}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={handleChange}
        className={`${baseInputClass} ${
          className || "w-full sm:w-[358px] h-[40px]"
        }`}
      />
    </div>
  );
};

const MethodOfPayment = ({ autoPayMethod }) => {
  const router = useRouter();
  const [selectedMethod, setSelectedMethod] = useState("gotowka");
  const [formData, setFormData] = useState({
    termsAndCondition: false,
  });

  const onFieldChange = (fieldName, newValue) => {
    setFormData((prev) => ({ ...prev, [fieldName]: newValue }));
  };

  const METHODS = [
    {
      key: "gotowka",
      label: "Gotówka",
      icon: (
        <img
          src="/gotowka.svg"
          alt="Gotówka"
          width={30}
          height={18}
          className="object-contain"
        />
      ),
    },
    {
      key: "przelew",
      label: "Przelew tradycyjny",
      icon: (
        <img
          src="/przelewtradycyjny.svg"
          alt="Przelew tradycyjny"
          width={30}
          height={18}
          className="object-contain"
        />
      ),
    },
    {
      key: "blik",
      label: "BLIK",
      icon: (
        <img
          src="/blik.svg"
          alt="BLIK"
          width={40}
          height={18}
          className="object-contain"
        />
      ),
    },
    {
      key: "revolut",
      label: "Revolut",
      icon: (
        <img
          src="/revolut.svg"
          alt="Revolut"
          width={50}
          height={18}
          className="object-contain"
        />
      ),
    },
    {
      key: "paypal",
      label: "PayPal",
      icon: (
        <img
          src="/paypal.svg"
          alt="PayPal"
          width={60}
          height={18}
          className="object-contain"
        />
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6 max-w-[358px] mt-5">
      {!autoPayMethod && (
        <>
          <div className="flex flex-col gap-3">
            {METHODS.map((method) => (
              <div
                key={method.key}
                className="flex items-center justify-between min-h-[40px] gap-3"
              >
                <label
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() => setSelectedMethod(method.key)}
                >
                  <RadioButton
                    checked={selectedMethod === method.key}
                    onChange={() => setSelectedMethod(method.key)}
                  />
                  <span className="text-[15px] font-medium">{method.label}</span>
                </label>
                {method.icon && (
                  <div className="w-[60px] h-[24px] flex items-center justify-end">
                    {method.icon}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Opisy dla metod */}
          {selectedMethod === "gotowka" && (
            <p className="p-2.5 text-xs text-charlestonGreen bg-antiFlashWhite rounded-xl">
              Zapłać gotówką przy odbiorze przedmiotu.
            </p>
          )}
          {selectedMethod === "przelew" && (
            <p className="p-2.5 text-xs text-charlestonGreen bg-antiFlashWhite rounded-xl">
              Po potwierdzeniu otrzymasz dane do przelewu od właściciela.
            </p>
          )}
          {selectedMethod === "blik" && (
            <p className="p-2.5 text-xs text-charlestonGreen bg-antiFlashWhite rounded-xl">
              Wpisz kod BLIK w aplikacji właściciela przy odbiorze.
            </p>
          )}
          {selectedMethod === "revolut" && (
            <p className="p-2.5 text-xs text-charlestonGreen bg-antiFlashWhite rounded-xl">
              Otrzymasz link do płatności Revolut od właściciela.
            </p>
          )}
          {selectedMethod === "paypal" && (
            <p className="p-2.5 text-xs text-charlestonGreen bg-antiFlashWhite rounded-xl">
              Zostaniesz przekierowany do PayPal, aby bezpiecznie sfinalizować zamówienie.
            </p>
          )}

          <FormAgreementCheckbox
            checked={formData.termsAndCondition}
            name="termsAndCondition"
            className="w-auto [&>label]:font-[400] [&>input]:border-[#15A46D]"
            label="Zapoznałem się i Akceptuję - uzupełnić klauzule"
            onChange={(e) =>
              onFieldChange("termsAndCondition", e.target.checked)
            }
          />

          <Button
            className="mx-auto w-full text-[15px] py-[7px] rounded-[5px]"
            onClick={() => router.push("/confirm-rental")}
          >
            Potwierdź i Zapłać
          </Button>
        </>
      )}

      {/* Auto-pay version */}
      {autoPayMethod && (
        <>
          <p className="p-2.5 text-xs text-charlestonGreen bg-antiFlashWhite rounded-xl w-full">
            Szczegóły dotyczące płatności ustala się bezpośrednio z właścicielem.
            Prosimy o kontakt w celu ustalenia szczegółów.
          </p>
          <InputField
            label="Właściciel przedmiotu"
            type="text"
            placeholder="Jan Kowalski"
            maxLength="19"
          />
          <InputField
            label="Numer telefonu"
            type="text"
            placeholder="601-980-879"
          />
          <Button className="mx-auto w-full text-[15px] py-[7px] rounded-[5px]">
            Potwierdź Wypożyczenie
          </Button>
        </>
      )}
    </div>
  );
};

export default MethodOfPayment;
