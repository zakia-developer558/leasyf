import { useState } from "react";
import FormInput from "@/components/FormInput";
import FacebookIcon from "@/components/icons/FacebookIcon";
// import GoogleIcon from '@/assets/google.png';
import Button from "@/components/Button";
import Image from "next/image";
import GoogleIcon from "./icons/GoogleIcon";
import FacebookIcon1 from "./icons/FacebookIcon1";
import FacebookIconSimple from "./icons/FacebookIconSimple";
import FormAgreementCheckbox from "./FormAgreementCheckbox";
import Link from "next/link";
const RegisterFormRental = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPass: "",
    termsAndCondition: false,
  });

  const onFieldChange = (fieldName, newValue) => {
    setFormData((prevData) => ({ ...prevData, [fieldName]: newValue }));
  };

  const onFormSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <form onSubmit={onFormSubmit} className="overflow-x-hidden mt-5">
      <h1 className="text-[20px] font-[300] text-[#020202]">
        Nie masz jeszcze konta? Zarejestruj się, żeby dokończyć Wypożyczenie
      </h1>
      <div className="space-y-[6px] flex flex-col gap-3">
        <div className="space-y-[6px]">
          <FormInput
            id="firstName"
            type="text"
            value={formData.firstName}
            placeholder="Imię i Nazwisko"
            onChange={(e) => onFieldChange("firstName", e.target.value)}
            className="border-2 border-[#ddd] h-[37px] rounded-[8px]"
          />
        </div>

        <div className="space-y-[6px]">
          <FormInput
            id="lastName"
            type="text"
            value={formData.lastName}
            placeholder="Adres e-mail"
            onChange={(e) => onFieldChange("lastName", e.target.value)}
            className="border-2 border-[#ddd] h-[37px] rounded-[8px]"
          />
        </div>
        <div className="space-y-[6px]">
          <FormInput
            id="email"
            type="email"
            value={formData.email}
            placeholder="Adres e-mail"
            onChange={(e) => onFieldChange("email", e.target.value)}
            className="border-2 border-[#ddd] h-[37px] rounded-[8px]"
          />
        </div>
        <div className="space-y-[6px]">
          <FormInput
            id="password"
            type="password"
            value={formData.password}
            placeholder="Hasło"
            onChange={(e) => onFieldChange("password", e.target.value)}
            className="border-2 border-[#ddd] h-[37px] rounded-[8px]"
          />
        </div>
        <div className="space-y-[6px]">
          <FormInput
            id="confirmPass"
            type="password"
            value={formData.confirmPass}
            placeholder="Powtórz hasło"
            onChange={(e) => onFieldChange("confirmPass", e.target.value)}
            className="border-2 border-[#ddd] h-[37px] rounded-[8px]"
          />
        </div>
        <div className="flex flex-col md:flex-row  md:justify-start items-start md:items-center gap-1 md:gap-2">
          <FormAgreementCheckbox
            checked={formData.termsAndCondition}
            name="termsAndCondition"
            className="w-auto [&>label]:font-[400] [&>input]:border-[#15A46D]"
            label="Zapoznałem się i akceptuję"
            onChange={(e) =>
              onFieldChange("termsAndCondition", e.target.checked)
            }
          />

          <Link
            href="/privacy-policy"
            className="text-sm text-chineseBlack hover:opacity-60"
          >
            <span className="font-bold">Regulamin</span> <span className="text-[14px] font-[400]">oraz</span>{" "}
            <span className="font-bold">Politykę Prywatności</span>
          </Link>
        </div>
        <Button className="w-[281px] h-[36px] mt-7 mx-auto bg-castletonGreen">
          Zarejestruj się
        </Button>
      </div>
    </form>
  );
};

export default RegisterFormRental;
