import { useState } from 'react';
import Image from 'next/image';
// import BagIcon from '@/assets/tabs/bag.png';
import CardIcon from '@/assets/tabs/card.png';
// import CartIcon from '@/assets/tabs/cart.png';
import CommentIcon from '@/assets/tabs/comment.png';
import GraphIcon from '@/assets/tabs/graph.png';
import people from '@/assets/tabs/people.png';
import PeopleIcon1 from '@/components/icons/PeopleIcon1';
import CartIcon from '@/components/icons/CartIcon';
import BagIcon from '@/components/icons/BagIcon';
import StatsIcon from '@/components/icons/StatsIcon';
import MessageIcon from '@/components/icons/MessageIcon1';
import PlanCardIcon from '@/components/icons/PlanCardIcon';
import TabContent from './TabContent';
import Loans from './dashboard/Loans';
import Advertisement from './dashboard/Advertisement';
import Loan2 from './dashboard/Loans2';
import DashboardPageTitle from './DashboardPageTitle';
import Opinions from './dashboard/LoanOpinions';
import DropdownFilter from './DropdownFilter';
import LoanOpinions from './dashboard/LoanOpinions';
import YourLoanOpinions from './dashboard/YourLoanOpinions';
import Aboutyou from './dashboard/Aboutyou';
import Statistics from './dashboard/Statistics';
import Settings from './dashboard/Settings';
import Payments from './dashboard/Payments';
import Messages from './dashboard/Messages';

const Tabs = ({ data, user, LenderDetails, lenderData, paymentsData, loanData, yourLoanData, aboutYouData, type = 'rental' }) => {
  const [activeTab, setActiveTab] = useState(type === 'rental' ? 'Ogłoszenia' : 'Wypożyczenia');

  const [isTabname, setTabName] = useState(activeTab)

  const rentalTabs = [
    { name: 'Ogłoszenia', content: data && data.length > 0 ? <Advertisement data={data} user={user} /> : <Placeholder message="Ładowanie ogłoszeń lub brak danych..." />, icon: CartIcon },
    { name: 'Wypożyczenia', content: loanData && loanData.length > 0 ? <Loans data={loanData} LenderDetails={LenderDetails} lender={lenderData} /> : <Placeholder message="Dane wypożyczeń niedostępne." />, icon: BagIcon },
    { name: 'Płatności', content: paymentsData && paymentsData.length > 0 ? <Payments data={paymentsData} LenderDetails={LenderDetails} lender={lenderData} /> : <Placeholder message="Dane płatności niedostępne." />, icon: PlanCardIcon },
    { name: 'Wiadomości', content: <Messages />, icon: MessageIcon },
    { name: 'Statystyki', content: <Statistics />, icon: StatsIcon },
    { name: 'Ustawienia', content: <Settings />, icon: BagIcon },
  ];

  const opinionTabs = [
    { name: 'Wypożyczenia', content: <LoanOpinions data={loanData} lender={lenderData} type="received" />, icon: CartIcon },
    { name: 'Twoja wypożyczalnia', content: <YourLoanOpinions data={yourLoanData} lender={lenderData} type="given" />, icon: BagIcon },
    { name: 'O Tobie', content: <Aboutyou data={aboutYouData} />, icon: PeopleIcon1 },
  ];

  const tabs = type === 'rental' ? rentalTabs : opinionTabs;

  return (
    <div>
      <DashboardPageTitle title={type === 'rental' ? "Twoja wypożyczalnia" : "Opinie"} className="mb-[17px] pt-2.5" />
      {/* Tabs Navigation */}
      <div className="flex flex-wrap justify-between md:justify-between md:space-x-4 ">
        <div className="flex flex-wrap justify-center md:justify-start md:space-x-4 gap-3">

        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`relative flex items-center py-2 ${
              activeTab === tab.name
                ? 'text-green-500 font-bold active'
                : ''
            }`}
          >
            <span className="absolute bottom-0 left-0 w-full h-1 bg-transparent transition-all duration-300 ease-in-out" />
            {/* <Image src={tab.icon} alt={tab.name} width={20} height={20} className="mr-1 sm:mr-2" /> */}
            <tab.icon className="mr-1 sm:mr-2" />
            <span className="text-sm sm:text-base text-[#111]">{tab.name}</span>
          </button>
        ))}
        </div>
        <div className='sm:pr-20 ml-auto py-2'>

        {type !== 'rental' && <DropdownFilter/> }
        </div>
        
      </div>

      {/* Tab Content */}
      <div className="mt-[17px]">
        <TabContent content={tabs.find((tab) => tab.name === activeTab)?.content} />
      </div>
    </div>
  );
};

// Simple placeholder component
const Placeholder = ({ message }) => (
  <div className="p-10 text-center text-gray-500 border rounded-lg bg-gray-50">
    {message || "Zawartość niedostępna."}
  </div>
);

export default Tabs;
