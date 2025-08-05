"use client";

import { useState, useRef, useEffect } from "react";
import MinusCircleIcon from "./icons/MinusCircleIcon";
import CirclePlusIcon from "./icons/CirclePlusIcon";

const AccordionItem = ({ title, content, isOpen, onClick }) => {
  const contentRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    if (contentRef.current && innerRef.current) {
      contentRef.current.style.maxHeight = isOpen
        ? `${innerRef.current.scrollHeight}px`
        : "0px";
    }
  }, [isOpen]);

  return (
    <div className="border-b">
      <button
        className="flex justify-between w-full py-9 text-left"
        onClick={onClick}
      >
        <span className="text-2xl font-bold">{title}</span>
        <span>
          {isOpen ? (
            <MinusCircleIcon className="w-6" />
          ) : (
            <CirclePlusIcon className="w-6" />
          )}
        </span>
      </button>
      <div
        ref={contentRef}
        className="transition-all duration-500 ease-in-out overflow-hidden"
      >
        <div
          ref={innerRef}
          className="prose prose-sm max-w-none text-justify pb-9 max-h-[600px] overflow-y-auto pr-3"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </div>
  );
};

const Accordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleClick = (index) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
    <div>
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          content={item.content}
          isOpen={openIndex === index}
          onClick={() => handleClick(index)}
        />
      ))}
    </div>
  );
};

export default Accordion;
