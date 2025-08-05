"use client";

import React, { useEffect, useState } from "react";
import FooterBanner from "@/components/FooterBanner";
import Heading from "@/components/Heading";

const PrivacyPolicy = () => {
  const [policyHtml, setPolicyHtml] = useState("");

  useEffect(() => {
    fetch("/PolitykaPrywatnosci.html")
      .then((res) => res.text())
      .then((data) => setPolicyHtml(data))
      .catch((err) => {
        console.error("Błąd podczas wczytywania polityki prywatności:", err);
      });
  }, []);

  return (
    <div className="pt-[70px]">
      <div className="text-center px-4">
        <Heading title="Polityka Prywatnosci" />
        <div className="max-w-[1100px] mx-auto">
          <p className="text-[17px] text-chineseBlack mt-5">
            Twoja prywatność i bezpieczeństwo Twoich danych są dla nas niezwykle
            ważne. W Polityce Prywatności szczegółowo opisujemy, jakie
            informacje zbieramy, w jaki sposób je przetwarzamy oraz jakie środki
            stosujemy, aby zapewnić ich pełną ochronę. Chcemy, abyś czuł się
            pewnie, korzystając z LEASY – dlatego działamy w pełnej zgodności z
            obowiązującymi przepisami i zapewniamy pełną transparentność w
            zakresie przetwarzania Twoich danych.
          </p>
        </div>
      </div>

      {/* IZOLACJA HTML'a */}
      <div className="px-6 sm:px-12 py-4 max-w-5xl mx-auto">
        <div className="bg-white rounded-xl p-5 shadow-md text-sm sm:text-base leading-relaxed space-y-4">
  <div
    className="html-content overflow-y-auto max-h-[70vh] pr-4"
    dangerouslySetInnerHTML={{ __html: policyHtml }}
  />
</div>
      </div>

      <div className="lg:mx-7 mx-4 mt-[89px]">
        <FooterBanner />
      </div>
    </div>
  );
};

export default PrivacyPolicy;
