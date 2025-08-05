import Heading from "@/components/Heading";
import Accordions from "@/components/Accordions";
import Contactus from "@/components/ContactUs";
import ContactDetails from "@/components/ContactDetails";
import FooterBanner from "@/components/FooterBanner";

const Contact = () => {
    const accordionItems = [
        {
            title: "Pytanie 1",
            content: "Jeśli nie znalazłeś odpowiedzi na swoje pytanie, nie wahaj się i skontaktuj się z nami. Nasz zespół jest gotowy pomóc i udzielić odpowiedzi na wszystkie pytania dotyczące naszych usług i produktów. Możesz się z nami skontaktować za pomocą formularza kontaktowego, telefonicznie lub przez email. Postaramy się odpowiedzieć na wszystkie pytania jak najszybciej."
        },
        {
            title: "Pytanie 2",
            content: "Jeśli nie znalazłeś odpowiedzi na swoje pytanie, nie wahaj się i skontaktuj się z nami. Nasz zespół jest gotowy pomóc i udzielić odpowiedzi na wszystkie pytania dotyczące naszych usług i produktów. Możesz się z nami skontaktować za pomocą formularza kontaktowego, telefonicznie lub przez email. Postaramy się odpowiedzieć na wszystkie pytania jak najszybciej."
        },
        {
            title: "Pytanie 3",
            content: "Jeśli nie znalazłeś odpowiedzi na swoje pytanie, nie wahaj się i skontaktuj się z nami. Nasz zespół jest gotowy pomóc i udzielić odpowiedzi na wszystkie pytania dotyczące naszych usług i produktów. Możesz się z nami skontaktować za pomocą formularza kontaktowego, telefonicznie lub przez email. Postaramy się odpowiedzieć na wszystkie pytania jak najszybciej."
        },
        {
            title: "Pytanie 4",
            content: "Jeśli nie znalazłeś odpowiedzi na swoje pytanie, nie wahaj się i skontaktuj się z nami. Nasz zespół jest gotowy pomóc i udzielić odpowiedzi na wszystkie pytania dotyczące naszych usług i produktów. Możesz się z nami skontaktować za pomocą formularza kontaktowego, telefonicznie lub przez email. Postaramy się odpowiedzieć na wszystkie pytania jak najszybciej."
        },
        {
            title: "Pytanie 5",
            content: "Jeśli nie znalazłeś odpowiedzi na swoje pytanie, nie wahaj się i skontaktuj się z nami. Nasz zespół jest gotowy pomóc i udzielić odpowiedzi na wszystkie pytania dotyczące naszych usług i produktów. Możesz się z nami skontaktować za pomocą formularza kontaktowego, telefonicznie lub przez email. Postaramy się odpowiedzieć na wszystkie pytania jak najszybciej."
        },
        {
            title: "Pytanie 6",
            content: "Jeśli nie znalazłeś odpowiedzi na swoje pytanie, nie wahaj się i skontaktuj się z nami. Nasz zespół jest gotowy pomóc i udzielić odpowiedzi na wszystkie pytania dotyczące naszych usług i produktów. Możesz się z nami skontaktować za pomocą formularza kontaktowego, telefonicznie lub przez email. Postaramy się odpowiedzieć na wszystkie pytania jak najszybciej."
        },
        
    ];
return (
<div className="">

    <div className="text-center pt-[73px] px-4">
        <Heading title="Wkrótce" />
        <p className="text-[17px] text-chineseBlack mt-5"></p>
    </div>

    <div className="lg:mx-7 mx-4 mt-[89px]">
        <FooterBanner />
    </div>

</div>
);
}

export default Contact;