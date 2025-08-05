"use client";
import { useState } from "react";
import Button from "@/components/Button";
import DashboardPageTitle from "@/components/DashboardPageTitle";
import SettingsNavbar from "@/components/SettingsNavbar";
import Information from "./Information";
import PaymentsAndSubscription from "./PaymentsandSubscription";
import SecuritySettings from "./SecuritySettings";
import Notifications from "./Notifications";
import InfoCardIcon from "@/components/icons/InfoCardIcon";
import SecurityIcon from "@/components/icons/SecurityIcon";
import NotificationsIcon from "@/components/icons/NotificationsIcon";
  import CardIcon from "@/components/icons/PlanCardIcon";


const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState(1);

  const tabs = [
    { id: 1, name: "Dane Konta", icon: InfoCardIcon },
    { id: 2, name: "Logowanie & Bezpieczeństwo", icon: SecurityIcon },
    { id: 3, name: "Płatności & Subskrypcja", icon: CardIcon },
    { id: 4, name: "Powiadomienia", icon: NotificationsIcon },
  ];

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <DashboardPageTitle title="Ustawienia" />

      <SettingsNavbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabs={tabs}
      />

      <div className="mt-6">
        {activeTab === 1 && <Information />}
        {activeTab === 2 && <SecuritySettings />}
        {activeTab === 3 && <PaymentsAndSubscription />}
        {activeTab === 4 && <Notifications />}
      </div>
    </div>
  );
};

export default SettingsPage;
