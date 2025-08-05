import Image from 'next/image'
import ImageChat from '@/assets/board.png'
import ImageLeasy from '@/assets/leasychat.png'
import ImageSend from '@/assets/send.png'
import ImageDownload from '@/assets/download.png'

const Chatbot = () => {
    return (
        <div className='px-4 py-5 md:px-6 md:py-6 max-w-[693px] w-full bg-white rounded-lg shadow-cardShadow'>
            <h1 className='text-lg md:text-xl font-normal pb-4'>
                Problem zgłoszony sprawa #23456
            </h1>
            <div className='mt-6 space-y-6'>
                {/* Received Message */}
                <div className='flex flex-col items-end'>
                    <div className='bg-light-green text-gray-700 p-4 rounded-3xl max-w-full md:max-w-[268px] text-sm mb-2'>
                        <p>
                            Produkt został oddany w złym stanie. Klient nie
                            chciał zgodzić się i musiałem oddać kaucję. Co
                            teraz? Dodaję zdjęcia produktu przed i po. Proszę o
                            pomoc.
                        </p>
                    </div>
                    <div className='flex gap-2 flex-wrap'>
                        <Image src={ImageChat} alt='' className='w-12 h-12' />
                        <Image src={ImageChat} alt='' className='w-12 h-12' />
                        <Image src={ImageChat} alt='' className='w-12 h-12' />
                    </div>
                    <div className='text-gray-500 mt-2 flex items-center text-xs'>
                        Wysłano: 10.10.2024, godz. 09.06
                    </div>
                </div>

                {/* Sent Message */}
                <div className='flex flex-col items-start space-y-2'>
                    <div className='bg-gray-200 text-green-900 p-4 rounded-3xl max-w-full md:max-w-[268px] text-sm'>
                        <p>
                            Produkt został oddany w złym stanie. Klient nie
                            chciał zgodzić się i musiałem oddać kaucję. Co
                            teraz? Dodaję zdjęcia produktu przed i po. Proszę o
                            pomoc.
                        </p>
                    </div>
                    <div className='text-gray-500 mt-0 flex items-center text-xs gap-2'>
                        <Image src={ImageLeasy} alt='' className='ml-3' />
                        Wysłano: 10.10.2024, godz. 09.06
                    </div>
                </div>
            </div>

            {/* Input Field */}
            <div className='mt-10 flex items-stretch relative'>
                <input
                    type='text'
                    placeholder='Wpisz swoją wiadomość'
                    className='text-sm flex-1 border rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500'
                />
                <Image
                    src={ImageDownload}
                    alt=''
                    className='absolute right-[90px] top-[10px] w-8 h-6 md:right-24 md:top-[6px] object-contain'
                />
                <button className='bg-green text-white px-4 rounded-r-lg w-20 flex items-center justify-center'>
                    <Image src={ImageSend} alt='' className='w-5 h-5' />
                </button>
            </div>
        </div>
    )
}

export default Chatbot
