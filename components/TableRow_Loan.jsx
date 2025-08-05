import { cn } from "@/lib/utils";
import Image from "next/image";
import Button from "@/components/Button";
import TableCheckBox from "@/components/TableCheckBox";
import RowItemActionPopupNew from "@/components/RowItemActionPopupNew";
import ReportToAdminPopUp from "@/components/ReportToAdminPopUp";
import ReadOpinionModal from "@/components/ReadOpinionModal";
import { useState } from "react";

import EditDotsIcon from "@/components/icons/EditDotsIcon";
import PencilIcon from "./icons/PencilIcon";
import EditPencil from "./icons/EditPencil";
import DangerIcon from "./icons/DangerIcon";
import FocusIcon from "./icons/FocusIcon";

const TableRow_Loan = ({
  iconType,
  rowData,
  index,
  isLast,
  isActionPopupVisible,
  toggleActionPopup,
  showLoadEditForm,
  onOpinionClick,
  showCancelButton,
}) => {
  const basicTdClasses = "py-4 px-[15px] text-left";
  const [isReportPopupOpen, setIsReportPopupOpen] = useState(false);
  const [isReadOpinionModalOpen, setIsReadOpinionModalOpen] = useState(false);

  return (
    <tr>
      <td className="text-left py-[22px] px-[15px] w-[70px]">
        <div className="flex items-center justify-center">
          <TableCheckBox onChange={() => {}} />
        </div>
      </td>
      {Object.keys(rowData).map((key, index) => (
        <td
          key={index}
          className={cn(basicTdClasses, key === "koszt" && "font-bold")}
        >
          {key === "Status" || key === "OCENA" ? (
            <span
              className={cn(
                "text-[12px] uppercase p-1 px-2.5 text-center rounded-[20px] font-bold",
                (rowData[key] === "POTWIERDZONE" || rowData[key] === "ZAPŁACONE") &&
                  "text-philippineGreen bg-magicMint",
                (rowData[key] === "ANULOWANE" || rowData[key] === "BRAK PŁATNOŚCI") &&
                  "bg-palePink text-bostonUniversityRed",
                (rowData[key] === "DO AKCEPTACJI" || rowData[key] === "W REALIZACJI") &&
                  "bg-blanchedAlmond text-windsorTan",
                rowData[key] === "Dodano" &&
                  "bg-magicMint text-philippineGreen px-4",
                rowData[key] === "Dodaj opinie" &&
                  "border border-black rounded-[6px] py-2 text-black font-medium cursor-pointer hover:bg-gray-100"
              )}
              onClick={() => key === "OCENA" && rowData[key] === "Dodaj opinie" && onOpinionClick?.(rowData)}
            >
              {rowData[key]}
              {rowData[key] === "Dodano" && (
                <div 
                  onClick={() => setIsReadOpinionModalOpen(true)} 
                  className="ml-2 inline-block cursor-pointer"
                >
                  <FocusIcon fill="#075A39" height={12} width={12}/>
                </div>
              )}
            </span>
          ) : key === "klient" ||
            key === "Kto dodał?" ||
            key === "właściciel" ? (
            <div className="flex items-center gap-3 min-w-[150px]">
              <Image
                src={rowData[key].photo}
                alt=""
                className="w-10 h-10 rounded-full"
              />
              {rowData[key].name}
            </div>
          ) : (
            // Map each column to its relevant value from the booking object
            (() => {
              const value = rowData[key];
              // Define mapping for known booking fields
              const columnMap = {
                _id: v => (typeof v === 'object' && v !== null ? v._id || '' : v),
                paymentMethod: v => Array.isArray(v) ? v.join(', ') : (typeof v === 'object' && v !== null ? v.paymentMethod || '' : v),
                adId: v => (typeof v === 'object' && v !== null ? v._id || '' : v),
                userId: v => (typeof v === 'object' && v !== null ? v._id || '' : v),
                startDate: v => v ? new Date(v).toLocaleDateString() : '',
                endDate: v => v ? new Date(v).toLocaleDateString() : '',
                status: v => v || '',
                amount: v => v || '',
                // Add more mappings as needed
              };
              if (columnMap[key]) {
                return columnMap[key](value);
              }
              // Default: for objects, try .name, else blank; for primitives, show as is
              if (typeof value === 'object' && value !== null) {
                return value.name || '';
              }
              return value;
            })()
          )}
        </td>
      ))}

      <td className={cn("w-[70px] text-left", basicTdClasses)}>
        <div className="relative">
          {iconType === "threedots" && (
            <Button
              className="group w-[30px] h-[30px] pt-0 pb-0 pr-0 pl-0"
              variant="flat"
              onClick={() => toggleActionPopup(index)}
            >
              <EditDotsIcon className="group-hover:fill-green transition duration-300 ease-in-out" />
            </Button>
          )}
          {iconType === "pencil" && rowData.OCENA === "Dodano" && (
            <Button
              className="group w-[30px] h-[30px] pt-0 pb-0 pr-0 pl-0"
              variant="flat"
              onClick={() => showLoadEditForm(rowData)}
            >
              <EditPencil className="" />
            </Button>
          )}
          {iconType === "danger" && (
            <Button
              className="group w-[30px] h-[30px] pt-0 pb-0 pr-0 pl-0 flex justify-start"
              variant="flat"
              onClick={() => setIsReportPopupOpen(true)}
            >
              <DangerIcon className="" />
            </Button>
          )}
          {isActionPopupVisible && (
            <RowItemActionPopupNew
              isLast={isLast}
              showLoadEditForm={showLoadEditForm}
              showCancelButton={showCancelButton}
            />
          )}
          <ReportToAdminPopUp
            isOpen={isReportPopupOpen}
            onClose={() => setIsReportPopupOpen(false)}
          />
          <ReadOpinionModal
            isOpen={isReadOpinionModalOpen}
            onClose={() => setIsReadOpinionModalOpen(false)}
            item={rowData}
          />
        </div>
      </td>
    </tr>
  );
};

export default TableRow_Loan;
