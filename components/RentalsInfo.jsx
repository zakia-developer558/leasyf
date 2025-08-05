"use client";
import { cn } from "@/lib/utils";
import { useState } from "react";
import Card from "@/components/Card";
import Button from "@/components/Button";
import RentItemSelect from "@/components/RentItemSelect";
import LenderInfoCard from '@/components/LenderInfoCard';
import Pagination from '@/components/Pagination';

import StarIcon from "@/components/icons/StarIcon";
import MessageIcon from "@/components/icons/MessageIcon";
import LoginRegisterFormRental from "./LoginRegisterFormRental";
import RegisterFormRental from "./RegisterFormRental";
import MethodOfPayment from "./MethodOfPayment";
import RadioButton from "./RadioButton";

const SectionTitle = ({ title }) => {
  return (
    <h2 className="text-xl text-richBlack leading-[26px] font-light tracking-tight max-1400:text-lg">
      {title}
    </h2>
  );
};

const ActionButton = ({ children }) => {
  return (
    <Button
      variant="flat"
      className="text-lg font-normal text-rhythm text-left hover:underline max-1400:text-base"
    >
      {children}
    </Button>
  );
};

const DataField = ({ className, children }) => {
  return (
    <div
      className={cn(
        "min-h-9 border-2 border-[#ddd] rounded-lg px-3 py-1 text-darkLiver max-1400:text-sm",
        className
      )}
    >
      {children}
    </div>
  );
};
const InputField = ({ className, value, readOnly = true, ...props }) => {
  return (
    <input
      className={cn(
        "min-h-9 border-2 border-[#ddd] rounded-lg px-3 py-1 text-darkLiver max-1400:text-sm w-full focus:outline-none focus:border-[#15A46D]",
        className
      )}
      value={value}
      readOnly={readOnly}
      {...props}
    />
  );
};

const FieldLabel = ({ children }) => {
  return <p className="font-light text-richBlack tracking-tight">{children}</p>;
};

