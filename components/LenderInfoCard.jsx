import { cn } from "@/lib/utils";
import Image from "next/image";
import Card from "@/components/Card";
import Button from "@/components/Button";
import StarsRating from "@/components/StarsRating";

import AvatarImage from "@/assets/avatars/avatar-1.png";
import ShareIcon from "@/components/icons/ShareIcon";
import { useState } from "react";

import { User as UserIcon, ChevronDown } from "lucide-react"; // nowe ikony

const LenderInfoCard = ({
  lenderData,
  className,
  showShareButton,
  showReviewButton = true,
  look1 = false,
  look2 = false
}) => {
  const [showConsumerRights, setShowConsumerRights] = useState(false);

  return (
    <Card
  className={cn(
    "w-[520px] max-w-full pb-9 pt-14 text-chineseBlack max-700:pb-4 max-700:pt-5 max-700:px-4 max-620:w-full",
    className
  )}
>
  <h2 className="text-[24px] font-[700] capitalize">
    Informacje o Wypożyczającym
  </h2>

  {/* Tekst: Konto oficjalnie zweryfikowane */}
  <p className="text-sm text-green-700 font-medium mt-2">
    Konto oficjalnie zweryfikowane
  </p>

  <div className="mt-5 flex items-center gap-6">
    <Image
      src={AvatarImage}
      width={64}
      height={64}
      className="w-[64px] h-[64px] object-cover"
      alt=""
    />

    <div>
      <p className="font-bold flex items-center gap-2">
        {lenderData.name}
        <Image src="/znaczek _verified.svg" alt="Verified" width={18} height={18} />
      </p>
      <p className="text-sm text-gray-500 flex items-center gap-2">
        <UserIcon size={16} /> Właściciel: Prywatny
      </p>
      <div>
        <StarsRating
          rating={lenderData.rating_score}
          reviewsCount={lenderData.reviews_count}
          className="mt-3"
        />
        {look1 && <span className="text-green text-sm">Zobacz</span>}
      </div>
    </div>
  </div>


      <div className="mt-4 space-y-2">
        <p className="flex gap-1">
          <span className="text-darkSlateGray">Użytkownik Leasy od:</span>
          <span>{lenderData.used_leasy_from}</span>
        </p>
        <p className="flex gap-1">
          <span className="text-darkSlateGray">Lokalizacja:</span>
          <span>{lenderData.location}</span>
        </p>
        <p className="flex gap-1">
          <span className="text-darkSlateGray">Języki:</span>
          <span>{lenderData.languages}</span>
        </p>
        <p className="flex gap-1">
          <span className="text-darkSlateGray">Ilość wystawionych ogłoszeń:</span>
          <span>{lenderData.number_of_ads_posted}</span>
        </p>
      </div>

      {/* Rozwijana sekcja z animacją */}
      <div className="mt-6">
        <button
          onClick={() => setShowConsumerRights(!showConsumerRights)}
          className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 transition-colors"
        >
          <ChevronDown
            size={18}
            className={cn("transition-transform", showConsumerRights && "rotate-180")}
          />
          Prawa konsumenta na LEASY
        </button>

        <div
          className={cn(
            "overflow-hidden transition-all duration-300 ease-in-out",
            showConsumerRights ? "max-h-[1000px] mt-4" : "max-h-0"
          )}
        >
          <div className="text-sm text-darkSlateGray space-y-4 leading-relaxed">
            <p>
              <strong>Na Leasy ogłoszenia mogą dodawać zarówno firmy, jak i osoby prywatne.</strong><br />
              Zanim zdecydujesz się na wynajem – sprawdź, z kim zawierasz umowę:
            </p>

            <div>
              <p className="font-semibold">Oferta od osoby prywatnej</p>
              <p>
                Ten ogłoszeniodawca nie prowadzi działalności gospodarczej.
                Oznacza to, że wynajem nie jest objęty standardową ochroną konsumencką
                (np. prawem do odstąpienia od umowy czy reklamacją wynikającą z przepisów o sprzedaży konsumenckiej).
              </p>
            </div>

            <div>
              <p className="font-semibold">Oferta od firmy</p>
              <p>
                W przypadku ogłoszeń dodanych przez zarejestrowaną firmę (oznaczonych jako „oferta od firmy”), masz prawo do:
              </p>
              <ul className="list-disc list-inside pl-4 mt-1">
                <li>jasnej informacji o warunkach wynajmu,</li>
                <li>zgłoszenia reklamacji,</li>
                <li>
                  odstąpienia od umowy, jeśli została zawarta na odległość (zgodnie z przepisami prawa konsumenckiego).
                </li>
              </ul>
              <p className="mt-1">
                Informacja o statusie ogłoszeniodawcy widoczna jest przy każdej ofercie.
              </p>
            </div>

            <div>
              <p className="font-semibold">W Leasy udział biorą różne podmioty – każdy z określoną rolą:</p>
              <p>
                Leasy udostępnia platformę ogłoszeniową, umożliwiając dodawanie ofert, kontakt między użytkownikami.
                <br />
                Ogłoszeniodawca (osoba prywatna lub firma) odpowiada za faktyczny wynajem i spełnienie warunków
                podanych w ogłoszeniu (np. stan rzeczy, czas, lokalizacja, zasady zwrotu).
              </p>
            </div>

            <p>
              Jeśli rzecz nie została dostarczona, warunki się nie zgadzają albo wynajmujący nie odpowiada – skontaktuj się z nim bezpośrednio.
              Szczegóły znajdziesz w naszym{" "}
              <a
                href="https://www.leasy.com.pl/regulation"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                Regulaminie
              </a>
              .
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 flex gap-5 max-620:flex-wrap">
        {showShareButton && (
          <Button className="w-[52px] h-[52px] rounded-full bg-antiFlashWhite hover:bg-[#d0d0d0]">
            <ShareIcon />
          </Button>
        )}
        {showReviewButton && (
          <Button
            variant="bordered"
            className="ml-auto border-chineseBlack px-5 min-w-[148px] font-bold hover:opacity-50 max-700:w-full"
          >
            Dodaj opinie
          </Button>
        )}
      </div>
    </Card>
  );
};

export default LenderInfoCard;
