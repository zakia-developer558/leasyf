"use client";

import Button from "@/components/Button";

import FormLabel from "@/components/FormLabel";
import FormTitle from "@/components/FormTitle";
import InputField from "@/components/InputField";

import Image from "next/image";

const SettingsPage = () => {
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-3 max-w-3xl">
        <div>
          <FormLabel htmlFor="Imie" className="text-lg font-medium mb-2">
            Imie
          </FormLabel>
          <InputField placeholder="Jan" />

          <FormLabel htmlFor="Email" className="text-lg font-medium mb-2">
            Email
          </FormLabel>
          <InputField placeholder="jan.nowak@gmail.com" />

          <div className="w-full bg-gray-100 p-2 rounded-xl mt-3">
            <p className="text-sm">
              Weryfikacja przebiegła pomyślnie. Tożsamość została zweryfikowana
              przez <span className="text-black font-bold">Veriff.</span>
            </p>
          </div>
        </div>

        <div>
          <FormLabel htmlFor="Nazwisko" className="text-lg font-medium mb-2">
            Nazwisko
          </FormLabel>
          <InputField placeholder="Nowak" />

          <FormLabel
            htmlFor="Numer telefonu"
            className="text-lg font-medium mb-2"
          >
            Numer telefonu
          </FormLabel>
          <InputField placeholder="+48 601 897 981" />

          <div className="w-full flex mt-3">
            <Image
              src="/Veriff-logo.svg"
              alt="Veriff"
              width={170}
              height={170}
              className="rounded-lg"
            />
          </div>
        </div>
      </div>

      <div className="mt-6">
        <FormTitle className="text-lg">Twój Adres</FormTitle>
        <hr className="my-3 max-w-3xl" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-3 max-w-3xl">
          <div>
            <FormLabel htmlFor="Kraj" className="text-lg font-medium mb-2">
              Kraj
            </FormLabel>
            <InputField placeholder="Polska" />

            <FormLabel htmlFor="Ulica" className="text-lg font-medium mb-2">
              Ulica
            </FormLabel>
            <InputField placeholder="Kaszubska 4" />
          </div>
          <div>
            <FormLabel htmlFor="Miasto" className="text-lg font-medium mb-2">
              Miasto
            </FormLabel>
            <InputField placeholder="Poznan" />

            <FormLabel
              htmlFor="Kod Pocztowy"
              className="text-lg font-medium mb-2"
            >
              Kod Pocztowy
            </FormLabel>
            <InputField placeholder="60-156" />
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mt-10 gap-3 max-w-3xl">
          <Button variant="bordered" className="border border-black">
            Anuluj zmiany
          </Button>
          <Button variant="default">Zapisz</Button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
