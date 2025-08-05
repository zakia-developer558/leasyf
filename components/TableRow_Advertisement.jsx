'use client';

import { cn } from '@/lib/utils';
import Image from 'next/image';
import Button from '@/components/Button';
import TableCheckBox from '@/components/TableCheckBox';
import EditDotsIcon from '@/components/icons/EditDotsIcon';
import RowItemActionPopupAdvertisement from './RowItemActionPopupAdvertisement';

const TableRow_Advertisement = ({
  rowData,
  index,
  isLast,
  isActionPopupVisible,
  toggleActionPopup,
  ShowLoadEditForm,
  onViewDetailsClick,
  onDeleteClick,
  onEditClick,
  highlightStatus
}) => {
  const basicTdClasses = 'py-4 px-[15px] text-left';
  const placeholderImage = '/path/to/default/placeholder.png';

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      return new Date(dateString).toLocaleDateString('pl-PL', {
        day: '2-digit', 
        month: '2-digit',
        year: 'numeric'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const formatCurrency = (amount) => {
    if (amount === null || amount === undefined) return '-';
    return `${amount.toLocaleString('pl-PL')} zł`;
  };

  return (
    <tr>
      <td className="text-left py-[22px] px-[15px] w-[70px]">
        <div className="flex items-center justify-center">
          <TableCheckBox onChange={() => {}} />
        </div>
      </td>

      <td className={cn(basicTdClasses)}>
        <span
          className={cn(
            'text-[12px] uppercase p-1 px-2.5 text-center rounded-[20px] font-bold',
            rowData.status === 'published' && 'text-philippineGreen bg-magicMint',
            rowData.status === 'draft' && 'bg-blanchedAlmond text-windsorTan',
            rowData.status === 'archived' && 'bg-palePink text-bostonUniversityRed',
            !['published', 'draft', 'archived'].includes(rowData.status) && 'bg-gray-200 text-gray-700'
          )}
        >
          {rowData.status || '-'}
        </span>
      </td>

      <td className={cn(basicTdClasses)}>
        <div className="flex items-center gap-3 min-w-[150px]">
          <Image
            src={rowData.photos?.[0] || placeholderImage}
            alt={rowData.title || 'Produkt'}
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-cover"
            onError={(e) => { e.target.src = placeholderImage }}
          />
          <span>{rowData.title || '-'}</span>
        </div>
      </td>

      <td className={cn(basicTdClasses, 'font-bold')}>{formatCurrency(rowData.price)}</td>

      <td className={cn(basicTdClasses)}>{formatDate(rowData.createdAt)}</td>

      <td className={cn(basicTdClasses)}>
        <div className="flex flex-col gap-1">
          {highlightStatus && (
            <>
              <span className="text-sm font-medium text-gray-800 flex items-center gap-1">
                {highlightStatus.displayText && highlightStatus.displayText.includes('W trakcie do') && (
                  <img src="/wyroznienia.svg" alt="Highlight Icon" width={34} height={14} />
                )}
                {highlightStatus.displayText}
              </span>
            </>
          )}
        </div>
      </td>

      <td className={cn(basicTdClasses)}>
        <div className="flex flex-col gap-1">
          {rowData.contractTemplate && (
            <a
              href={rowData.contractTemplate}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-blue-700 hover:underline text-sm gap-1"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24"><path fill="#888" d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.828A2 2 0 0 0 19.414 7.414l-4.828-4.828A2 2 0 0 0 13.172 2H6zm6 1.414L18.586 10H16a2 2 0 0 1-2-2V3.414zM6 4h6v4a4 4 0 0 0 4 4h4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4zm2 10v2h8v-2H8zm0 4v2h8v-2H8z"/></svg>
              Wzór umowy Leasy
            </a>
          )}
          {rowData.loanCondition && (
            <a
              href={rowData.loanCondition}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-blue-700 hover:underline text-sm gap-1"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24"><path fill="#888" d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.828A2 2 0 0 0 19.414 7.414l-4.828-4.828A2 2 0 0 0 13.172 2H6zm6 1.414L18.586 10H16a2 2 0 0 1-2-2V3.414zM6 4h6v4a4 4 0 0 0 4 4h4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4zm2 10v2h8v-2H8zm0 4v2h8v-2H8z"/></svg>
              Warunki wypożyczenia
            </a>
          )}
          {!(rowData.contractTemplate || rowData.loanCondition) && (
            <span className="text-gray-500 text-sm">Brak</span>
          )}
        </div>
      </td>

      <td className={cn('w-[70px]', basicTdClasses)}>
        <div className='relative'>
          <Button
            className="group w-[30px] h-[30px] pt-0 pb-0 pr-0 pl-0"
            variant="flat"
            onClick={() => toggleActionPopup(index)}
          >
            <EditDotsIcon className='group-hover:fill-green transition duration-300 ease-in-out' />
          </Button>
          {isActionPopupVisible && (
            <RowItemActionPopupAdvertisement
              isLast={isLast}
              ShowLoadEditForm={ShowLoadEditForm}
              adId={rowData._id}
              onViewClick={() => onViewDetailsClick(rowData)}
              onDeleteClick={() => onDeleteClick(rowData)}
              onEditClick={() => onEditClick(rowData)}
            />
          )}
        </div>
      </td>
    </tr>
  );
};

export default TableRow_Advertisement;
