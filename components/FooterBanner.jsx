import Image from "next/image";
import Link from "next/link";
import NewLogo from "@/assets/leasylogo.svg";
import footerimagesubpages from "@/assets/footerbannerimg.png";
import GooglePlayIcon from "./icons/GooglePlayIcon";
import AppleStoreIcon from "./icons/AppleStoreIcon";

const FooterBanner = () => {
  return (
    <div className="relative lg:h-[392px] h-full lg:pb-0 pb-5 w-full overflow-hidden rounded-2xl text-white">
      {/* Background Image */}
      <Image
        src={footerimagesubpages}
        alt="Baner stopki"
        fill
        priority
        className="object-cover"
      />

      {/* Content */}
      <div className="relative z-10 h-full container mx-auto px-4 lg:py-0 py-5">
        <div className="h-full flex justify-between items-start lg:flex-row flex-col">
          {/* Left Column */}
          <div className="lg:pt-6 lg:pl-10 p-0 flex flex-col items-start">
            <Image
              src={NewLogo}
              alt="Leasy logo"
              width={225}
              height={84}
              className="mb-4 lg:w-[225px] w-[180px]"
            />

            <div className="flex flex-row gap-2">
              <Link href="#">
                <GooglePlayIcon />
              </Link>
              <Link href="#">
                <AppleStoreIcon />
              </Link>
            </div>
          </div>

          {/* Right Column */}
          <div className="max-w-xl w-full ml-auto text-white flex items-start lg:items-center justify-start h-full text-left mt-6 lg:mt-0">
            <div className="flex flex-col items-start justify-center h-full">
                <h1 className="text-2xl md:text-3xl font-bold mb-6 leading-snug drop-shadow-[2px_2px_2px_rgba(0,0,0,0.7)]">
                <span className="block md:inline">
                  Załóż konto i dodaj swój sprzęt,
                </span>
                <span className="block md:inline">
                  {" "}który chcesz wypożyczyć
                </span>
              </h1>

              <p className="mb-9 font-bold leading-relaxed max-w-sm md:max-w-full drop-shadow-[2px_2px_2px_rgba(0,0,0,0.7)]">
                <span className="block md:inline">
                  Zarejestruj się, uzupełnij profil
                </span>
                <span className="block md:inline">
                  {" "}i dodaj swoje pierwsze ogłoszenie.
                </span>
                <span className="block md:inline">
                  {" "}Z nami zarobisz na sprzęcie.
                </span>
              </p>

              <Link
                href="/zaloz-konto"
                className="inline-block bg-[#075A39] text-white px-8 py-[11px] rounded-lg hover:bg-green transition-colors"
              >
                Załóż konto
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterBanner;
