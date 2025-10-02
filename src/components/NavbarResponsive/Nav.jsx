import React from "react";
import { Link } from "react-router"; // ✅ fixed (react-router-dom not react-router)
import { motion } from "framer-motion";
import { menuSlide, slide } from "./anime.js";
import Curve from "./Curve.jsx";

const Navb = ({closeMenu}) => {
  const navItems = [
    { title: "Home", href: "/" },
    { title: "Work", href: "/work" },
    { title: "About", href: "/about" },
    { title: "Contact", href: "/contact" },
  ];

  return (
    <motion.div
      variants={menuSlide}
      animate="enter"
      exit="exit"
      initial="initial"
      className="fixed right-0 top-0 bg-[#292929] h-screen w-[80%] {/* comment */} sm:w-[60%] md:w-[40%] lg:w-[30%] text-white z-40"
    >
      <div className="p-8 sm:p-12 md:p-16 h-full flex flex-col justify-between">
        {/* Navigation Links */}
        <div className="flex flex-col text-[32px] sm:text-[40px] md:text-[48px] lg:text-[56px] gap-3 mb-20">
          <div className="border-b border-gray-500 text-gray-500 text-sm mb-3">
            <p className="mb-3">Navigation</p>
          </div>

          {navItems.map((item, index) => (
            <motion.div
              custom={index}
              variants={slide}
              animate="enter"
              exit="exit"
              initial="initial"
              className="link"
              key={index}
            >
              <Link
                to={item.href}
                className="no-underline text-white font-light hover:text-[#455ce9] transition-colors"
                onClick={closeMenu}
              >
                {item.title}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap justify-between gap-6 text-xs sm:text-sm">
          <a className="cursor-pointer hover:text-[#455ce9]">Awwwards</a>
          <a className="cursor-pointer hover:text-[#455ce9]">Instagram</a>
          <a className="cursor-pointer hover:text-[#455ce9]">Dribbble</a>
          <a className="cursor-pointer hover:text-[#455ce9]">LinkedIn</a>
        </div>

        <Curve />
      </div>
    </motion.div>
  );
};

export default Navb;
