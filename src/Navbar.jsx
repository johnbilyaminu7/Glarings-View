import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { Link as ScrollLink } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  ["Home", "Home"],
  ["About", "About"],
  ["News", "News"],
  ["Our Work", "Our Work"],
  ["Contact Us", "Contact"],
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-[9999] isolate flex w-full items-center justify-between border-b border-red-500/20 bg-[#0F172A] px-4 py-4 shadow-lg">
      <div className="flex min-w-0 items-center gap-3">
        <img
          src="/Adobe Express - file-1.png"
          className="h-8 w-8"
          alt="Glaring View Concepts logo"
        />
        <span className="truncate text-xl font-bold text-white">
          Glaring View Concepts Ltd
        </span>
      </div>

      <div className="hidden items-center gap-8 text-lg font-medium text-white md:flex">
        {links.map(([label, target]) => (
          <ScrollLink
            key={target}
            to={target}
            smooth
            duration={500}
            className="relative cursor-pointer transition-colors hover:text-red-400"
          >
            {label}
          </ScrollLink>
        ))}
      </div>

      <button
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        className="text-3xl text-white focus:outline-none md:hidden"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <HiX /> : <HiMenu />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="absolute left-0 top-full h-[calc(100vh-4rem)] w-full border-b border-gray-700 bg-[#0F172A] md:hidden"
          >
            <div className="flex flex-col gap-7 p-10 text-center text-xl">
              {links.map(([label, target]) => (
                <ScrollLink
                  key={target}
                  to={target}
                  smooth
                  duration={500}
                  className="cursor-pointer text-white transition-colors hover:text-red-400"
                  onClick={() => setIsOpen(false)}
                >
                  {label}
                </ScrollLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;