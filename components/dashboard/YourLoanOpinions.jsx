import { useState } from 'react';
import Table_loan from '../Table_loan';
import Pagination from '../Pagination';



const YourLoanOpinions = ({ type = 'received', data, lender }) => {


  return (
    <div>
      <Table_loan data={data} className='mt-4'  iconType='danger'/>
      <Pagination totalItems={20} className='mt-8' />
    </div>
  );
};

export default YourLoanOpinions; 