"use client";

import { useState } from "react";
import { Range } from "react-range";

export default function RangeSlider({ min, max, step = 1, onChange }) {
  const [values, setValues] = useState([min, max]);

  const handleChange = (vals) => {
    setValues(vals);
    if (onChange) {
      onChange(vals);
    }
  };

  return (
    <div className="w-full">
      <Range
        step={step}
        min={min}
        max={max}
        values={values}
        onChange={handleChange}
        renderTrack={({ props, children }) => {
          const { key, ...otherProps } = props;
          return (
            <div
              key={key}
              {...otherProps}
              className="h-1 bg-gray-300 rounded relative"
              style={otherProps.style}
            >
              <div
                className="absolute bg-emerald-500 h-1 rounded"
                style={{
                  left: `${((values[0] - min) / (max - min)) * 100}%`,
                  width: `${((values[1] - values[0]) / (max - min)) * 100}%`,
                }}
              />
              {children}
            </div>
          );
        }}
        renderThumb={({ props }) => {
          const { key, ...otherProps } = props;
          return (
            <div
              key={key}
              {...otherProps}
              className="w-5 h-5 bg-emerald-500 border-4 border-white rounded-full shadow"
            />
          );
        }}
      />
    </div>
  );
}
