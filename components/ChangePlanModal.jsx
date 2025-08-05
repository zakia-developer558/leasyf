"use client";

import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useState } from "react";
import { toast } from "react-toastify";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import Button from "./Button";
const ChangePlanModal = ({ isOpen, onClose }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const router = useRouter();

  const handleChangePlan = async () => {
    setIsProcessing(true);
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/sub/cancel-subscription`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        toast.success("Plan changed successfully. Subscription cancelled.");
        onClose();
        // Redirect to pricing page
        window.location.href = "https://www.leasy.com.pl/price-list";
      } else {
        toast.error(data.message || "Failed to change plan.");
      }
    } catch (err) {
      toast.error("Something went wrong.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Background Overlay */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-40" />
        </Transition.Child>

        {/* Modal Content */}
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-90"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-90"
          >
            <Dialog.Panel className="bg-white w-full max-w-md rounded-xl p-6 shadow-xl relative">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-500 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>

              <Dialog.Title className="text-lg font-semibold mb-2">
                Zmień plan
              </Dialog.Title>
              <p className="text-sm text-gray-600">
                Czy na pewno chcesz zmienić plan? Twoja subskrypcja zostanie anulowana, a dostęp zakończy się z końcem okresu rozliczeniowego.
              </p>

              <div className="flex justify-end gap-3 mt-6">
                <Button variant="outline" onClick={onClose} disabled={isProcessing} className="bg-green">
                  Anuluj
                </Button>
                <Button variant="destructive" onClick={handleChangePlan} disabled={isProcessing} className="bg-green">
                  {isProcessing ? "Przetwarzanie..." : "Zmień plan"}
                </Button>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
};

export default ChangePlanModal;
