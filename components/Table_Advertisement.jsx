'use client';

import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import Button from '@/components/Button';
import TableRow_Advertisement from './TableRow_Advertisement';
import TableCheckBox from '@/components/TableCheckBox';
import ArrowDownIcon from '@/components/icons/ArrowDownIcon';

// Define the columns to display in the main table
const VISIBLE_COLUMNS = [
  { key: 'status', label: 'Status' },
  { key: 'produkt', label: 'Produkt' },
  { key: 'cena', label: 'Cena za dzień' },
  { key: 'data', label: 'Data Dodania' },
];

const Table_Advertisement = ({ data, className, ShowLoadEditForm, onViewDetailsClick, onDeleteClick, onEditClick }) => {
  const [openPopupIndex, setOpenPopupIndex] = useState(null);
  const tableRef = useRef(null);

  const toggleActionPopup = (index) => {
    setOpenPopupIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (tableRef.current && !tableRef.current.contains(event.target)) {
        setOpenPopupIndex(null);
      }
    };

    if (openPopupIndex !== null) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openPopupIndex]);

  const basicTdClasses = 'py-4 px-[15px] text-left';

  return (
    <div ref={tableRef} className={cn('bg-white overflow-x-auto max-1024:w-full', className)}>
      <table className="w-full whitespace-nowrap relative text-chineseBlack">
        <thead>
          <tr className="bg-antiFlashWhite">
            <th className={cn('w-[70px]', basicTdClasses)}>
              <div className="flex justify-center items-center">
                <TableCheckBox onChange={() => { }} />
              </div>
            </th>

            {/* Render only defined visible columns */}
            {VISIBLE_COLUMNS.map((col) => (
              <th
                key={col.key}
                className={cn(
                  'uppercase font-bold tracking-wide text-sm leading-[24px]',
                  basicTdClasses
                )}
              >
                {/* Example: Add sorting button specifically for Data if needed */}
                {col.key === 'data' ? (
                  <Button variant="flat" className="gap-[2px] uppercase text-sm">
                    {col.label}
                    <ArrowDownIcon />
                  </Button>
                ) : (
                  col.label
                )}
              </th>
            ))}

            {/* WYRÓŻNIENIE column before DOKUMENTY */}
            <th className={cn('uppercase font-bold tracking-wide text-sm leading-[24px]', basicTdClasses)}>WYRÓŻNIENIE</th>
            {/* DOKUMENTY column before AKCJE */}
            <th className={cn('uppercase font-bold tracking-wide text-sm leading-[24px]', basicTdClasses)}>DOKUMENTY</th>
            {/* Actions column header */}
            <th className={cn('w-[70px] uppercase font-bold tracking-wide text-sm leading-[24px]', basicTdClasses)}>Akcje</th>
          </tr>
        </thead>

        <tbody>
          {data && data.length > 0 ? (
            data.map((row, rowIndex) => (
              <TableRow_Advertisement
                key={row._id || rowIndex} // Use unique ad ID if available
                index={rowIndex}
                rowData={row}
                isLast={rowIndex === data.length - 1}
                isActionPopupVisible={openPopupIndex === rowIndex}
                toggleActionPopup={toggleActionPopup}
                ShowLoadEditForm={ShowLoadEditForm} // Pass this if needed for edit action
                onViewDetailsClick={onViewDetailsClick} // Pass the handler down
                onDeleteClick={onDeleteClick} // Pass delete handler down
                onEditClick={onEditClick} // Pass edit handler down
                showDocuments // Pass a prop to show documents
                highlightStatus={row.highlightStatus}
              />
            ))
          ) : (
            <tr>
              <td colSpan={VISIBLE_COLUMNS.length + 2} className="text-center py-8 text-gray-500">
                Brak ogłoszeń do wyświetlenia.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table_Advertisement;
