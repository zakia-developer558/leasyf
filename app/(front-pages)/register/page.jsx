"use client";
import React, { useState } from "react";

import Button from "@/components/Button";
import FacebookIcon from "@/components/icons/FacebookIcon";
import GoogleIcon from "@/assets/google.png";
import Image from "next/image";
import FormTitle from "@/components/FormTitle";
import Card from "@/components/Card";
import RegistrationFormPrivate from "@/components/RegistrationFormPrivate";
import RegistrationFormCompany from "@/components/RegistrationFormCompany";

const Register = () => {
  const [success, setSuccess] = useState(false);
  const [userType, setUserType] = useState("private"); // "private" or "company"

  return (
    <div className="px-4">
      <Card className="max-w-[630px] mx-auto mt-11 pt-6 pb-9 px-24 max-620:px-4 max-620:pt-3 max-620:pb-5 max-620:mt-5">
        <FormTitle>Zarejestruj się</FormTitle>

        <div className="flex gap-4 mt-4">
          <Button
            variant={userType === "private" ? "default" : "bordered"}
            onClick={() => setUserType("private")}
            className="flex-1"
          >
            Osoba prywatna
          </Button>
          <Button
            variant={userType === "company" ? "default" : "bordered"}
            onClick={() => setUserType("company")}
            className="flex-1"
          >
            Firma
          </Button>
        </div>

        <p className="mt-3 text-darkSlateGray">
          Witaj! Wprowadź dane, aby założyć konto.
        </p>

        {success && (
          <div className="bg-lime-100 border border-lime-300 text-lime-800 px-5 py-4 rounded-lg mt-6 text-sm leading-snug shadow-sm">
            Dziękujemy za rejestrację. Sprawdź skrzynkę e-mail, aby potwierdzić konto przez link aktywacyjny.
            Po aktywacji konta zostaniesz przeniesiony do weryfikacji tożsamości.
          </div>
        )}

        {userType === "private" ? (
          <>
            <RegistrationFormPrivate setSuccess={setSuccess} />

            <div
              className="relative mt-8 flex justify-center items-center 
              before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-full before:h-[1px] before:bg-brightGray"
            >
              <span className="relative z-10 px-5 block bg-white">Lub</span>
            </div>

            <div className="mt-8 space-y-3">
              <Button variant="bordered" className="w-full">
                <FacebookIcon /> Zarejestruj się z Facebook
              </Button>
              <Button variant="bordered" className="w-full">
                <Image src={GoogleIcon} width={27} height={27} alt="Google" />
                Zarejestruj się z Google
              </Button>
            </div>
          </>
        ) : (
          <RegistrationFormCompany setSuccess={setSuccess} />
        )}
      </Card>
    </div>
  );
};

export default Register;
