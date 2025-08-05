import Heading from "@/components/Heading";
import Accordions from "@/components/Accordions";
import Contactus from "@/components/ContactUs";
import ContactDetails from "@/components/ContactDetails";
import FooterBanner from "@/components/FooterBanner";
import RenderPricingCards from "@/components/RenderPricingCards";
import ClientsReviewsSection from "@/components/general-sections/ClientsReviewsSection";
const Contact = () => {
  const accordionItems = [
    {
      title: "Czy mogę wystawić ogłoszenie bez wykupienia subskrypcji?",
      content:
        "Tak, możesz dodać pojedyncze ogłoszenie za 12,99 PLN/miesiąc bez konieczności wykupienia subskrypcji.",
    },
    {
      title: "Czy prowizja jest pobierana od transakcji?",
      content:
        "Nie, LEASY nie pobiera prowizji – płacisz jedynie za wybraną subskrypcję lub pojedyncze ogłoszenia.",
    },
    {
      title: "Co się stanie, jeśli moje ogłoszenie wygaśnie?",
      content:
        "Po zakończeniu okresu rozliczeniowego ogłoszenie przestanie być widoczne w wynikach wyszukiwania i na platformie, dopóki go nie odnowisz.",
    },
    {
      title:
        "Czy mogę dodać więcej ogłoszeń, niż przewiduje mój plan subskrypcyjny?",
      content:
        "Tak, możesz dokupić dodatkowe pojedyncze ogłoszenia w cenie 12,99 PLN/miesiąc za każde z nich.",
    },
    {
      title:
        "Czy w subskrypcji Business mogę przypisać ogłoszenia do różnych lokalizacji?",
      content:
        "Tak, plan Business pozwala na dodawanie ogłoszeń w różnych miastach, co ułatwia dotarcie do większej liczby klientów.",
    },
    {
      title: "Czy mogę anulować subskrypcję w dowolnym momencie?",
      content:
        "Tak, możesz anulować subskrypcję, a Twoje ogłoszenia pozostaną aktywne do końca bieżącego okresu rozliczeniowego.",
    },
  ];
  return (
    <div className="">
      <div className="text-center pt-[73px] px-4">
        <Heading title="Cennik" />
        <p className="text-[17px] text-chineseBlack mt-5">
          Wybierz swoją subskrypcje i sprawdź korzyści.
        </p>
      </div>

      <div className="">
        <RenderPricingCards />
      </div>

      <div className="text-center px-4 sm:mt-8">
        <h4 className="text-[30px]">Często zadawane pytania</h4>
        <p className="text-[17px] text-chineseBlack mt-5">
          Nie znalazłeś odpowiedzi? Napisz do nas info@leasy.com
        </p>
      </div>

      <div className="sm:ml-[56px] sm:mr-[96px] mx-6 ">
        <Accordions items={accordionItems} />
      </div>

      <div className="lg:mx-7 mx-4 mt-[89px]">
        <FooterBanner />
      </div>
      <ClientsReviewsSection />
    </div>
  );
};

export default Contact;
