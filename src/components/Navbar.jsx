import { useState, useEffect } from "react";
import ToggleMode from "./buttons/ToggleMode";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const AUTO_CLOSE_TIME = 3000; // 3 seconds

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setIsOpen(false);
      }, AUTO_CLOSE_TIME);

      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const desktopLinkClass = ({ isActive }) =>
    `block py-3 text-lg font-semibold transition-colors
   ${
     isActive
       ? "text-blue-600 dark:text-blue-400"
       : "text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-400"
   }`;

  const mobileLinkClass = ({ isActive }) =>
    `block py-3 pl-4 text-lg font-semibold border-l-4 transition-all
   ${
     isActive
       ? "border-blue-600 dark:border-blue-300 text-blue-600 dark:text-blue-300"
       : "border-transparent text-black dark:text-white"
   }`;

  return (
    <nav className="dark:bg-black bg-blue-200 shadow-md">
      <div className="max-w-7xl mx-auto px-2">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold text-black dark:text-white">
              TextUtils
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <NavLink to="/" className={desktopLinkClass}>
              Home
            </NavLink>
            <NavLink to="/features" className={desktopLinkClass}>
              Features
            </NavLink>
            <NavLink to="/pricing" className={desktopLinkClass}>
              Pricing
            </NavLink>
            <NavLink to="/contact" className={desktopLinkClass}>
              Contact
            </NavLink>
          </div>

          {/* Desktop Button */}
          <div className="flex items-center justify-center">
            <div className="flex items-center justify-center gap-8 hidden md:flex">
              <button className="bg-blue-600 text-white px-4 py-1 rounded-md hover:bg-blue-700 transition">
                Login
              </button>
              <ToggleMode />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="relative md:hidden">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-black dark:text-white focus:outline-none text-xl"
              >
                ☰
              </button>

              {/* Mobile Menu */}
              {isOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 rounded-md dark:text-white bg-white dark:bg-[rgb(16,34,53)] shadow-lg px-4 py-4 space-y-3 z-50">
                  <NavLink
                    to="/"
                    onClick={() => setIsOpen(false)}
                    className={mobileLinkClass}
                  >
                    Home
                  </NavLink>
                  <NavLink
                    to="/features"
                    onClick={() => setIsOpen(false)}
                    className={mobileLinkClass}
                  >
                    Features
                  </NavLink>
                  <NavLink
                    to="/pricing"
                    onClick={() => setIsOpen(false)}
                    className={mobileLinkClass}
                  >
                    Pricing
                  </NavLink>
                  <NavLink
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className={mobileLinkClass}
                  >
                    Contact
                  </NavLink>
                  <button className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md">
                    Login
                  </button>
                </div>
              )}

              <ToggleMode />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
