import React, { useState } from "react";
import Nav from "./Nav";
import { AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isActive, setIsActive] = useState(false);


  return (
    <>
      {/* Burger Button */}
      <div
        onClick={() => setIsActive(!isActive)}
        className="fixed right-4 top-4 w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full bg-[#455ce9] flex items-center justify-center cursor-pointer z-50"
      >
        {/* Burger Icon */}
        <div
          className={`relative w-8 h-1 flex flex-col justify-center items-center
            before:content-[''] before:absolute before:-translate-y-[5px] before:w-8 before:h-[2px] before:bg-white before:transition-all before:duration-500
            after:content-[''] after:absolute after:-translate-y-[-5px] after:w-8 after:h-[2px] after:bg-white after:transition-all after:duration-500
            ${isActive
              ? "before:rotate-45 before:top-[10px] before:-translate-y-[8px] after:-rotate-45 after:top-[0px] after:-translate-y-[-3px]"
              : "before:top-0 after:bottom-0"}`
          }
></div>

      </div>

      {/* Navigation Menu */}
      <AnimatePresence mode="wait">
        {isActive && <Nav closeMenu={()=>setIsActive(false)} />}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
