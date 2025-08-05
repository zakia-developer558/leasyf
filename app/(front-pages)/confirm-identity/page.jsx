"use client";

import Button from "@/components/Button";
import Card from "@/components/Card";
import FormTitle from "@/components/FormTitle";
import Image from "next/image";
import React from "react";
import AccordionWithHeading from "@/components/AccordionsWithHeading";

const faqVerification = {
  accordionItems: [
    {
      title: "Czy muszę się weryfikować, by korzystać z Leasy?",
      content:
        "Nie — weryfikacja jest dobrowolna. Ale widzimy, że użytkownicy verified częściej finalizują wynajmy.",
    },
    {
      title: "Co jeśli tylko wypożyczam?",
      content:
        "Znak „Verified” pomaga także Tobie — inni użytkownicy czują się bezpieczniej, wypożyczając droższy sprzęt zweryfikowanej osobie.",
    },
    {
      title: "Czy moje dane są bezpieczne?",
      content:
        "Tak — proces odbywa się przez Veriff. Twoje dane są szyfrowane i niewidoczne dla innych użytkowników.",
    },
  ],
};

const ConfirmIdentity = () => {
  return (
    <div className="px-4 max-w-7xl mx-auto mt-11">
      <Card className="w-full pt-6 pb-9 px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* LEWA SEKCJA */}
          <div>
            <FormTitle className="text-center">WERYFIKACJA DANYCH</FormTitle>

            <div className="flex justify-between items-center py-5">
              <p className="text-[17px] text-darkSlateGray">Bezpieczeństwo danych dzięki</p>
              <a href="https://www.veriff.com/product" target="_blank" rel="noopener noreferrer">
                <Image src="/Veriff_logo.svg" alt="Veriff" width={140} height={140} className="rounded-lg" />
              </a>
            </div>

            <div className="w-full bg-gray-100 p-3 rounded-xl text-sm">
              Weryfikacja danych będzie przeprowadzona za pomocą usługi
              <span className="text-black font-bold"> Veriff</span>, aby potwierdzić Twoją tożsamość przed otwarciem konta.
            </div>

            <div className="w-full bg-green-50 p-3 rounded-xl mt-5 flex items-center gap-3">
              <Image src="/znaczek _verified.svg" alt="Verified" width={28} height={28} />
              <p className="text-sm text-green-900">
                Po weryfikacji otrzymasz oficjalny znaczek <strong>Verified</strong>, który będzie widoczny w Twoim profilu.
              </p>
            </div>

            <div className="mt-5">
              <h3 className="text-lg font-semibold text-darkSlateGray mb-2">Jak działa weryfikacja?</h3>
              <p className="text-sm text-darkSlateGray mb-2">Bezpiecznie. Prywatnie. W kilka sekund.</p>
              <p className="text-sm text-darkSlateGray mb-4">Zobacz krótki poradnik:</p>
              <div className="aspect-video w-full rounded-lg overflow-hidden">
                <iframe
                  src="https://www.youtube.com/embed/aC6mqRQX-To?si=L-cKO8mquHQlUAUq"
                  title="Poradnik Weryfikacji Veriff"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>

            <Button variant="secondary" className="w-full mt-6">
              Rozpocznij weryfikację danych
            </Button>
          </div>

          {/* PRAWA SEKCJA */}
          <div>
            <h2 className="text-2xl font-bold mb-4 text-darkSlateGray">Dlaczego weryfikacja jest kluczowa?</h2>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Na Leasy możesz:</h3>
              <ul className="list-disc list-inside text-darkSlateGray space-y-1">
                <li>wypożyczać rzeczy, których nie musisz kupować,</li>
                <li>zarabiać na tym, co już masz, oferując wynajem innym.</li>
              </ul>
              <p className="text-darkSlateGray">
                W obu przypadkach — zaufanie ma znaczenie. Dlatego zweryfikuj konto i zdobądź znaczek
                <Image src="/znaczek _verified.svg" alt="Verified" width={18} height={18} className="inline align-text-bottom mx-1" />
                Verified – pokaż innym, że można Ci zaufać.
              </p>

              <div className="bg-gray-100 rounded-xl p-4 flex flex-col items-center text-center mt-6">
                <Image src="/mockup-verified.png" alt="Profil verified" width={300} height={300} />
                <p className="mt-3 text-sm font-medium">Konto oficjalnie zweryfikowane</p>
              </div>

              <div className="mt-6">
                <h4 className="font-bold">Co daje weryfikacja?</h4>
                <ul className="space-y-2 mt-2">
                  <li className="flex items-center gap-2">
                    <Image src="/shield.svg" alt="Bezpieczeństwo" width={22} height={22} />
                    Większe bezpieczeństwo transakcji
                  </li>
                  <li className="flex items-center gap-2">
                    <Image src="/trust.svg" alt="Wiarygodność" width={22} height={22} />
                    Wiarygodność w oczach innych użytkowników
                  </li>
                  <li className="flex items-center gap-2">
                    <Image src="/chance.svg" alt="Szansa" width={22} height={22} />
                    Większa szansa, że ktoś Ci zaufa i skorzysta z Twojej oferty
                  </li>
                  <li className="flex items-center gap-2">
                    <Image src="/rent.svg" alt="Zaufanie" width={22} height={22} />
                    Większe zaufanie przy wypożyczaniu od innych
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-6">
          <div className="text-center mb-0">
            <h2 className="text-3xl font-bold text-darkSlateGray mb-4">Często zadawane pytania</h2>
            <p className="text-sm text-gray-600 mb-4">
  Nie znalazłeś odpowiedzi?{" "}
  <a
    href="https://www.leasy.com.pl/contact-us"
    className="text-primary hover:underline font-medium"
  >
    Skontaktuj się z nami
  </a>.
</p>

          </div>
          <div className="mt-2">
            <AccordionWithHeading item={faqVerification} />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ConfirmIdentity;
