"use client";

import Button from "@/components/Button";
import Heading from "@/components/Heading";
import Accordions from "@/components/Accordions";
import AppleStoreIcon from "@/components/icons/AppleStoreIcon";
import GooglePlayIcon from "@/components/icons/GooglePlayIcon";
import Image from "next/image";
import React, { useState } from "react";
import MobileCarousel from "@/components/MobileCarousel";
import HomeIcon from "@/components/icons/HomeIcon";
import LocationIconGreen from "@/components/icons/LocationIconGreen";
import DollarIcon from "@/components/icons/DollarIcon";
import GlobeIcon from "@/components/icons/GlobeIcon";

const AboutUs = () => {
  const [isClicked, setIsClicked] = useState(false);
  const [isHighlighted, setIsHighlighted] = useState(false);
  const accordionItems = [
    {
      title: "Czym jest LEASY i na czym polega jego innowacyjność?",
      content: `LEASY to nowoczesna platforma wynajmu, która rewolucjonizuje sposób, w jaki ludzie korzystają z przedmiotów. Dzięki pełnej automatyzacji procesu wynajmu użytkownicy mogą bezproblemowo dodawać swoje oferty, rezerwować potrzebne rzeczy i zarabiać bez zbędnych negocjacji czy niekończącej się komunikacji. Nasza platforma łączy elastyczność tradycyjnych tablic ogłoszeniowych z wygodą i bezpieczeństwem użytkowników.`,
    },
    {
      title: "Dla kogo przeznaczona jest platforma LEASY?",
      content:
        "LEASY jest dla każdego, kto chce mądrze korzystać z rzeczy, zamiast je gromadzić. Jeśli masz przedmioty, których używasz sporadycznie – możesz je wynająć i na nich zarabiać. Jeśli natomiast potrzebujesz sprzętu tylko na chwilę – znajdziesz go u innych użytkowników, oszczędzając pieniądze i miejsce w swoim domu. Platforma jest idealna zarówno dla prywatnych użytkowników, jak i firm zajmujących się wynajmem sprzętu na większą skalę.",
    },
    {
      title:
        "Jakie są główne zalety korzystania z LEASY w porównaniu do tradycyjnych tablic ogłoszeniowych?",
      content:
        "LEASY różni się od klasycznych serwisów ogłoszeniowych tym, że jest w pełni zoptymalizowane pod wynajem, a nie sprzedaż. Na tradycyjnych marketplace’ach wynajmujący często muszą przebijać się przez dziesiątki wiadomości, negocjować ceny i samodzielnie ustalać warunki. W LEASY ten proces jest zautomatyzowany – użytkownicy mogą rezerwować przedmioty jednym kliknięciem, a kalendarz rezerwacji i płatności online eliminują konieczność ręcznego zarządzania wynajmem.",
    },
    {
      title: "Czy LEASY wspiera ideę zrównoważonego rozwoju?",
      content:
        "Tak, jednym z głównych celów LEASY jest ograniczenie nadmiernej konsumpcji i zachęcanie do mądrzejszego korzystania z zasobów. Poprzez wynajem przedmiotów zamiast ich kupowania, użytkownicy zmniejszają ilość odpadów i przyczyniają się do bardziej ekologicznego stylu życia. Wspieramy ideę gospodarki współdzielenia, w której każdy ma dostęp do potrzebnych rzeczy bez konieczności ich posiadania na własność.",
    },
    {
      title: "Jak mogę dołączyć do społeczności LEASY?",
      content:
        "Dołączenie do LEASY jest bardzo proste! Wystarczy zarejestrować się na naszej platformie i dodać pierwsze ogłoszenie lub znaleźć sprzęt do wynajęcia. Możesz także śledzić nasze media społecznościowe, aby być na bieżąco z nowościami, promocjami i historiami naszych użytkowników.",
    },
  ];
  return (
    <div className="py-11 px-4 lg:px-16">
      {/* First Section */}
      <div className="flex flex-col lg:flex-row justify-between gap-10">
        {/* Left Content */}
        <div className="lg:w-1/2">
          <Heading title="Leasy - Nowoczesna platforma wynajmu" />
          <p className="text-[17px] text-chineseBlack mt-5 flex flex-col gap-4">
            LEASY to rewolucyjna platforma, która zmienia sposób, w jaki
            korzystamy z przedmiotów. Dzięki zaawansowanej technologii łączymy
            osoby, które chcą wynajmować swoje rzeczy, z tymi, które ich
            potrzebują – eliminując konieczność kosztownego zakupu i zapewniając
            wygodny, szybki oraz bezpieczny proces wynajmu.
            <span>
              LEASY dostępne jest zarówno jako aplikacja mobilna, jak i
              platforma internetowa, co sprawia, że wynajem staje się dostępny
              zawsze i wszędzie.
            </span>
          </p>
          {/* Store Icons */}
          <div className="flex flex-wrap gap-4 py-4">
            <GooglePlayIcon className="w-36 h-14" />
            <AppleStoreIcon className="w-36 h-14" />
          </div>
          <Heading title="Jak powstało Leasy?" />
          <p className="text-[17px] text-chineseBlack mt-5">
            Pomysł na LEASY narodził się z codziennego problemu, który dotyczy
            nas wszystkich – posiadamy w domach mnóstwo rzeczy, które miały
            ułatwić życie, a w rzeczywistości tylko zbierają kurz. Zauważyliśmy,
            że sprzedaż tych przedmiotów często jest nieopłacalna, a obecne
            platformy nie oferują wygodnego systemu wynajmu. Postanowiliśmy to
            zmienić. LEASY powstało jako odpowiedź na potrzeby użytkowników,
            którzy chcą zarabiać na swoim sprzęcie bez zbędnych formalności i
            strat finansowych.
          </p>
          <div className="mt-3 flex flex-col gap-4">
            <Heading
              title="Nowa era wynajmu, mniej konsumpcji"
              className="mt-5"
            />
            <h2>Naszym celem jest stworzenie globalnej platformy, która:</h2>
          </div>
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-3 ">
            {[
              {
                icon: <HomeIcon className="w-[24px] h-[24px]" />,
                color: "#FFABAB",
                title: "Ułatwia wynajem",
                description:
                  "Eliminując zbędne negocjacje i chaos komunikacyjny.",
              },
              {
                icon: <LocationIconGreen className="w-[24px] h-[24px]" />,
                color: "#CAFFD2",
                title: "Zapewnia bezpieczeństwo",
                description:
                  "Dzięki opcjonalnej weryfikacji użytkowników oraz możliwości wyboru preferowanej metody płatności.",
              },
              {
                icon: <DollarIcon className="w-[24px] h-[24px]" />,
                color: "#70F1EA",
                title: "Pozwala zarabiać pasywnie",
                description:
                  "Użytkownicy mogą wynajmować swoje przedmioty i czerpać z nich realne korzyści.",
              },
              {
                icon: <GlobeIcon className="w-[24px] h-[24px]" />,
                color: "#FFEE90",
                title: "Wspiera zrównoważony rozwój",
                description:
                  "Poprzez ograniczenie nadmiernej konsumpcji i redukcję marnowania zasobów.",
              },
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-start">
                <div className="flex gap-3 items-center">
                  <div
                    className="w-[39px] h-[39px] rounded-[4px] flex justify-center items-center"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.icon}
                  </div>
                  <h4 className="text-[15px] text-chineseBlack  text-ellipsis">
                    {item.title}
                  </h4>
                </div>
                <p className="text-[13px] text-chineseBlack">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

{/* Right Image */}
<div className="w-full lg:w-1/2 flex justify-center">
  <div className="hidden lg:block w-full max-w-md">
    <MobileCarousel />
  </div>
</div>
</div>




      {/* Second Section */}
      <div className="flex flex-col lg:flex-row items-center justify-between mt-16 gap-10">
        {/* Text Content */}
        <div className="lg:w-1/2">
          <div className="flex items-center">
            <div className="bg-lightGreen w-fit px-2 py-1">
              <p className="text-green font-bold">Nasza wizja</p>
            </div>
            <div className="h-0.5 w-20 bg-green rounded-lg mx-4"></div>
          </div>
          <Heading title="Przyszłość Gospodarki Współdzielenia" />
          <p className="text-gray-600 pt-6 leading-relaxed text-[17px]">
            Dążymy do tego, aby LEASY stało się globalnym standardem wynajmu.
            Chcemy zmienić podejście do posiadania przedmiotów, oferując
            alternatywę dla kupowania rzeczy na własność. Wierzymy, że
            przyszłość należy do gospodarki współdzielenia, w której każdy może
            mieć dostęp do potrzebnych przedmiotów bez konieczności ich
            posiadania.
          </p>

          <ul className="list-decimal pl-6 md:pl-8 leading-relaxed text-gray-600 text-[17px]">
            <li>
              <strong>Automatyzacja i wygoda</strong> – koniec z setkami
              wiadomości i negocjacjami, proces wynajmu odbywa się w prosty i
              wygodny sposób.
            </li>
            <li>
              <strong>Bezpieczeństwo użytkowników</strong> – opcjonalna i zalecana
              weryfikacja tożsamości eliminuje ryzyko oszustw.
            </li>
            <li>
              <strong>Elastyczne subskrypcje zamiast prowizji</strong> – stała
              miesięczna opłata zamiast wysokich prowizji, co zwiększa zyski
              wynajmujących.
            </li>
            <li>
              <strong>Brak ukrytych kosztów</strong> – pełna transparentność
              opłat i przejrzysty system rozliczeń.
            </li>
            <li>
              <strong>Ekologiczne podejście</strong> – ograniczamy konsumpcję
              poprzez współdzielenie zasobów. ograniczamy konsumpcję poprzez
              współdzielenie zasobów.
            </li>
          </ul>

          <Button
            variant="bordered"
            children="Załóż konto"
            className={`px-10 py-3 mt-6 hover:bg-green hover:text-white hover:border-white ${
              isClicked
                ? "bg-green text-white border-white"
                : "text-black font-normal border border-lightSilver hover:border-black"
            }`}
            onClick={() => setIsClicked(!isClicked)}
          />
        </div>

        <div className="relative w-full lg:w-[40%] h-[24rem] rounded-tl-3xl rounded-br-3xl overflow-hidden bg-white flex justify-center items-center">
          <Image
            src="/about1.jpg"
            alt="aboutus1"
            fill
            className="object-cover rounded-tl-3xl rounded-br-3xl hover:scale-105 transition-all duration-300"
          />
        </div>
      </div>

      {/* Third Section */}
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between mt-14 gap-10">
        {/* Highlight Box */}
        <div className="relative w-full lg:w-[40%] h-[24rem] rounded-tl-3xl rounded-br-3xl overflow-hidden bg-white flex justify-center items-center">
          <Image
            src="/aboutus2.jpg"
            alt="aboutus2"
            fill
            className="object-cover rounded-tl-3xl rounded-br-3xl hover:scale-105 transition-all duration-300"
          />
        </div>

        {/* Text Content */}
        <div className="lg:w-1/2">
          <div className="flex items-center">
            <div className="bg-lightGreen w-fit px-2 py-1">
              <p className="text-green font-bold">Nasze usługi</p>
            </div>
            <div className="h-0.5 w-20 bg-green rounded-lg mx-4"></div>
          </div>
          <Heading title="Jak pomaga Leasy?" />
          <h1 className="text-gray-600 pt-6 leading-relaxed text-[24px] font-bold">
            Dla wynajmującego (Właściciela sprzętu)
          </h1>

          <ul className="list-disc pl-6 md:pl-8 leading-relaxed text-gray-600 text-[17px]">
            <li>
              <strong> Zarabiaj na swoich przedmiotach</strong> – Twój sprzęt,
              który leży nieużywany, może generować pasywny dochód.
            </li>
            <li>
              <strong>Pełna kontrola</strong> – samemu ustalasz cenę,
              dostępność i warunki wynajmu.
            </li>
            <li>
  <strong>Bezpieczeństwo transakcji</strong> – dzięki <strong>opcjonalnej</strong> weryfikacji
  użytkowników i preferowanym metodom płatności.
</li>
            <li>
              <strong>Automatyzacja</strong> – brak konieczności prowadzenia
              niekończących się negocjacji i odpowiadania na wiadomości.
            </li>
          </ul>
          <h1 className="text-gray-600 pt-6 leading-relaxed text-[24px] font-bold">
            Dla osoby wynajmującej (Najemcy)
          </h1>

          <ul className="list-disc pl-6 md:pl-8 leading-relaxed text-gray-600">
            <li>
              <strong> Dostęp do potrzebnych rzeczy</strong> – nie musisz
              kupować drogich przedmiotów, które wykorzystasz tylko kilka razy.
            </li>
            <li>
              <strong>Oszczędność pieniędzy</strong> – wynajem jest znacznie
              tańszy niż zakup.
            </li>
            <li>
              <strong>Bezpieczeństwo</strong> – możliwość opcjonalnej weryfikacji
              dla wszystkich użytkowników.
            </li>
            <li>
              <strong>Wygoda</strong> – możesz wynająć sprzęt na elastycznych
              warunkach, dostosowanych do Twoich potrzeb.
            </li>
          </ul>

          {/* Services Grid */}
          {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {[
              { img: "/financialSquare.png", title: "Financial Planning" },
              { img: "/investmentSquare.png", title: "Investment Advisory" },
              { img: "/estateSquare.png", title: "Estate Planning" },
              { img: "/wealthSquare.png", title: "Wealth Management" },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={40}
                  height={40}
                  className="rounded-lg"
                />
                <h4 className="text-[20px] text-chineseBlack">{item.title}</h4>
              </div>
            ))}
          </div> */}

          <Button
            variant="bordered"
            children="Załóż konto"
            className={`px-10 py-3 mt-6 hover:bg-green hover:text-white hover:border-white ${
              isClicked
                ? "bg-green text-white border-white"
                : "text-black font-normal border border-lightSilver hover:border-black"
            }`}
            onClick={() => setIsClicked(!isClicked)}
          />
        </div>
      </div>
      {/* fourth section */}
      <div className="flex flex-col lg:flex-row items-center justify-between mt-14 gap-10">
        {/* Text Content */}
        <div className="lg:w-1/2">
          <div className="flex items-center">
            <div className="bg-lightGreen w-fit px-2 py-1">
              <p className="text-green font-bold">Aplikacja</p>
            </div>
            <div className="h-0.5 w-20 bg-green rounded-lg mx-4"></div>
          </div>
          <Heading title="Jak działa Leasy?" />
          <p className="text-gray-600 pt-6 leading-relaxed text-[17px]">
            LEASY to prosta i intuicyjna platforma, która działa w kilku
            prostych krokach:
          </p>
          <h1 className="text-gray-600 pt-6 leading-relaxed text-[24px] font-bold">
            Dla właściciela przedmiotu (Wynajmującego)
          </h1>

          <ul className="list-decimal pl-6 md:pl-8 leading-relaxed text-gray-600 text-[17px]">
            <li>
              <strong>Dodaj swój przedmiot</strong> – określ cenę, dostępność i
              ewentualną kaucję.
            </li>
            <li>
              <strong>Zarządzaj rezerwacjami</strong> – dzięki automatycznemu
              systemowi kalendarza.
            </li>
            <li>
              <strong>Odbierz płatność i przekaż sprzęt</strong> – użytkownik
              może odebrać go osobiście lub przez dostawę.
            </li>
            <li>
              <strong>Zarób na swoim sprzęcie</strong> – generując stały dochód
              pasywny.
            </li>
          </ul>

          <h1 className="text-gray-600 pt-6 leading-relaxed text-[24px] font-bold">
            Dla osoby wynajmującej (Najemcy)
          </h1>

          <ul className="list-decimal pl-6 md:pl-8 leading-relaxed text-gray-600">
            <li>
              <strong>Znajdź potrzebny przedmiot</strong> – wyszukaj sprzęt,
              który Cię interesuje.
            </li>
            <li>
              <strong>Zarezerwuj online</strong> – bez konieczności pisania i
              negocjacji.
            </li>
            <li>
              <strong>Odbierz przedmiot</strong> – osobiście lub z dostawą.
            </li>
            <li>
              <strong>Zwróć po zakończeniu wynajmu</strong> – bez zbędnych
              formalności.
            </li>
          </ul>

          <Button
            variant="bordered"
            children="Załóż konto"
            className={`px-10 py-3 mt-6 hover:bg-green hover:text-white hover:border-white ${
              isClicked
                ? "bg-green text-white border-white"
                : "text-black font-normal border border-lightSilver hover:border-black"
            }`}
            onClick={() => setIsClicked(!isClicked)}
          />
        </div>

        {/* Highlight Box */}
        <div className="relative w-full lg:w-[40%] h-[24rem] rounded-tl-3xl rounded-br-3xl overflow-hidden bg-white flex justify-center items-center">
          <Image
            src="/aplikacja.jpg"
            alt="aplikacja"
            fill
            className="object-cover rounded-tl-3xl rounded-br-3xl hover:scale-105 transition-all duration-300"
          />
        </div>
      </div>
      {/* fifth section */}
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between mt-14 gap-10">
        {/* Highlight Box */}
        <div className="relative w-full lg:w-[40%] h-[24rem] rounded-tl-3xl rounded-br-3xl overflow-hidden bg-white flex justify-center items-center">
          <Image
            src="/bezpieczenstwo.jpg"
            alt="bezpieczeństwo"
            fill
            className="object-cover rounded-tl-3xl rounded-br-3xl hover:scale-105 transition-all duration-300"
          />
        </div>

        {/* Text Content */}
        <div className="lg:w-1/2">
          <div className="flex items-center">
            <div className="bg-lightGreen w-fit px-2 py-1">
              <p className="text-green font-bold">Bezpieczeństwo</p>
            </div>
            <div className="h-0.5 w-20 bg-green rounded-lg mx-4"></div>
          </div>
          <Heading title="Dlaczego warto zaufać LEASY?" />

          <ul className="list-disc pl-6 md:pl-8 leading-relaxed text-gray-600 text-[17px] pt-6">
           <li>
  <strong>Opcjonalna weryfikacja użytkowników</strong> – <strong>opcjonalny</strong> proces weryfikacji, który minimalizuje ryzyko oszustw.
</li>
            <li>
              <strong>Wspólnota użytkowników</strong> – system ocen i opinii
              pomaga budować zaufanie na platformie.
            </li>
            <li>
              <strong>Transparentność kosztów</strong> – brak ukrytych opłat i
              przejrzysty system subskrypcji.
            </li>
            <li>
              <strong>Brak prowizji od wynajmu</strong> – cały zarobek trafia do
              wynajmującego, bez dodatkowych opłat dla platformy.
            </li>
            <li>
              <strong>Bezpieczeństwo</strong> – wszystkie informacje
              użytkowników są chronione zgodnie z najwyższymi standardami.
            </li>
          </ul>

          <Button
            variant="bordered"
            children="Załóż konto"
            className={`px-10 py-3 mt-6 hover:bg-green hover:text-white hover:border-white  ${
              isClicked
                ? "bg-green text-white border-white"
                : "text-black font-normal border border-lightSilver hover:border-black"
            }`}
            onClick={() => setIsClicked(!isClicked)}
          />
        </div>
      </div>
      <div className="text-center px-4 mt-14">
        <h4 className="text-[30px]">Często zadawane pytania</h4>
        <p className="text-[17px] text-chineseBlack mt-5">
          Nie znalazłeś odpowiedzi? Skontaktuj się z nami.
        </p>
      </div>

      <div className="sm:ml-[56px] sm:mr-[96px] mx-6">
        <Accordions items={accordionItems} />
      </div>
    </div>
  );
};

export default AboutUs;
