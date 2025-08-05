import { useState } from "react";
import FormInput from "@/components/FormInput";
import FacebookIcon from "@/components/icons/FacebookIcon";
// import GoogleIcon from '@/assets/google.png';
import Button from "@/components/Button";
import Image from "next/image";
import GoogleIcon from "./icons/GoogleIcon";
import FacebookIcon1 from "./icons/FacebookIcon1";
import FacebookIconSimple from "./icons/FacebookIconSimple";
const LoginRegisterFormRental = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberData: false,
  });

  const onFieldChange = (fieldName, newValue) => {
    setFormData((prevData) => ({ ...prevData, [fieldName]: newValue }));
  };

  const onFormSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <form onSubmit={onFormSubmit} className="overflow-x-hidden">
      <h1 className="text-[20px] font-[300] text-[#020202]">Zaloguj Się</h1>
      <div className="space-y-[6px] flex flex-col gap-3">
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
        <Button className="w-[281px] h-[37px] mt-7 mx-auto">Zaloguj</Button>
        <div className="flex items-center justify-center gap-4 my-4 w-[291px] sm:w-[361px] mx-auto overflow-hidden">
          <div className="h-[3px] w-[10px] flex-1 bg-gradient-to-l from-[#00A651] to-transparent"></div>
          <span className="text-[#555252] text-[12px] font-[500]">
            lub zaloguj się
          </span>
          <div className="h-[3px] w-[10px] flex-1 bg-gradient-to-r from-[#00A651] to-transparent"></div>
        </div>
        <div className="flex items-center justify-center gap-4">

        <div className="h-[52px] w-[52px] rounded-full bg-[#ECE9EC] border-[0.4px] border-[#F89AEE] flex items-center justify-center">
          <GoogleIcon />
        </div>
        <div className="h-[52px] w-[52px] rounded-full bg-[#ECE9EC] border-[0.4px] border-[#F89AEE] flex items-center justify-center">
          <FacebookIcon width={30} height={30} />
        </div>
        </div>
      </div>
    </form>
  );
};

export default LoginRegisterFormRental;
