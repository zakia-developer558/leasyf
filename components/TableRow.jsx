import { cn } from '@/lib/utils';
import Image from 'next/image';
import Button from '@/components/Button';
import TableCheckBox from '@/components/TableCheckBox';
import RowItemActionPopup from '@/components/RowItemActionPopup';

import EditDotsIcon from '@/components/icons/EditDotsIcon';

const TableRow = ({ rowData, index, isLast, isActionPopupVisible, toggleActionPopup, showLenderDetails}) => {
  const basicTdClasses = 'py-4 px-[15px] text-left';

  return (
    <tr>
      {/* Debug log for rowData */}
      {console.log('rowData in TableRow:', rowData)}
      <td className="text-left py-[22px] px-[15px] w-[70px]">
        <div className="flex items-center justify-center">
          <TableCheckBox onChange={() => {}} />
        </div>
      </td>
      {Object.entries(rowData).filter(([key]) => key !== '_id').map(([key, value]) => {
        if (key === 'Status') {
          let bgColor = '';
          let textColor = '#333';
          
          switch(value.toLowerCase()) {
            case 'confirmed':
              bgColor = '#C8E6C9'; // Slightly darker green
              break;
            case 'pending':
              bgColor = '#FFE0B2'; // Slightly darker orange
              break;
            case 'cancelled':
              bgColor = '#FFCDD2'; // Slightly darker red
              break;
            case 'received':
              bgColor = '#A5D6A7'; // Slightly darker green
              break;
            case 'sent':
              bgColor = '#BBDEFB'; // Slightly darker blue
              break;
            default:
              bgColor = '#E0E0E0'; // Slightly darker gray
          }

          return (
            <td key={key} className="px-6 py-4 whitespace-nowrap">
              <span 
                className="px-3 py-1 rounded-full text-sm font-medium"
                style={{ 
                  backgroundColor: bgColor,
                  color: textColor,
                  display: 'inline-block',
                  minWidth: '100px',
                  textAlign: 'center'
                }}
              >
                {value}
              </span>
            </td>
          );
        }
        if (key === 'właściciel') {
          return (
            <td key={key} className={cn(basicTdClasses, key === 'koszt' && 'font-bold')}>
              <div className="flex items-center gap-3 min-w-[150px]">
                <Image
                  src={value.photo}
                  alt=""
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full"
                />
                {value.name}
              </div>
            </td>
          );
        }
        return (
          <td key={key} className={cn(basicTdClasses, key === 'koszt' && 'font-bold')}>
            {value}
          </td>
        );
      })}
      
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
            <RowItemActionPopup 
              isLast={isLast} 
              showLenderDetails={showLenderDetails} 
              rowData={rowData}
              onClose={() => toggleActionPopup(index)}
            />
          )}
        </div>
      </td>
    </tr>
  );
};

export default TableRow;
