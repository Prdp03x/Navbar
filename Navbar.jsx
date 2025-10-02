import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className="relative h-[100vh] md:h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1484589065579-248aad0d8b13?q=80&w=759&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      }}
    >
      {/* Navbar */}
      <nav className="fixed w-full flex justify-between items-center px-6 sm:px-10 md:px-14 py-4 backdrop-blur-md bg-black/30 z-50">
        {/* Logo */}
        <div className="flex items-center gap-2 font-extrabold text-white text-xl sm:text-2xl md:text-3xl tracking-wide">
          NEURACORE
        </div>

        {/* Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex flex-col justify-center items-center w-12 h-10 sm:w-14 sm:h-12 rounded-lg bg-white/10 hover:bg-white/20 transition duration-300 relative"
        >
          {/* Top Line */}
          <motion.span
            className="absolute w-6 sm:w-7 h-[2px] bg-white rounded"
            animate={{
              top: isOpen ? ["2px", "50%"] : ["0px", "2px"],
              rotate: isOpen ? [0, 45] : [45, 0],
            }}
            transition={{ duration: 0.3 }}
          />
          {/* Middle Line */}
          <motion.span
            className="absolute w-6 sm:w-7 h-[2px] bg-white rounded"
            animate={{
              opacity: isOpen ? [1, 0] : [0, 1],
            }}
            transition={{ duration: 0.2 }}
          />
          {/* Bottom Line */}
          <motion.span
            className="absolute w-6 sm:w-7 h-[2px] bg-white rounded"
            animate={{
              top: isOpen ? ["18px", "50%"] : ["16px", "18px"],
              rotate: isOpen ? [0, -45] : [-45, 0],
            }}
            transition={{ duration: 0.3 }}
          />
        </button>
      </nav>

      {/* Animated Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed top-20 right-6 sm:right-10 md:right-14 w-56 sm:w-64 md:w-72 rounded-lg overflow-hidden backdrop-blur-lg bg-black/70 z-40 shadow-xl"
          >
            <ul className="flex flex-col py-8 px-6 text-white gap-6">
              {["Home", "Work", "About", "Contact"].map((item, index) => (
                <li key={index}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsOpen(false)}
                    className="text-lg sm:text-xl md:text-2xl font-light hover:text-[#455ce9] transition duration-200 ease-in-out"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            onClick={() => setIsOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black z-30"
          />
        )}
      </AnimatePresence>
    </header>
  );
}
