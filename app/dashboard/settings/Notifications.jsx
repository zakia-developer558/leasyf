import React, { useEffect, useState } from "react";
import ToggleBox from "../../../components/dashboard/ToggleBox";
import axios from "axios";
import { toast } from "react-toastify";
import LoadingSpinner from "../../../components/LoadingSpinner";

const Notifications = () => {
  const [preferences, setPreferences] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const fetchPreferences = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/notification/notification-preferences`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setPreferences(response.data.preferences || {});
      } catch (err) {
        setError("Failed to load notification preferences");
        toast.error("Failed to load notification settings");
      } finally {
        setLoading(false);
      }
    };

    fetchPreferences();
  }, []);

  const handleToggle = async (setting) => {
    const updatedPreferences = { ...preferences, [setting]: !preferences[setting] };
    setPreferences(updatedPreferences);
    
    try {
      setIsUpdating(true);
      const token = localStorage.getItem("token");
      await axios.put(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/notification/notification-preferences`,
        { [setting]: updatedPreferences[setting] },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success("Notification preference updated");
    } catch (err) {
      // Revert on error
      setPreferences(prev => ({ ...prev, [setting]: !prev[setting] }));
      toast.error("Failed to update notification setting");
    } finally {
      setIsUpdating(false);
    }
  };

  const notifications = [
    { id: "new_message", title: "Nowa wiadomość", subtitle: "Włącz powiadomienia" },
    { id: "new_order", title: "Nowe zamówienie", subtitle: "Włącz powiadomienia" },
    { id: "new_opinion", title: "Nowa opinia", subtitle: "Włącz powiadomienia" },
    { id: "promotions", title: "Promocje", subtitle: "Włącz powiadomienia" },
    { id: "system_updates", title: "Aktualizacje systemu", subtitle: "Włącz powiadomienia" },
    { id: "newsletter", title: "Newsletter", subtitle: "Włącz powiadomienia" },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 text-center p-8">
        {error}
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3 md:space-y-4 w-full max-w-2xl px-2 sm:px-0">
      <h2 className="text-xl font-bold mb-6">Ustawienia powiadomień</h2>
      
      {notifications.map((notification) => (
        <div 
          key={notification.id} 
          className="flex flex-row items-center justify-between gap-2 sm:gap-4 w-full p-3 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <div className="flex flex-col">
            <span className="text-[16px] sm:text-[18px] font-medium">
              {notification.title}
            </span>
            <span className="text-sm text-gray-500">
              {notification.subtitle}
            </span>
          </div>
          <div className="flex-1 flex justify-end">
            <ToggleBox
              checked={!!preferences[notification.id]}
              onChange={() => handleToggle(notification.id)}
              disabled={isUpdating}
            />
          </div>
        </div>
      ))}
      
      <div className="pt-4 text-sm text-gray-500">
        <p>Zarządzaj rodzajami powiadomień, które chcesz otrzymywać.</p>
      </div>
    </div>
  );
};

export default Notifications;