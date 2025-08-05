"use client";

import React, { useState } from "react";
import PropTypes from "prop-types";
import { cn } from "@/lib/utils";

const ToggleBox = ({ title, subtitle, onChange, className }) => {
  const [isEnabled, setIsEnabled] = useState(false);

  const handleToggle = () => {
    setIsEnabled(!isEnabled);
    onChange?.();
  };

  return (
    <div
      className={cn(
        "flex items-center justify-between w-full min-h-[50px] border border-[#D1D5DB] rounded-[6px] py-3 sm:py-4 px-3",
        className
      )}
    >
      <div>
        {subtitle && (
          <p className="text-[12px] sm:text-[13px] md:text-[16px] text-[#6B7280]">
            {subtitle}
          </p>
        )}
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          className="sr-only peer"
          checked={isEnabled}
          onChange={handleToggle}
        />
        <div
          className={`w-[36px] h-[16px] bg-[#EFEFEF] rounded-full peer peer-checked:after:translate-x-[20px] peer-checked:after:border-white after:content-[''] after:absolute after:top-[1px] after:left-[0px] after:bg-gradient-to-b after:from-[#ffffff] after:to-[#FFFFFF] shadow-[0_0_0_1px_rgba(0,0,0,0.05)] after:rounded-full after:h-[14px] after:w-[14px] after:transition-all peer-checked:bg-[#15A46D]`}
        ></div>
      </label>
    </div>
  );
};

ToggleBox.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  onChange: PropTypes.func,
};

ToggleBox.defaultProps = {
  subtitle: "",
  onChange: () => {},
};

export default ToggleBox;
