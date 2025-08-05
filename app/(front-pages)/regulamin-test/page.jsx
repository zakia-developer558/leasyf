"use client";

import React, { useEffect, useState } from "react";
import AccordionWithHeading from "@/components/AccordionsWithHeading";
import deleteDataContent from "../../content/legalDeleteData";
import bannedItemsContent from "../../content/bannedItemsContent";
import withdrawalFormContent from "../../content/withdrawalFormContent";
import subscriptionContent from "../../content/subscriptionContent";
import legalContent from "../../content/legalContent";
import IdentityVerificationVeriff from "../../content/IdentityVerificationVeriff";
import PaymentTpay from "../../content/PaymentTpay";
import AutomaticLeasyContract from "../../content/AutomaticLeasyContract";
import CookieSection from "@/components/general-sections/CookieSection";

export default function RegulaminTestPage() {
  const [regulationsHtml, setRegulationsHtml] = useState("");

  useEffect(() => {
fetch("/RegulaminserwisuLeasy.html")
      .then((res) => res.text())
      .then((html) => setRegulationsHtml(html));
  }, []);

  const accordionItems = [
    {
      title: "Załącznik nr 2 - Wzór oświadczenia o odstąpieniu",
      content: withdrawalFormContent,
    },
    {
      title: "Załącznik nr 3 - Przedmioty zakazane",
      content: bannedItemsContent,
    },
    {
      title: "Załącznik nr 4 - Subskrypcje",
      content: subscriptionContent,
    },
    {
      title: "Załącznik nr 5 - Obsługa płatności (Tpay)",
      content: PaymentTpay,
    },
    {
      title: "Załącznik nr 6 - Weryfikacja tożsamości Użytkownika (Veriff)",
      content: IdentityVerificationVeriff,
    },
    {
      title: "Wzór umowy najmu sprzętu",
      content: AutomaticLeasyContract,
    },
    {
      title: "Instrukcja usunięcia danych użytkownika z aplikacji Leasy",
      content: deleteDataContent,
    },
    {
      title: "Prawa konsumenta na Leasy",
      content: legalContent,
    },
  ];

  return (
    <div>
      <CookieSection />

      {/* Nagłówek główny */}
      <div className="text-center my-8 px-4">
        <h1 className="text-2xl sm:text-3xl font-bold">
          Regulamin serwisu Leasy oraz dokumenty prawne
        </h1>
      </div>

      {/* Scrollowalny box z Regulaminem */}
      <div className="px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="bg-white rounded-xl p-6 shadow-md overflow-y-auto max-h-[70vh] border border-gray-200">
          <div
            className="text-sm sm:text-base leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: regulationsHtml }}
          />
        </div>
      </div>

      {/* Sekcja załączników */}
      <div className="px-4 max-w-5xl mx-auto my-12">
        <AccordionWithHeading item={{ accordionItems }} />
      </div>
    </div>
  );
}
