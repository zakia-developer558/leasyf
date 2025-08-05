import { cn } from '@/lib/utils';
import Image from 'next/image';
import Button from '@/components/Button';
import TableCheckBox from '@/components/TableCheckBox';
import DownloadIcon from '@/components/icons/DownloadIcon';

const TableRow = ({ rowData, index, isLast, isActionPopupVisible, toggleActionPopup, showLenderDetails }) => {
  const basicTdClasses = 'py-4 px-[15px] text-left';

  // Status badge color logic
  const getStatusBadge = (status) => {
    if (["Zakończono", "COMPLETED", "active", "Aktywny"].includes(status)) {
      return "text-philippineGreen bg-magicMint";
    }
    if (["Anulowane", "CANCELLED", "cancelled"].includes(status)) {
      return "bg-palePink text-bostonUniversityRed";
    }
    if (["Do odbioru", "PENDING"].includes(status)) {
      return "bg-blanchedAlmond text-windsorTan";
    }
    return "bg-gray-100 text-gray-700";
  };

  return (
    <tr>
      <td className="text-left py-[22px] px-[15px] w-[70px]">
        <div className="flex items-center justify-center">
          <TableCheckBox onChange={() => {}} />
        </div>
      </td>

      {Object.keys(rowData).map((key, idx) => (
        <td
          key={idx}
          className={cn(basicTdClasses, key === 'koszt' && 'font-bold')}
        >
          {key === 'status' ? (
            <span
              className={cn(
                'text-[12px] uppercase p-1 px-2.5 text-center rounded-[20px] font-bold',
                getStatusBadge(rowData[key])
              )}
            >
              {rowData[key] === "active" ? "ACTIVE" : rowData[key]}
            </span>
          ) : key === 'właściciel' ? (
            <div className="flex items-center gap-3 min-w-[150px]">
              <Image
                src={rowData[key].photo}
                alt=""
                className="w-10 h-10 rounded-full"
              />
              {rowData[key].name}
            </div>
          ) : key === 'invoiceUrl' ? (
            // Only show icon, clicking opens invoice in new tab
            <a
              href={rowData[key]}
              target="_blank"
              rel="noopener noreferrer"
              title="Download/View Invoice"
              className="inline-block"
            >
              <DownloadIcon className="w-5 h-5 hover:text-green-600 transition" />
            </a>
          ) : (
            rowData[key]
          )}
        </td>
      ))}
    </tr>
  );
};

export default TableRow;