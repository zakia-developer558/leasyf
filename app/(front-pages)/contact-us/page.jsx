import Heading from '@/components/Heading'
import Accordions from '@/components/Accordions'
import Contactus from '@/components/ContactUs'
import ContactDetails from '@/components/ContactDetails'
import FooterBanner from '@/components/FooterBanner'

const Contact = () => {
    const accordionItems = [
        {
            title: 'Jak mogę skontaktować się z obsługą klienta LEASY?',
            content:
                'Możesz skontaktować się z nami poprzez formularz kontaktowy na stronie, e-mail, czat dostępny w aplikacji lub naszą infolinię telefoniczną.',
        },
        {
            title: 'Jak szybko odpowiada obsługa klienta?',
            content:
                'Odpowiadamy na zgłoszenia w ciągu 24 godzin, a w przypadku użytkowników Business – priorytetowo.',
        },
        {
            title: 'Czy macie infolinię telefoniczną?',
            content:
                'Tak. Obsługujemy zapytania poprzez infolinię telefoniczną, a także e-mail i czat na platformie.',
        },
        {
            title: 'Gdzie mogę zgłosić problem z wynajmem?',
            content:
                'Możesz zgłosić problem poprzez sekcję „Pomoc” w aplikacji lub na stronie internetowej, kontaktując się z naszym zespołem wsparcia.',
        },
        {
            title: 'Jak mogę zgłosić użytkownika, który nie przestrzega zasad platformy?',
            content:
                'W aplikacji i na stronie znajdziesz opcję „Zgłoś użytkownika” – wystarczy podać powód zgłoszenia, a nasz zespół skontaktuje się w celu rozwiązania problemu.',
        },
        {
            title: 'Czy mogę umówić się na spotkanie z zespołem LEASY?',
            content:
                'Jesteśmy otwarci na współpracę i rozmowy – napisz do nas, a ustalimy dogodny termin.',
        },
        {
            title: 'Gdzie znajdę regulamin i zasady korzystania z platformy?',
            content: (
                <>
                    Regulamin i wszystkie zasady są dostępne na naszej stronie w
                    sekcji{' '}
                    <a href='/regulation' className='text-blue-600 underline'>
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
            title: 'Czy mogę zostać partnerem lub nawiązać współpracę z LEASY?',
            content: `Tak! Jeśli jesteś zainteresowany współpracą, wybierz w formularzu temat "Współpraca" i skontaktuj się z nami.`,
        },
    ]
    return (
        <div className=''>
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

            <div className='text-center pt-[70px] px-4'>
                <Heading title='Często zadawane pytania' />
                <p className='text-[17px] text-chineseBlack mt-5'>
                    Nie znalazłeś odpowiedzi? Skontaktuj się z nami.
                </p>
            </div>

            <div className='sm:ml-[56px] sm:mr-[96px] mx-6'>
                <Accordions items={accordionItems} />
            </div>

            <div className='lg:mx-7 mx-4 mt-[89px]'>
                <FooterBanner />
            </div>
        </div>
    )
}

export default Contact
