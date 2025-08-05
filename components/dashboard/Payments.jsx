import Image from "next/image";
import Button from "../Button";
import DashboardPageTitle from "../DashboardPageTitle";
import DropdownFilter from "../DropdownFilter";
import PlusCircleIcon from "../icons/PlusCircleIcon";
import Pagination from "../Pagination";
import SearchInput from "../SearchInput";
import Table from "../Table";
import ButtonIcon from '@/assets/Button.png';
import Table_loan from "../Table_loan";
import Loan2 from "./Loans2";
import { useState } from "react";


const Payments = ({data, lenderData, lender}) => {


const [isLoanEditForm, setIsLoanEditFormVisible] = useState(false);

const showLoadEditForm = () => {
window.scrollTo({top: 0});
setIsLoanEditFormVisible(true);
}

const hideLoadEditForm = () => {
window.scrollTo({top: 0});
setIsLoanEditFormVisible(false);
}

if(isLoanEditForm) {
    return (
        <Loan2 data={data} LenderDetails={lenderData} lender={lender} hideLoadEditForm={hideLoadEditForm} />
    )
}

return (
<div>
    <div className="flex flex-wrap justify-between items-end gap-2">
        {/* Left Section */}
        <div className="flex items-center gap-2">
            <strong className="text-sm sm:text-base">Pokazuje 1 - 20</strong>
            <span className="text-sm sm:text-base">z 356 Ogłoszeń</span>
            <Image src={ButtonIcon} alt="Button Icon" width={20} height={20} className="mr-2" />
        </div>

        {/* Right Section */}
        <div className="flex flex-wrap justify-end items-center gap-4 w-full md:w-auto">
            <DropdownFilter />
            <SearchInput id="search-rentals" placeholder="Szukaj..." className="w-full sm:w-[260px]" />
        </div>
    </div>


    <Table_loan data={data} className='mt-4' showLoadEditForm={showLoadEditForm} iconType='threedots' showCancelButton={false}/>

    <Pagination totalItems={20} className='mt-8' />
</div>
);
}

export default Payments;