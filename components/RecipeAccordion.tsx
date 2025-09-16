
import React, { useState } from 'react';

interface RecipeAccordionProps {
  title: string;
  content: string;
  icon: React.ReactNode;
}

const RecipeAccordion: React.FC<RecipeAccordionProps> = ({ title, content, icon }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-[#D4AF37]/50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left py-5 px-4 focus:outline-none focus-visible:ring focus-visible:ring-[#D4AF37] focus-visible:ring-opacity-75 transition-colors duration-300 hover:bg-black/5"
      >
        <div className="flex items-center">
            <span className="text-[#B91C1C] mr-4">{icon}</span>
            <h3 className="text-xl md:text-2xl font-semibold text-[#3A352F]">{title}</h3>
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="p-5 pl-14">
          <p className="text-md text-gray-600">{content}</p>
        </div>
      </div>
    </div>
  );
};

export default RecipeAccordion;
