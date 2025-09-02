import React, { useState } from "react";
import { BiChevronDown } from "react-icons/bi"; 

function Accordion({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-3 mt-3 rounded-xl shadow-sm overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 font-semibold text-gray-700 bg-white border border-gray-200 rounded-t-xl"
      >
        {title}
        <BiChevronDown
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          } text-2xl`}
        />
      </button>

      {isOpen && (
        <div className="p-4 text-gray-600 bg-white border-t border-gray-200 rounded-b-xl shadow-inner">
          {children}
        </div>
      )}
    </div>
  );
}

export default Accordion;
