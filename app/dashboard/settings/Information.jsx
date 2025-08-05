import React, { useState } from "react";

import Button from "@/components/Button";
import FormLabel from "@/components/FormLabel";
import FormTitle from "@/components/FormTitle";
import InputField from "@/components/InputField";
import Image from "next/image";

const Information = () => {
  const [accountType, setAccountType] = useState("private");
  const [sameBilling, setSameBilling] = useState(false);

  return (
    <div>
      {/* Typ konta */}
      <div className="mb-6 max-w-3xl">
        <FormLabel className="text-lg font-medium mb-2">Typ konta</FormLabel>

        <div className="flex gap-4 items-center flex-wrap">
          <Button
            type="button"
            variant={accountType === "private" ? "default" : "bordered"}
            onClick={() => setAccountType("private")}
          >
            Osoba prywatna
          </Button>
          <Button
            type="button"
            variant={accountType === "company" ? "default" : "bordered"}
            onClick={() => setAccountType("company")}
          >
            Firma
          </Button>

          {/* Verified "button" – tylko do podglądu, bez akcji */}
          <div className="h-[50px] px-4 flex items-center gap-2 border border-green-500 rounded-lg bg-green-50 text-green-700 text-sm font-medium">
            <Image src="/znaczek _verified.svg" alt="Verified" width={18} height={18} />
            Konto oficjalnie zweryfikowane
          </div>
        </div>

        <div className="w-full bg-yellow-100 p-4 rounded-xl mt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Image
              src="/Veriff_logo.svg"
              alt="Veriff"
              width={60}
              height={60}
              className="mt-1"
            />
            <p className="text-sm text-darkSlateGray">
              <strong>Twoje konto nie zostało zweryfikowane.</strong> Zweryfikuj konto, żeby otrzymać znacznik <strong>Verified</strong>, który będzie widoczny i zwiększy poczucie bezpieczeństwa dla osób, które chcą od Ciebie wynająć produkt.
            </p>
          </div>
          <a href="https://www.leasy.com.pl/confirm-identity" target="_blank" rel="noopener noreferrer">
            <Button className="whitespace-nowrap">Zweryfikuj swoje konto</Button>
          </a>
        </div>
      </div>

      {/* Info o znaczniku Verified */}
      <div className="w-full bg-green-50 p-3 rounded-xl mt-5 flex items-center gap-3">
        <Image src="/znaczek _verified.svg" alt="Verified" width={28} height={28} />
        <p className="text-sm text-green-900">
          Po weryfikacji otrzymasz oficjalny znaczek <strong>Verified</strong>, który będzie widoczny w Twoim profilu.
        </p>
      </div>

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

<div className="w-full flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-gray-100 p-3 rounded-xl mt-3">
  <p className="text-sm">
    Weryfikacja przebiegła pomyślnie. Tożsamość została zweryfikowana przez{" "}
    <span className="text-black font-bold">Veriff.</span>
  </p>
  <Image
    src="/Veriff_logo.svg"
    alt="Veriff"
    width={170}
    height={170}
    className="rounded-lg self-start md:self-center"
  />
</div>
</div>



        <div>
          <FormLabel htmlFor="Nazwisko" className="text-lg font-medium mb-2">
            Nazwisko
          </FormLabel>
          <InputField placeholder="Nowak" />

          <FormLabel htmlFor="Numer telefonu" className="text-lg font-medium mb-2">
            Numer telefonu
          </FormLabel>
          <InputField placeholder="+48 601 897 981" />
        </div>
      </div>

      {accountType === "company" && (
        <div className="mt-10 max-w-3xl">
          <div className="flex justify-between items-center">
            <FormTitle className="text-lg">Dane firmy</FormTitle>
            <span className="text-sm text-gray-500">
              Dane pobrane z GUS podczas rejestracji na podstawie NIP
            </span>
          </div>
          <hr className="my-3" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-3">
            <div>
              <FormLabel htmlFor="Nazwa organizacji" className="text-lg font-medium mb-2">
                Nazwa organizacji
              </FormLabel>
              <InputField placeholder="Firma XYZ Sp. z o.o." />

              <FormLabel htmlFor="NIP" className="text-lg font-medium mb-2">
                NIP
              </FormLabel>
              <InputField placeholder="1234567890" />
            </div>

            <div>
              <FormLabel htmlFor="Adres firmy" className="text-lg font-medium mb-2">
                Adres firmy
              </FormLabel>
              <InputField placeholder="ul. Przykładowa 12, 00-000 Warszawa" />
            </div>
          </div>
        </div>
      )}

      {accountType === "private" && (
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

              <FormLabel htmlFor="Kod Pocztowy" className="text-lg font-medium mb-2">
                Kod Pocztowy
              </FormLabel>
              <InputField placeholder="60-156" />
            </div>
          </div>
        </div>
      )}

      <div className="flex md:flex-row justify-between items-center mt-10 gap-3 max-w-3xl">
        <Button variant="bordered" className="border border-black">
          Anuluj zmiany
        </Button>
        <Button variant="default">Zapisz</Button>
      </div>
    </div>
  );
};

export default Information;
