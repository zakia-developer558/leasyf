import { cn } from '@/lib/utils'
import DashboardPageTitle from '../DashboardPageTitle'
import Button from '../Button'
import LenderInfoCard from '../LenderInfoCard'
import RentalsInfo from '../RentalsInfo'
import DangerIcon from '../icons/DangerIcon'
import Link from 'next/link'
import Chatbot from '../Chatbot'

const Loan2 = ({ data, lenderData, lender, hideLoadEditForm }) => {
    return (
        <div>
            <div className='text-chineseBlack'>
                <Link
                    href=''
                    className='text-blue underline underline-offset-4'
                    onClick={hideLoadEditForm}>
                    ← Wróć do listy
                </Link>
                <div className='pl-4 mt-8 max-1024:pl-0'>
                    <p>
                        {`Ogłoszenie > ${lender.product} > Potwierdź Wypożyczenie > Wypożyczenie ${lender.number}`}
                    </p>

                    <div className='mt-2 flex items-start gap-5 uppercase'>
                        <h2 className='font-bold text-[28px] leading-10 max-700:text-xl'>
                            Potwierdzenie Wypożyczenia {lender.number}
                        </h2>

                        <span
                            className={cn(
                                'block mt-2 text-[12px] uppercase p-1 px-2.5 text-center rounded-[20px] font-bold',
                                lender.status === 'Zakończono' &&
                                    'text-philippineGreen bg-magicMint',
                                lender.status === 'Anulowane' &&
                                    'bg-palePink text-bostonUniversityRed',
                                lender.status === 'Do odbioru' &&
                                    'bg-blanchedAlmond text-windsorTan'
                            )}>
                            {lender.status}
                        </span>
                    </div>

                    <div className='mt-4 flex items-center gap-10 max-700:flex-col max-700:items-start max-700:gap-1'>
                        <p>Data złożenia zamówienia: {lender.order_date}</p>
                    </div>

                    <div className='pt-10 w-full max-w-[1376px]'>
                        <h2 className='text-2xl font-semibold mb-4'>
                            Zarządzaj Zamówieniem
                        </h2>
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
                            <div>
                                <label
                                    htmlFor='status'
                                    className='block text-sm font-medium text-gray-700'>
                                    Status:
                                </label>
                                <select
                                    id='status'
                                    className='mt-1 p-3 block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm arrow-down'>
                                    <option>Zakończono</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor='payment'
                                    className='block text-sm font-medium text-gray-700'>
                                    Płatność przez:
                                </label>
                                <select
                                    id='payment'
                                    className='mt-1 p-3 block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm arrow-down'>
                                    <option>Gotówka przy odbiorze</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor='deposit'
                                    className='block text-sm font-medium text-gray-700'>
                                    Kaucja:
                                </label>
                                <select
                                    id='deposit'
                                    className='mt-1 p-3 block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm arrow-down'>
                                    <option>Oddana przy zwrocie</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor='productCondition'
                                    className='block text-sm font-medium text-gray-700'>
                                    Stan produktu przy zwrocie:
                                </label>
                                <select
                                    id='productCondition'
                                    className='mt-1 p-3 block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm arrow-down'>
                                    <option>Prawidłowy</option>
                                </select>
                            </div>
                        </div>

                        <div className='mt-9 flex flex-wrap items-center gap-8'>
                            <Button className='bg-green w-[23%]  text-white py-1 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500'>
                                Aktualizuj
                            </Button>
                            <div className='flex items-center gap-2 w-1/2'>
                                <DangerIcon />
                                <span>
                                    Zgłoś problem z zamówieniem do Leasy
                                </span>
                            </div>
                            <div className='w-1/4'></div>
                        </div>
                    </div>

                    <div className='flex flex-col lg:flex-row justify-start gap-4 lg:gap-16 w-full max-w-[1376px]'>
                        <LenderInfoCard
                            lenderData={lender.lender}
                            className='w-full lg:w-auto mt-8 lg:mt-0'
                        />
                        <Chatbot className='max-w-[693px] lg:w-auto' />
                    </div>

                    <div className='w-full max-w-[1256px]'>
                        <RentalsInfo
                            className='mt-8'
                            rentalsData={lender}
                            showLenderDetails={true}
                            showOptions={false}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Loan2
