import Heading from '@/components/Heading'
import Accordions from '@/components/Accordions'
import Contactus from '@/components/ContactUs'
import ContactDetails from '@/components/ContactDetails'
import FooterBanner from '@/components/FooterBanner'
import AccordionWithHeading from '@/components/AccordionsWithHeading'

const FAQ = () => {
    const accordionItems1 = {
        heading: 'Ogólne pytania o LEASY',
        accordionItems: [
            {
                title: 'Czym jest LEASY i jak działa?',
                content:
                    'LEASY to nowoczesna platforma wynajmu, która umożliwia użytkownikom wynajmowanie i wypożyczanie przedmiotów bez konieczności ich kupowania. Dzięki automatyzacji, wynajem jest szybki, bezpieczny i wygodny.',
            },
            {
                title: 'Kto może korzystać z LEASY?',
                content:
                    'Z platformy może korzystać każdy – zarówno osoby prywatne, jak i firmy. Wystarczy się zarejestrować, aby dodać przedmioty do wynajmu lub znaleźć sprzęt, którego potrzebujesz.',
            },
            {
                title: 'Czy LEASY to marketplace do sprzedaży?',
                content:
                    'Nie, LEASY jest w pełni dedykowaną platformą wynajmu, skupiającą się wyłącznie na współdzieleniu zasobów między użytkownikami.',
            },
            {
                title: 'Czy mogę anulować rezerwację wynajmu?',
                content: (
                    <>
                        To zależy od warunków określonych w{' '}
                        <a
                            href='/regulation'
                            className='text-blue-600 underline'>
                            Regulaminie
                        </a>
                        . Wszystkie zasady są dostępne na naszej stronie w
                        sekcji{' '}
                        <a
                            href='/regulation'
                            className='text-blue-600 underline'>
                            Regulamin
                        </a>{' '}
                        oraz{' '}
                        <a
                            href='/privacy-policy'
                            className='text-blue-600 underline'>
                            Polityka prywatności
                        </a>
                        .
                    </>
                ),
            },
        ],
    }

    const accordionItems2 = {
        heading: 'Rejestracja i konto użytkownika',
        accordionItems: [
            {
                title: 'Jak mogę założyć konto na LEASY?',
                content:
                    'Wystarczy pobrać aplikację lub odwiedzić stronę internetową, a następnie zarejestrować się przy użyciu adresu e-mail lub konta Google/Facebook.',
            },
            {
                title: 'Czy muszę przejść weryfikację tożsamości?',
                content:
                    'Nie, weryfikacja użytkowników jest opcjonalna dla bezpieczeństwa transakcji i obejmuje skan dowodu osobistego oraz zdjęcie twarzy.',
            },
            {
                title: 'Czy mogę edytować swoje dane po rejestracji?',
                content:
                    'Tak, możesz edytować swoje dane osobowe oraz metody płatności w ustawieniach konta.',
            },
            {
                title: 'Jak mogę usunąć swoje konto?',
                content:
                    'Możesz usunąć konto, kontaktując się z działem obsługi klienta poprzez sekcję „Pomoc” w aplikacji.',
            },
        ],
    }

    const accordionItems3 = {
        heading: 'Wynajem – Jak działa LEASY?',
        accordionItems: [
            {
                title: 'Jak mogę wynająć przedmiot na LEASY?',
                content:
                    'Wystarczy wyszukać interesujący Cię przedmiot, sprawdzić jego dostępność i wysłać prośbę o wynajem. Właściciel musi zaakceptować Twoją rezerwację, zanim zostanie ona zatwierdzona.',
            },
            {
                title: 'Czy mogę wynająć przedmiot na kilka dni lub tygodni?',
                content:
                    'Tak, długość wynajmu jest elastyczna i zależy od oferty właściciela.',
            },
            {
                title: 'Jak przebiega płatność za wynajem?',
                content:
                    'Warunki i przebieg płatności zależą od właściciela przedmiotu lub ewentualnych ustaleń pomiędzy stronami.',
            },
            {
                title: 'Jak wygląda odbiór i zwrot przedmiotu?',
                content:
                    'Odbiór może odbyć się osobiście lub poprzez opcję dostawy kurierskiej, jeśli właściciel udostępnia taką możliwość.',
            },
            {
                title: 'Co jeśli przedmiot zostanie uszkodzony lub otrzymam już zepsuty sprzęt?',
                content:
                    'W przypadku uszkodzenia przedmiotu podczas wynajmu najemca ponosi odpowiedzialność zgodnie z ustaleniami wynajmu i regulaminem platformy.',
            },
        ],
    }

    const accordionItems4 = {
        heading: 'Dodawanie ogłoszeń i zarabianie na wynajmie',
        accordionItems: [
            {
                title: 'Jak mogę dodać przedmiot na wynajem?',
                content:
                    'Wystarczy kliknąć „Dodaj ogłoszenie”, opisać przedmiot, dodać zdjęcia, ustalić cenę i warunki wynajmu.',
            },
            {
                title: 'Czy mogę określić kaucję za wynajem?',
                content:
                    'Tak, jako właściciel możesz ustalić kaucję, która będzie zabezpieczeniem dla Twojego przedmiotu.',
            },
            {
                title: 'Czy mogę wynajmować więcej niż jeden przedmiot?',
                content:
                    'Tak, w zależności od wybranej subskrypcji możesz wystawić wiele ogłoszeń jednocześnie.',
            },
        ],
    }

    const accordionItems5 = {
        heading: 'Subskrypcje i cennik',
        accordionItems: [
            {
                title: 'Czy mogę wynajmować przedmioty bez wykupienia subskrypcji?',
                content:
                    'Tak, ale w takim przypadku musisz zapłacić za pojedyncze ogłoszenie (12,99 PLN/miesiąc).',
            },
            {
                title: 'Jakie są dostępne plany subskrypcyjne?',
                content:
                    'Oferujemy indywidualne plany subskrypcyjne (Standard, Premium, Gold, Platinum) oraz plany dla firm (Business, Business Premium, Business Elite).',
            },
            {
                title: 'Czy subskrypcja obejmuje wyróżnienia?',
                content:
                    'Tak, wyższe plany subskrypcyjne obejmują dodatkowe wyróżnienia, zwiększając widoczność Twoich ofert.',
            },
            {
                title: 'Czy mogę anulować subskrypcję?',
                content:
                    'Tak, możesz zrezygnować w dowolnym momencie, a dostęp do funkcji pozostanie aktywny do końca opłaconego okresu.',
            },
        ],
    }

    const accordionItems6 = {
        heading: 'Bezpieczeństwo i regulamin',
        accordionItems: [
            {
                title: 'Co zrobić, jeśli ktoś nie zwróci wynajętego przedmiotu?',
                content:
                    'Jeśli masz problem z najemcą, możesz zgłosić go przez platformę – podejmiemy odpowiednie kroki, aby rozwiązać sytuację.',
            },
            {
                title: 'Gdzie znajdę regulamin korzystania z LEASY?',
                content: (
                    <>
                        Regulamin i wszystkie zasady są dostępne na naszej
                        stronie internetowej w sekcji{' '}
                        <a
                            href='/regulation'
                            className='text-blue-600 underline'>
                            Regulamin
                        </a>{' '}
                        oraz{' '}
                        <a
                            href='/privacy-policy'
                            className='text-blue-600 underline'>
                            Polityka prywatności
                        </a>
                        .
                    </>
                ),
            },
            {
                title: 'Jak działa weryfikacja tożsamości i kto ją przeprowadza?',
                content:
                    'Proces weryfikacji tożsamości jest realizowany przez zewnętrznego, renomowanego partnera Veriff, który specjalizuje się w bezpiecznej identyfikacji użytkowników. Dzięki temu Twoje dane są przetwarzane zgodnie z najwyższymi standardami bezpieczeństwa, a sama weryfikacja odbywa się szybko i sprawnie.',
            },
        ],
    }

    return (
        <div className='pt-[70px]'>
            <div className='text-center px-4'>
                <Heading title='Często zadawane pytania' />
                <p className='text-[17px] text-chineseBlack mt-5'>
                    Nie znalazłeś odpowiedzi? <a
    href="https://www.leasy.com.pl/contact-us"
    className="text-primary hover:underline font-medium"
  >
    Skontaktuj się z nami
  </a>.
                </p>
            </div>

            <div className='sm:ml-[56px] sm:mr-[96px] mx-6'>
                {/* <Accordions items={accordionItems} /> */}
                <AccordionWithHeading item={accordionItems1} />
            </div>

            <div className='sm:ml-[56px] sm:mr-[96px] mx-6'>
                {/* <Accordions items={accordionItems} /> */}
                <AccordionWithHeading item={accordionItems2} />
            </div>

            <div className='sm:ml-[56px] sm:mr-[96px] mx-6'>
                {/* <Accordions items={accordionItems} /> */}
                <AccordionWithHeading item={accordionItems3} />
            </div>

            <div className='sm:ml-[56px] sm:mr-[96px] mx-6'>
                {/* <Accordions items={accordionItems} /> */}
                <AccordionWithHeading item={accordionItems4} />
            </div>

            <div className='sm:ml-[56px] sm:mr-[96px] mx-6'>
                {/* <Accordions items={accordionItems} /> */}
                <AccordionWithHeading item={accordionItems5} />
            </div>

            <div className='sm:ml-[56px] sm:mr-[96px] mx-6'>
                {/* <Accordions items={accordionItems} /> */}
                <AccordionWithHeading item={accordionItems6} />
            </div>

            <div className='text-center pt-[73px] px-4'>
                <Heading title='Kontakt' />
                <p className='text-[17px] text-chineseBlack mt-5'>
                    Masz pytania? Skontaktuj się z nami.
                </p>
            </div>

            <div className='flex flex-col lg:flex-row justify-center lg:gap-12 gap-3 m-auto mt-12 max-w-[1080px] px-4'>
                <div className='w-full lg:w-auto'>
                    <Contactus />
                </div>
                <div className='w-full lg:w-auto'>
                    <ContactDetails />
                </div>
            </div>

            <div className='lg:mx-7 mx-4 mt-[89px]'>
                <FooterBanner />
            </div>
        </div>
    )
}

export default FAQ
