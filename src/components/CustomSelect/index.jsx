import { useState } from "react";

export default function CustomSelect() {
  const [isOpen,setIsOpen] = useState(false);
  const [selected,setSelected] = useState('Select a team member');

  const options= ["@sparshcodes","@chotabheem","@indumati","@kalia"];

  return (
   <div className="relative w-64">
    <button
      onClick={()=>setIsOpen((prev)=>!prev)}
      className="bg-[#444] cursor-pointer w-full flex justify-between items-center px-4 py-2 rounder-lg shadow-sm text-white focus:outline-none"
    >
    <span>{selected}</span>
    <svg
    className={`w-4 h-4 transform transition-transform duration-300 ml-2 ${isOpen ? "rotate-180":"rotate-0"}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
    </button>
    <div
      className={`absolute mt-1 w-full bg-[#444] rounded-lg shadow-lg overflow-hidden transition-all duration-300 ${isOpen?"max-h-60 opacity-100" : "max-h-0 opacity-0"}`}
    >
      {options.map((option,idx)=>(
        <div
          key={idx}
          onClick={()=>{
            setSelected(option);
            setIsOpen(false);
          }}
          className="px-4 py-2 cursor-pointer hover:bg-[#333] text-white"
        >{option}</div>
      ))}
    </div>
   </div>
  );
}
