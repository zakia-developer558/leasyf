"use client";

import { useState, useRef } from "react";
import Accordion from "./Accordions";

const AccordionWithHeading = ({ item }) => {
  return (
    <div>
      {item.heading?.trim() && (
        <div className="text-center px-4 text-[24px] py-8">
          <b className="text-[24px]">{item.heading}</b>
        </div>
      )}

      <Accordion items={item.accordionItems} />
    </div>
  );
};

export default AccordionWithHeading;
