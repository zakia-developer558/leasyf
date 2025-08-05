"use client";

import React, { useState, useEffect } from "react";
import SectionTitle from "../pages/SectionTitle";
import Link from "next/link";
import Button from "../Button";
import ToggleBox from "../dashboard/ToggleBox";
import { usePathname } from "next/navigation";

const CookieSection = () => {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (pathname === "/regulamin-test") {
      setVisible(true);
    }
  }, [pathname]);

  const handleAccept = () => setVisible(false);
  const handleReject = () => setVisible(false);
  const handleLearnMore = () => {
    window.open("https://www.leasy.com.pl/privacy-policy", "_blank");
  };

  if (!visible) return null;

  return (
  <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 px-2 py-2 overflow-y-auto">
    <div className="w-full max-w-md sm:max-w-3xl rounded-lg border border-green-400 shadow-2xl bg-white/90 backdrop-blur-md bg-gradient-to-br from-green-100 via-white to-green-200 px-4 sm:px-6 py-4 sm:py-6 max-h-[95vh] overflow-y-auto">
      <SectionTitle className="text-base sm:text-xl mb-3">
        Dbamy o Twoją prywatność – zarządzaj zgodą
      </SectionTitle>

      <p className="text-xs sm:text-sm mb-3">
        Na stronie <span className="font-bold">Leasy</span> korzystamy z plików cookies i pokrewnych technologii, by:
      </p>
      <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1 mb-3">
        <li>zapewniać prawidłowe działanie serwisu (cookies niezbędne),</li>
        <li>analizować sposób korzystania z platformy (analityczne),</li>
        <li>personalizować treści i oferty (funkcjonalne),</li>
        <li>wyświetlać reklamy dopasowane do zainteresowań (marketingowe).</li>
      </ul>

      <p className="text-xs sm:text-sm mb-3">
        Twoje dane mogą być przekazywane do naszych zaufanych partnerów reklamowych (np. Google, Meta), także do państw spoza Europejskiego Obszaru Gospodarczego, co może wiązać się z ryzykiem ograniczonej ochrony prawnej.
      </p>

      <p className="text-xs sm:text-sm mb-3">
        Klikając <strong>„Akceptuję wszystkie”</strong>, wyrażasz zgodę na wykorzystanie plików cookies.
      </p>

      <p className="text-xs sm:text-sm mb-4">
        Zgodę możesz zmienić w każdej chwili – szczegóły w{" "}
        <Link
          href="https://www.leasy.com.pl/privacy-policy"
          target="_blank"
          className="underline text-blue-600 hover:text-blue-800"
        >
          Polityce cookies
        </Link>{" "}
        i{" "}
        <Link
          href="https://www.leasy.com.pl/privacy-policy"
          target="_blank"
          className="underline text-blue-600 hover:text-blue-800"
        >
          Polityce prywatności
        </Link>.
      </p>

      {/* Toggle Switches */}
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-4 mb-5">
        <ToggleBox
          subtitle="Niezbędne"
          className="border-none flex-row-reverse w-full sm:w-auto gap-2 text-xs"
          checked
          disabled
        />
        <ToggleBox
          subtitle="Analityczne"
          className="border-none flex-row-reverse w-full sm:w-auto gap-2 text-xs"
        />
        <ToggleBox
          subtitle="Funkcjonalne"
          className="border-none flex-row-reverse w-full sm:w-auto gap-2 text-xs"
        />
        <ToggleBox
          subtitle="Marketingowe"
          className="border-none flex-row-reverse w-full sm:w-auto gap-2 text-xs"
        />
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-5">
        <Button onClick={handleAccept} className="w-full sm:w-auto min-w-[160px] h-10 text-sm">
          Akceptuję wszystkie
        </Button>
        <Button
          onClick={handleReject}
          className="bg-red-400 hover:bg-red-600 w-full sm:w-auto min-w-[160px] h-10 text-sm"
        >
          Odrzuć wszystkie
        </Button>
        <Button
          onClick={handleLearnMore}
          className="bg-gray-400 hover:bg-gray-600 w-full sm:w-auto min-w-[160px] h-10 text-sm"
        >
          Dowiedz się więcej
        </Button>
      </div>
    </div>
  </div>
);
};

export default CookieSection;
