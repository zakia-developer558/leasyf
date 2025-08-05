import Link from "next/link";
import { cn } from "@/lib/utils";
import GooglePlayIcon from "@/components/icons/GooglePlayIcon";
import AppleStoreIcon from "@/components/icons/AppleStoreIcon";
import Button from "@/components/Button";
import SocialMedia from "@/components/SocialMedia";

import PhoneIcon from "@/components/icons/PhoneIcon";
import MailIcon from "@/components/icons/MailIcon";
import TiktokIcon from "@/components/icons/TiktokIcon";
import ThreadsIcon from "@/components/icons/ThreadsIcon";
import InstagramIcon from "@/components/icons/InstagramIcon";
import XIcon from "@/components/icons/XIcon";
import FacebookIcon from "@/components/icons/FacebookIconSimple";
import PinterestIcon from "@/components/icons/PinterestIcon";

const socialNetworksBaseClasses =
  "group-hover:fill-castletonGreen transition duration-200 ease-in-out";

const socialNetworks = [
  {
    title: "TikTok",
    href: "https://www.tiktok.com/@leasy_polska?is_from_webapp=1&sender_device=pc",
    icon: <TiktokIcon className={socialNetworksBaseClasses} />,
  },
  {
    title: "Instagram",
    href: "https://www.instagram.com/leasy_polska/",
    icon: <InstagramIcon className={socialNetworksBaseClasses} />,
  },
    {
    title: "Facebook",
    href: "https://www.facebook.com/share/173ZsmXLCE/?mibextid=wwXIfr",
    icon: <FacebookIcon className={`${socialNetworksBaseClasses}`} />,
  },
  {
    title: "X",
    href: "https://x.com",
    icon: <XIcon className={`${socialNetworksBaseClasses} hidden`} />, // Ukryty
  },
];

const Footer = () => {
  const sectionTitleClasses =
    "relative pb-4 text-white text-xl leading-[24px] font-bold before:content-[''] before:absolute before:left-0 before:bottom-0 before:w-7 before:h-1 before:bg-castletonGreen max-620:text-base max-620:pb-2";
  const linkClasses =
    "transition duration-1000 ease-in-out hover:underline hover:opacity-80 active:text-[#075A39] focus:text-[#075A39] text-inherit";

  return (
    <footer className=" pt-16 pb-6 px-12 mt-auto bg-green text-white text-[15px] leading-[22px] max-620:px-4 max-620:pt-10 max-620:pb-3 max-620:text-sm ">
      <div className="mx-auto flex justify-between gap-6 flex-wrap max-1180:gap-y-10 max-620:gap-x-2 max-620:gap-y-7 max-w-[1400px]">
        <div className="flex-1 flex-shrink-0 min-w-[185px] max-1180:min-w-full">
          <h4 className={sectionTitleClasses}>O Leasy</h4>

          <p className="mt-7 max-620:mt-5">
            LEASY to rewolucyjna platforma, która zmienia sposób, w jaki korzystamy
            z przedmiotów. Dzięki zaawansowanej technologii łączymy osoby, które chcą
            wynajmować swoje rzeczy, z tymi, które ich potrzebują - eliminując konieczność
            kosztownego zakupu i zapewniając wygodny, szybki oraz bezpieczny proces wynajmu.
          </p>
        </div>

        <div className="flex-1 flex-shrink-0 min-w-[185px] max-1180:grow-0 max-768:min-w-[47%] max-768:max-w-[47%] ">
          <h4 className={sectionTitleClasses}>Wypożyczalnia</h4>

          <div className="mt-7 max-620:mt-5">
            <ul className="space-y-5 max-620:space-y-3">
              <li>
                <Link href="/about-us" className={linkClasses}>
                  O nas
                </Link>
              </li>
              <li>
                <Link href="/price-list" className={linkClasses}>
                  Cennik
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className={linkClasses}>
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex-1 flex-shrink-0 min-w-[185px] max-1180:grow-0 max-768:min-w-[47%] max-768:max-w-[47%]">
          <h4 className={sectionTitleClasses}>Informacje</h4>

          <div className="mt-7 max-620:mt-5">
            <ul className="space-y-5 max-620:space-y-3">
              <li>
                <Link href="/faqs" className={linkClasses}>
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/regulation" className={linkClasses}>
                  Regulamin
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className={linkClasses}>
                  Polityka Prywatności
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex-1 flex-shrink-0 min-w-[185px] max-1180:grow-0 max-768:min-w-[47%] max-768:max-w-[47%]">
          <h4 className={sectionTitleClasses}>Aplikacja mobilna</h4>

          <div className="mt-7 max-620:mt-5">
            <ul className="space-y-5 max-620:space-y-3">
              <li>
                <a
                  href="https://play.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClasses}
                >
                  Pobierz Google Play
                </a>
              </li>
              <li>
                <a
                  href="https://www.apple.com/app-store/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClasses}
                >
                  Pobierz Apple Store
                </a>
              </li>
            </ul>

            <div className="mt-4 flex gap-[7px] max-620:flex-col">
              <a
                href="https://play.google.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GooglePlayIcon />
              </a>

              <a
                href="https://www.apple.com/app-store/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <AppleStoreIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="flex-1 flex-shrink-0 min-w-[185px] max-1180:grow-0 max-768:min-w-[47%] max-768:max-w-[47%]">
          <h4 className={sectionTitleClasses}>Kontakt</h4>

          <div className="mt-7 max-620:mt-5">
            <div className="flex gap-5 items-center max-620:gap-3">
              <Button
                variant="secondary"
                path="tel:+48730709018"
                className="w-[50px] h-[50px] p-1.5 flex items-center justify-center rounded max-1250:w-[38px] max-1250:h-[38px]"
              >
                <PhoneIcon />
              </Button>
              <Link
                href="tel:+48 730 709 018"
                className={cn(
                  linkClasses,
                  "font-bold text-base max-620:text-sm"
                )}
              >
                (+48) 730 709 018
              </Link>
            </div>

            <div className="mt-4 flex gap-5 items-center max-620:gap-3">
              <Button
                variant="secondary"
                path="mailto:info@leasy.com.pl"
                className="w-[50px] h-[50px] p-1.5 flex items-center justify-center rounded max-1250:w-[38px] max-1250:h-[38px]"
              >
                <MailIcon />
              </Button>
              <Link
                href="mailto:info@leasy.com.pl"
                className={cn(
                  linkClasses,
                  "font-bold text-base max-620:text-sm"
                )}
              >
                info@leasy.com.pl
              </Link>
            </div>
          </div>

          <div className="mt-3">
            <p className="relative pb-2 text-base text-lotion font-bold before:content-[''] before:absolute before:left-0 before:bottom-0 before:w-full before:h-[1px] before:bg-castletonGreen">
              Obserwuj nas
            </p>

            <SocialMedia
              networks={socialNetworks}
              className="mt-3 -ml-[6px] max-1024:mt-3.5"
            />
          </div>
        </div>
      </div>

      <p className="mt-8 text-center font-firaSans font-normal">
        Copyright {new Date().getFullYear()} © All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
