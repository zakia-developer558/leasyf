'use client';

import { useState, useEffect } from 'react';
import EmailBoxIcon from "./icons/EmailBoxIcon";
import EnvelopeIcon from "./icons/EnvelopeIcon";
import FacebookSquareIcon from "./icons/FacebookSquareIcon";
import HeadphoneIcon from "./icons/headphoneIcon";
import InstagramSquareIcon from "./icons/InstagramSquareIcon";
import LinkedInSquareIcon from "./icons/LinkedInSquareIcon";
import MobileIcon from "./icons/MobileIcon";
import PhoneCallIcon from "./icons/PhoneCallIcon";
import PhoneIcon from "./icons/PhoneIcon";
import SocialMediaIcon from "./icons/SocialMediaIcon";
import TwitterSquareIcon from "./icons/TwitterSquareIcon";
import Link from 'next/link';
import XIcon from './icons/XIcon';
import XIcon1 from './icons/XIcon1';
import TiktokIcon from './icons/TiktokIcon';
import InstaIcon from './icons/InstaIcon';
import FacebookIcon from './icons/FacebookIcon';
import FacebookIcon1 from './icons/FacebookIcon1';
import TiktokIcon1 from './icons/TiktokIcon1';

const ContactCard = ({ icon, title, subtitle, children, isActive, onClick }) => (
  <div
    onClick={onClick}
    className={`bg-white p-[26px] w-full mx-auto max-w-2xl lg:max-w-none last:mb-0 shadow-contact shadow-[0px_30px_60px_0px_#0013570F] rounded-2xl transition-all duration-200 border-2 ${
      isActive
        ? 'border-emerald-300'
        : 'border-transparent hover:border-emerald-300'
    }`}
  >
    <div className="flex flex-col items-center text-center">
      <div className="w-12 h-12 bg-[#E8FFF7] rounded-full flex items-center justify-center mb-2">
        {icon}
      </div>
      <h3 className="font-bold text-[20.8px] mb-2">{title}</h3>
      <p className="text-[#747579] mb-4">{subtitle}</p>
      {children}
    </div>
  </div>
);

const ContactDetails = () => {
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.bg-white')) {
        setActiveCard(null);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  return (
    <div className="flex flex-col justify-between h-full custom-range:gap-3 lg:gap-0 gap-3 w-full lg:w-auto">
      {/* Telefon */}
      <ContactCard
        icon={<HeadphoneIcon />}
        title="Zadzwoń"
        subtitle={
          <>
            Masz pilne pytanie?<br /> Wybierz bezpośredni kontakt.
          </>
        }
        isActive={activeCard === 'phone'}
        onClick={(e) => {
          e.stopPropagation();
          setActiveCard('phone');
        }}
      >
        <div className="flex gap-1 items-center custom-range:flex-col sm:flex-row flex-col">
          <Link
            href="tel:+48730709018"
            className="text-green-600 text-[13px] font-sans bg-[#15A46D1A] flex items-center text-green font-bold gap-2 py-2 px-3 rounded-md h-8"
          >
            <MobileIcon /> <div><span className="relative -top-[1px]"></span> 730 709 018</div>
          </Link>
        </div>
      </ContactCard>

      {/* Email */}
      <ContactCard
        icon={<EmailBoxIcon />}
        title="E-mail"
        subtitle={<>Preferujesz kontakt mailowy?</>}
        isActive={activeCard === 'email'}
        onClick={(e) => {
          e.stopPropagation();
          setActiveCard('email');
        }}
      >
        <Link
          href="mailto:info@leasy.com.pl"
          className="text-green-600 pb-[9px] underline flex items-baseline gap-1 text-green font-sans"
        >
          <EnvelopeIcon /> info@leasy.com.pl
        </Link>
      </ContactCard>

      {/* Social media */}
      <ContactCard
        icon={<SocialMediaIcon />}
        title="Social media"
        subtitle={<>Bądź na bieżąco! Dołącz do naszej społeczności.</>}
        isActive={activeCard === 'social'}
        onClick={(e) => {
          e.stopPropagation();
          setActiveCard('social');
        }}
      >
        <div className="flex space-x-4 custom-range:pb-0 pb-[29px]">
         {/* Facebook – link do uzupełnienia */}
<Link
  href="https://www.facebook.com/share/173ZsmXLCE/?mibextid=wwXIfr"
  className="text-blue-600 hover:opacity-80 rounded-lg"
>
  <FacebookIcon1 className="rounded-md" />
</Link>

{/* Instagram */}
<Link
  href="https://www.instagram.com/leasy_polska/"
  target="_blank"
  rel="noopener noreferrer"
  className="text-pink-600 hover:opacity-80"
>
  <InstaIcon />
</Link>

{/* TikTok */}
<Link
  href="https://www.tiktok.com/@leasy_polska?is_from_webapp=1&sender_device=pc"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:opacity-80"
>
  <TiktokIcon1 />
</Link>

{/* X / Twitter – link do uzupełnienia */}
<Link href="#" className="size-3 hover:opacity-80 hidden"> {/* <- ukryte */}
  <XIcon1 />
</Link>
        </div>
      </ContactCard>
    </div>
  );
};

export default ContactDetails;
