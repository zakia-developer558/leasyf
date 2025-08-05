import React from "react";
import ToggleBox from "./ToggleBox";

const Settings = () => {
  const handleToggle = (setting) => {};

  const settings = [
    {
      id: "break_mode",
      title: "Tryb przerwy",
      subtitle: "Ukryj moje przedmioty",
    },
    {
      id: "auto_confirm",
      title: "Potwierdzenie",
      subtitle: "Automatycznie potwierdzaj każde zamówienie",
    },
    {
      id: "email_notifications",
      title: "Powiadomienia e-mail",
      subtitle: "Włącz powiadomienia",
    },
  ];

  return (
    <div className="space-y-3 md:space-y-4 w-full max-w-2xl px-2 sm:px-0">
      {settings.map((setting) => (
        <div
          key={setting.id}
          className="flex flex-row items-center justify-between gap-2 sm:gap-4 w-full"
        >
          <div className="text-[16px] sm:text-[18px] font-medium min-w-[160px] sm:min-w-[200px]">
            {setting.title}
          </div>
          <div className="flex-1">
            <ToggleBox
              title={setting.title}
              subtitle={setting.subtitle}
              onChange={() => handleToggle(setting.id)}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Settings;
