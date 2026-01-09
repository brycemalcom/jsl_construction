"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

export function Accordion({ title, children, defaultOpen = false, className = "" }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`border border-jsl-gray-light rounded-xl overflow-hidden ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-jsl-gray-light/50 hover:bg-jsl-gray-light transition-colors text-left"
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-jsl-charcoal">{title}</span>
        <ChevronDown
          className={`w-5 h-5 text-jsl-gray transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="p-4 text-sm text-jsl-gray leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}