const RentalsInfo = ({
  className,
  rentalsData = { rent_items: [] },
  hideLenderDetails,
  showOptions,
  islogin,
  showLenderDetails,
  confirmRental,
  autoPayMethod,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 1; // Show one rental item per page
  const selectOptions = rentalsData.rent_items.map((rental) => {
    return {
      id: rental.id,
      label: rental.label,
      image: rental.image,
    };
  });

  const [selected, setSelected] = useState(selectOptions[0] || null);
  const [isLoginSelected, setIsLoginSelected] = useState(true);
  const [question, setQuestion] = useState(
    "Czy masz jakieś pytanie? Właściciel ogłoszenia zobaczy Twoją wiadomość."
  );

  const rental = selected
    ? rentalsData.rent_items.find((rental) => rental.id === selected.id)
    : null;

  const totalPages = Math.ceil(rentalsData.rent_items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = rentalsData.rent_items.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    const newSelected = selectOptions[page - 1];
    if (newSelected) {
      setSelected(newSelected);
    }
  };

  return (
    <div className={className}>
      {rentalsData.lender && (
        <LenderInfoCard lenderData={rentalsData.lender} className="mb-8" />
      )}
      <Card className="max-700:px-4 max-700:pt-5 max-700:pb-4">
        <div className="flex gap-6 max-1250:flex-col">
          <div className="w-full max-1250:w-full">
            {showOptions && (
              <div className="mb-6">
                <SectionTitle title="Wybierz przedmiot wypożyczenia" />
                <RentItemSelect
                  options={selectOptions}
                  selected={selected}
                  onChange={setSelected}
                  className="mt-3"
                />
              </div>
            )}

            {rental && (
              <>
                <div className="flex gap-6 max-700:flex-col">
                  <div className="w-full max-700:w-full">
                    <SectionTitle title="Data & Czas Odbioru" />
                    <div className="mt-3 space-y-[26px]">
                      <div className="space-y-2">
                        <FieldLabel>Data & Czas Odbioru</FieldLabel>
                        <div className="flex justify-between">
                          <DataField className="grow rounded-r-none text-black">
                            {rental.pickup_date}
                          </DataField>
                          <DataField className="w-[92px] rounded-l-none text-black ml-[-2px] max-1400:w-[70px]">
                            {rental.pickup_time}
                          </DataField>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <FieldLabel>Data & Czas Zwrotu</FieldLabel>
                        <div className="flex justify-between">
                          <DataField className="grow rounded-r-none text-black">
                            {rental.return_date}
                          </DataField>
                          <DataField className="w-[92px] rounded-l-none text-black ml-[-2px] max-1400:w-[70px]">
                            {rental.return_time}
                          </DataField>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-6 max-620:grid-cols-1 max-620:gap-[6px]">
                  <div className="space-y-2">
                    <FieldLabel>Odbiór</FieldLabel>
                    <DataField>{rental.reception__address}</DataField>
                  </div>

                  <div className="space-y-2">
                    <FieldLabel>Zwrot</FieldLabel>
                    <DataField>{rental.return__address}</DataField>
                  </div>

                  <div className="space-y-2">
                    <FieldLabel>Data & Czas Odbioru</FieldLabel>
                    <div className="flex justify-between">
                      <DataField className="grow rounded-r-none text-black">
                        {rental.pickup_date}
                      </DataField>
                      <DataField className="w-[92px] rounded-l-none text-black ml-[-2px] max-1400:w-[70px]">
                        {rental.pickup_time}
                      </DataField>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <FieldLabel>Data & Czas Zwrotu</FieldLabel>
                    <div className="flex justify-between">
                      <DataField className="grow rounded-r-none text-black">
                        {rental.return_date}
                      </DataField>
                      <DataField className="w-[92px] rounded-l-none text-black ml-[-2px] max-1400:w-[70px]">
                        {rental.return_time}
                      </DataField>
                    </div>
                  </div>
                </div>
              </>
            )}

            <div className="mt-5">
              <SectionTitle title="Wartość Wypożyczeniap" />

              <div className="mt-4 space-y-[6px]">
                <div className="flex justify-between">
                  <DataField className="grow rounded-r-none text-black">
                    Wartość wypożyczenia
                  </DataField>
                  <DataField className="min-w-[192px] rounded-l-none text-black ml-[-2px] max-1400:min-w-[170px]">
                    {rental?.price_per_day}*{rental?.rent_days} dni=
                    {rental?.total_price}
                  </DataField>
                </div>

                <div className="flex justify-between">
                  <DataField className="grow rounded-r-none text-black">
                    Kaucja (zwrotna przy oddaniu)
                  </DataField>
                  <DataField className="min-w-[192px] rounded-l-none text-black ml-[-2px] max-1400:min-w-[170px]">
                    {rental?.deposit_price}
                  </DataField>
                </div>

                <div className="flex justify-between">
                  <DataField className="grow rounded-r-none text-black">
                    Suma do zapłaty
                  </DataField>
                  <DataField className="min-w-[192px] rounded-l-none text-black ml-[-2px] max-1400:min-w-[170px]">
                    {rental?.final_price}
                  </DataField>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <SectionTitle title="Metoda Płatności" />
              {islogin && (
                <div className="flex items-center gap-3 justify-between">
                  <div
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => {
                      setIsLoginSelected(isLoginSelected);
                    }}
                  >
                    <RadioButton checked={isLoginSelected} />
                    <span className="text-[16px] font-[600]">
                      Zaloguj się lub Zarejestruj się, aby Zapłacić i
                      Potwierdzić
                    </span>
                  </div>
                </div>
              )}
              {!islogin && !confirmRental && !showLenderDetails && (
                <MethodOfPayment autoPayMethod={autoPayMethod} />
              )}
              {showLenderDetails ||
                (confirmRental && (
                  <p className="mt-1.5 p-2.5 w-[360px] max-w-full rounded-xl text-xs text-charlestonGreen bg-antiFlashWhite">
                    Szczegóły dotyczące płatności ustala się bezpośrednio z
                    właścicielem przedmiotu. Prosimy o kontakt z Wypożyczającym
                    w celu ustalenia szczegółów.
                  </p>
                ))}
            </div>
          </div>

          <div className="w-1/2 max-1250:w-full">
            {islogin && (
              <>
                <LoginRegisterFormRental /> <RegisterFormRental />
              </>
            )}
            {!islogin && !confirmRental && !showLenderDetails && (
              <>
                <div className="mt-[19px]">
                  <SectionTitle title="Twoje Dane z Profilu (Sprawdź poprawność)" />

                  <div className="mt-3 space-y-[26px]">
                    {[
                      rentalsData.lender.name,
                      rentalsData.lender.email,
                      rentalsData.lender.phone,
                      question,
                    ].map((item, index) => (
                      <InputField
                        key={index}
                        className={cn(
                          "text-sonicSilver",
                          index === 3 && "py-4 "
                        )}
                        value={item}
                        readOnly={index !== 3}
                        onChange={
                          index === 3
                            ? (e) => setQuestion(e.target.value)
                            : undefined
                        }
                      />
                    ))}
                  </div>
                </div>
              </>
            )}
            {showLenderDetails && (
              <>
                <div>
                  <SectionTitle title="Dane wynajmującego" />

                  <div className="mt-3 space-y-[26px]">
                    {[
                      rentalsData.tenant.name,
                      rentalsData.tenant.email,
                      rentalsData.tenant.phone,
                    ].map((item, index) => (
                      <DataField key={index} className="text-sonicSilver">
                        {item}
                      </DataField>
                    ))}
                  </div>
                </div>

                <div className="mt-[19px]">
                  <SectionTitle title="Dane wypożyczającego" />

                  <div className="mt-3 space-y-[26px]">
                    {[
                      rentalsData.lender.name,
                      rentalsData.lender.email,
                      rentalsData.lender.phone,
                    ].map((item, index) => (
                      <DataField key={index} className="text-sonicSilver">
                        {item}
                      </DataField>
                    ))}
                  </div>
                </div>
              </>
            )}
            {confirmRental && (
              <>
                <div>
                  <SectionTitle title="Dane wynajmującego" />

                  <div className="mt-3 space-y-[26px]">
                    {[rentalsData.tenant.name, rentalsData.tenant.email].map(
                      (item, index) => (
                        <DataField key={index} className="text-sonicSilver">
                          {item}
                        </DataField>
                      )
                    )}
                  </div>
                </div>

                <div className="mt-[19px]">
                  <SectionTitle title="Dane wypożyczającego" />

                  <div className="mt-3 space-y-[26px]">
                    {[
                      rentalsData.lender.name,
                      rentalsData.lender.email,
                      rentalsData.lender.phone,
                      question,
                    ].map((item, index) => (
                      <DataField
                        key={index}
                        className={cn(
                          "text-sonicSilver",
                          index === 3 && "py-4 "
                        )}
                      >
                        {item}
                      </DataField>
                    ))}
                    
                  </div>
                </div>
                <Button className="mt-8 mx-auto w-[280px] text-[15px] py-[7px] rounded-[5px]">
                  Przejdź do swojego konta
                </Button>
              </>
            )}
            {showOptions && (
              <div className="mt-6 space-y-2">
                <ActionButton>
                  <MessageIcon className="fill-rhythm max-1400:w-5 max-1400:h-5" />{" "}
                  Napisz do właściciela
                </ActionButton>

                <ActionButton>
                  <StarIcon className="stroke-rhythm max-1400:w-5 max-1400:h-5" />{" "}
                  Oceń Współpracę z Wypożyczającym
                </ActionButton>
              </div>
            )}
          </div>
        </div>
        {showLenderDetails && (
          <Button
            onClick={hideLenderDetails}
            className="mt-8 mx-auto w-[280px] text-[15px] py-[7px] rounded-[5px]"
          >
            Wróć do listy
          </Button>
        )}
      </Card>

      {totalPages > 1 && (
        <div className="mt-4">
          <Pagination
            totalItems={rentalsData.rent_items.length}
            itemsPerPage={itemsPerPage}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
};

export default RentalsInfo;
