import { cn } from "@/lib/utils";
import Button from "@/components/Button";
import Table from "@/components/Table_Document";
import Pagination from "@/components/Pagination";
import SettingIcon from "@/components/icons/SettingIcon";
import CardIcon from "@/components/icons/CardIcon";
import RedDotIcon from "@/components/icons/RedDotIcon";
import PencilLightIcon from "@/components/icons/PencilLightIcon";
import BrownDotIcon from "@/components/icons/BrownDotIcon";
import ChangePaymentMethodModal from "@/components/ChangePaymentMethodModal";
import ChangePlanModal from "@/components/ChangePlanModal";
import EditBillingDetailsModal from "@/components/EditBillingDetailsModal";
import CancelSubscriptionModal from "@/components/CancelSubscriptionModal";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";

const PaymentSubscription = () => {
  const [subscription, setSubscription] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditBillingOpen, setIsEditBillingOpen] = useState(false);
  const [isChangePaymentOpen, setIsChangePaymentOpen] = useState(false);
  const [isCancelSubscription, setIsCancelSubscription] = useState(false);
  const [isChangePlanOpen, setIsChangePlanOpen] = useState(false); // NEW STATE

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/sub/my-subscription`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        if (data.success) {
          setSubscription(data.subscription);
        } else {
          setError(data.message || "Failed to fetch subscription");
        }
      } catch (err) {
        setError("Error fetching subscription");
      } finally {
        setLoading(false);
      }
    };

    const fetchInvoices = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/sub/invoices`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        if (data.success && Array.isArray(data.invoices)) {
          const formatted = data.invoices.map((inv, index) => ({
            id: index + 1,
            date: new Date(inv.date).toLocaleDateString(),
            plan: inv.plan,
            amount: `${inv.amount} PLN`,
            status: inv.status,
            paymentStatus: inv.paymentStatus,
            invoiceUrl: inv.invoiceUrl,
          }));
          setInvoices(formatted);
        } else {
          setInvoices([]);
        }
      } catch (err) {
        setError("Error fetching invoices");
      }
    };

    fetchSubscription();
    fetchInvoices();
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    return d.toLocaleDateString();
  };

  const handleBuySubscription = () => {
    if (typeof window !== "undefined") {
      window.location.href = "https://www.leasy.com.pl/price-list";
    }
  };

  if (loading) return <div className="flex justify-center items-center h-64">Loading subscription...</div>;
  if (error) return <div className="text-red-500 text-center p-8">{error}</div>;

  if (!subscription) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">No Active Subscription</h2>
          <p className="text-gray-600 mb-6">
            You don't have any active subscription. Choose a plan that fits your needs from our pricing options.
          </p>
          <Button
            onClick={handleBuySubscription}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-base font-medium"
          >
            Buy Subscription
          </Button>
        </div>
      </div>
    );
  }

  const { plan, startDate, paymentMethod, paymentStatus } = subscription;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Plan Details */}
      <div className="flex flex-col md:flex-row justify-between items-center border-b pb-4 max-w-4xl">
        <h2 className="font-semibold text-lg whitespace-nowrap mb-4 md:mb-0">
          Monthly billing - {plan?.name || "-"} Plan
        </h2>
        <div className="flex gap-2">
          <Button
            variant="bordered"
            onClick={() => setIsChangePlanOpen(true)}
            className={cn("text-[12px] whitespace-nowrap uppercase p-1 px-2.5 text-center rounded-[4px] font-bold bg-[#FFEFCF] text-windsorTan")}
          >
            <BrownDotIcon /> Zmień Plan
          </Button>
          <Button
            variant="bordered"
            className={cn("text-[12px] whitespace-nowrap text-xs uppercase p-1 px-2.5 text-center rounded-[4px] font-bold bg-palePink text-bostonUniversityRed")}
            onClick={() => setIsCancelSubscription(true)}
          >
            <RedDotIcon />Anuluj subskrypcję
          </Button>
          <CancelSubscriptionModal isOpen={isCancelSubscription} onClose={() => setIsCancelSubscription(false)} />
          <ChangePlanModal
            isOpen={isChangePlanOpen}
            onClose={() => setIsChangePlanOpen(false)}
            currentPlan={plan}
          />
        </div>
      </div>

      {/* Payment Details */}
      <div className="flex flex-row justify-between items-start p-3 max-w-4xl">
        <div className="flex flex-col md:flex-row gap-4 md:gap-5 text-[#BABFC5] text-xs md:text-sm mt-2">
          <span className="flex flex-col whitespace-nowrap">
            Sum
            <span className="text-[#828B97] whitespace-nowrap">{plan?.price ? `${plan.price} PLN` : "-"}</span>
          </span>
          <span className="flex flex-col whitespace-nowrap">
            Getting Started
            <span className="text-[#828B97]">{formatDate(startDate)}</span>
          </span>
          <span className="flex flex-col whitespace-nowrap">
            Payment
            <span className="text-[#828B97]">{paymentStatus || "-"}</span>
          </span>
          <span className="flex flex-col whitespace-nowrap">
            Payment method
            <span className="text-[#828B97]">{paymentMethod || "-"}</span>
          </span>
        </div>
        <PencilLightIcon onClick={() => setIsChangePaymentOpen(true)} className="self-start mt-2 md:mt-0 cursor-pointer" />
        <ChangePaymentMethodModal isOpen={isChangePaymentOpen} onClose={() => setIsChangePaymentOpen(false)} />
      </div>

      {/* Billing Details */}
      <div className="max-w-4xl">
        <h2 className="font-semibold text-lg border-b pb-2">Dane rozliczeniowe</h2>
        <div className="flex flex-row justify-between items-start p-3">
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 text-[#BABFC5] text-xs md:text-sm mt-2">
            <span className="flex flex-col whitespace-nowrap">
              Nazwa firmy
              <span className="text-[#828B97]">LEASY Polska Sp. z o.o.</span>
            </span>
            <span className="flex flex-col whitespace-nowrap">
              Adres
              <span className="text-[#828B97]">ul. Kaszubska 4, 60-461 Poznań</span>
            </span>
            <span className="flex flex-col whitespace-nowrap">
              NIP
              <span className="text-[#828B97]">723-123426-1</span>
            </span>
          </div>
          <PencilLightIcon onClick={() => setIsEditBillingOpen(true)} className="self-start mt-2 md:mt-0 cursor-pointer" />
          <EditBillingDetailsModal isOpen={isEditBillingOpen} onClose={() => setIsEditBillingOpen(false)} />
        </div>
      </div>

      {/* Package Details */}
      <div className="max-w-4xl mt-6">
        <h2 className="font-semibold text-lg border-b pb-2">Package Details</h2>
        <div className="p-3 mt-2 text-xs md:text-sm text-[#BABFC5]">
          <div className="flex flex-row gap-6">
            <div className="flex items-center gap-1 min-w-[120px]">
              <span>Announcements</span>
              <Image src="/ogloszenia.svg" width={47} height={47} alt="Ogłoszenia" />
            </div>
            <div className="flex items-center gap-1 min-w-[120px]">
              <span>Awards</span>
              <Image src="/wyroznienia.svg" width={40} height={40} alt="Wyróżnienia" />
            </div>
            <div className="flex items-center gap-1 min-w-[180px] whitespace-nowrap">
              <span>Another package renewal</span>
            </div>
          </div>
          <div className="flex flex-row gap-6 mt-1 text-[#828B97]">
            <div className="min-w-[120px]">Left: {subscription?.usage?.adsLeft ?? "-"}</div>
            <div className="min-w-[120px]">Left: {subscription?.usage?.featuredAdsLeft ?? "-"}</div>
            <div className="min-w-[180px]">
              {subscription?.startDate ? `Renews on ${formatDate(subscription.startDate)}` : "-"}
            </div>
          </div>
        </div>
      </div>

      {/* Billing Documents Table */}
      <div>
        <h2 className="font-semibold text-lg border-b mt-4 max-w-4xl">Dokumenty rozliczeniowe</h2>
        <p className="mt-4 flex gap-2">
          Pokazuje 1 - {invoices.length} <span className="text-[#3B505A]">Transakcji</span>
          <SettingIcon />
        </p>
        <div className="max-w-4xl">
          {Array.isArray(invoices) && invoices.length > 0 ? (
            <Table data={invoices} className="mt-4 max-w-7xl" />
          ) : (
            <p className="text-gray-500 mt-4">Brak dostępnych faktur.</p>
          )}
        </div>
        <Pagination totalItems={invoices.length} className="mt-8" />
      </div>
    </div>
  );
};

export default PaymentSubscription;
