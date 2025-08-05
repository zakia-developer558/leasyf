import React, { useState } from "react";
import RedDotIcon from "@/components/icons/RedDotIcon";
import Button from "@/components/Button";
import { cn } from "@/lib/utils";
import { toast } from "react-toastify"; // Assuming you're using react-toastify

const CancelSubscriptionModal = ({ isOpen, onClose }) => {
  const [isCanceling, setIsCanceling] = useState(false);

  const handleCancelSubscription = async () => {
    setIsCanceling(true);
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
        toast.success("Subscription canceled successfully");
        onClose(); // Close the modal after successful cancellation
        // You might want to add a callback here to update the parent component
      } else {
        toast.error(data.message || "Failed to cancel subscription");
      }
    } catch (error) {
      toast.error("An error occurred while canceling subscription");
      console.error("Error canceling subscription:", error);
    } finally {
      setIsCanceling(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white p-12 rounded-xl shadow-lg w-[648px] h-[300px] relative border-2"
        onClick={(e) => e.stopPropagation()}
      >
        <Button
          variant="bordered"
          className={cn(
            "text-[12px] whitespace-nowrap text-xs uppercase p-1 px-2.5 text-center rounded-[4px] font-bold bg-palePink text-bostonUniversityRed absolute top-2 right-2"
          )}
          onClick={onClose}
        >
          <RedDotIcon />
          Anuluj subskrypcję
        </Button>

        {/* Text Content */}
        <div className="text-left space-y-3">
          <h2 className="text-lg font-semibold">Anuluj subskrypcję</h2>
          <h4 className="text-base font-medium">
            Czy na pewno chcesz anulować subskrypcję?
          </h4>
          <p className="text-sm text-gray-600 max-w--full normal-case">
            Twoja subskrypcja zostanie zakończona, a dostęp <br /> do usług
            wygaśnie po zakończeniu bieżącego <br /> okresu rozliczeniowego.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 justify-center mt-7">
          <button
            onClick={onClose}
            className="px-6 py-3 w-[192px] h-[45px] border rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            disabled={isCanceling}
          >
            Nie chcę anulować
          </button>
          <button
            onClick={handleCancelSubscription}
            className="px-4 py-2 bg-[#A41F15] w-[129px] h-[45px] text-white rounded-lg hover:bg-[#8a1a12] transition-colors disabled:opacity-70"
            disabled={isCanceling}
          >
            {isCanceling ? "Processing..." : "Anuluj"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CancelSubscriptionModal;