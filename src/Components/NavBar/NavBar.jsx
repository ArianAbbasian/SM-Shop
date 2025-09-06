import React, { useState } from "react";
import { CiLocationOn } from "react-icons/ci";
import { FaChevronDown } from "react-icons/fa";
import { useDarkMode } from "../../Hooks/useDarkMode";

export default function NavBar({ isMobile = false }) {
  const { isDark } = useDarkMode();
  const [activeSubmenu, setActiveSubmenu] = useState(null);

  const toggleSubmenu = (menuName) => {
    setActiveSubmenu(activeSubmenu === menuName ? null : menuName);
  };

  const menuClass = isMobile
    ? "flex flex-col gap-y-2"
    : "flex items-center gap-x-8";

  return (
    <nav
      className={`${
        isMobile
          ? `p-4 ${isDark ? "bg-gray-800" : "bg-white"} rounded-lg shadow-lg ${
              isDark ? "text-gray-200" : "text-gray-800"
            }`
          : `h-16 ${
              isDark ? "bg-gray-800 text-gray-200" : "bg-gray-900 text-gray-200"
            } rounded-full px-6 shadow-lg flex justify-between items-center`
      }`}
    >
      <ul className={menuClass}>
        {/* Main Page */}
        <li className={isMobile ? "" : "group relative"}>
          <a
            href="/"
            className={`flex flex-col items-center px-3 py-2 transition-all duration-300`}
          >
            <div className="flex items-center">Main Page</div>
            {!isMobile && (
              <span className="h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full mt-1"></span>
            )}
          </a>
        </li>

        {/* Categories */}
        <li className={isMobile ? "" : "group relative"}>
          <div className="flex flex-col items-center">
            <button
              onClick={() => toggleSubmenu("categories")}
              className={`flex items-center gap-x-1 px-3 py-2 transition-all duration-300`}
            >
              Categories{" "}
              <FaChevronDown
                className={`w-3 h-3 transition-transform duration-300 ${
                  activeSubmenu === "categories" ? "rotate-180" : ""
                }`}
              />
            </button>
            {!isMobile && (
              <span className="h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full mt-1"></span>
            )}
          </div>
          {(activeSubmenu === "categories" || !isMobile) && (
            <div
              className={`${
                isMobile
                  ? "flex flex-col pl-4 mt-1 gap-y-1"
                  : `absolute top-full left-0 mt-3 w-48 p-2 ${
                      isDark ? "bg-gray-700" : "bg-gray-800"
                    } rounded-lg shadow-lg z-50 opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-all duration-300`
              }`}
            >
              {["T-Shirts", "Dress", "Jeans", "Shoes"].map((item) => (
                <a
                  key={item}
                  href="/"
                  className={`block px-3 py-2 rounded-md ${
                    isDark
                      ? "text-gray-200 hover:bg-blue-600 hover:text-white"
                      : "text-gray-800 hover:bg-blue-600 hover:text-white" // تغییر این خط
                  } transition-colors duration-300`}
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </li>

        {/* Shop */}
        <li className={isMobile ? "" : "group relative"}>
          <a
            href="/"
            className={`flex flex-col items-center px-3 py-2 transition-all duration-300`}
          >
            <div className="flex items-center">Shop</div>
            {!isMobile && (
              <span className="h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full mt-1"></span>
            )}
          </a>
        </li>

        {/* WebLogs */}
        <li className={isMobile ? "" : "group relative"}>
          <a
            href="/"
            className={`flex flex-col items-center px-3 py-2 transition-all duration-300`}
          >
            <div className="flex items-center">WebLogs</div>
            {!isMobile && (
              <span className="h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full mt-1"></span>
            )}
          </a>
        </li>

        {/* More */}
        <li className={isMobile ? "" : "group relative"}>
          <div className="flex flex-col items-center">
            <button
              onClick={() => toggleSubmenu("more")}
              className={`flex items-center gap-x-1 px-3 py-2 transition-all duration-300`}
            >
              More{" "}
              <FaChevronDown
                className={`w-3 h-3 transition-transform duration-300 ${
                  activeSubmenu === "more" ? "rotate-180" : "" // تغییر این خط
                }`}
              />
            </button>
            {!isMobile && (
              <span className="h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full mt-1"></span>
            )}
          </div>
          {(activeSubmenu === "more" || !isMobile) && (
            <div
              className={`${
                isMobile
                  ? "flex flex-col pl-4 mt-1 gap-y-1"
                  : `absolute top-full right-0 mt-3 w-48 p-2 ${
                      isDark ? "bg-gray-700" : "bg-gray-800"
                    } rounded-lg shadow-lg z-50 opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-all duration-300`
              }`}
            >
              {["About Us", "FAQ", "Contact Us"].map((item) => (
                <a
                  key={item}
                  href="/"
                  className={`block px-3 py-2 rounded-md ${
                    isDark
                      ? "text-gray-200 hover:bg-blue-600 hover:text-white"
                      : "text-gray-800 hover:bg-blue-600 hover:text-white" // تغییر این خط
                  } transition-colors duration-300`}
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </li>
      </ul>

      {!isMobile && (
        <div className="relative">
          <button
            className={`flex items-center gap-x-2 px-4 py-2 rounded-lg transition-colors ${
              isDark
                ? "bg-gray-700 text-gray-200 hover:bg-gray-600"
                : "bg-gray-800 text-gray-200 hover:bg-gray-700"
            }`}
          >
            <p>Select your address</p>
            <CiLocationOn size={20} />
          </button>
        </div>
      )}
    </nav>
  );
}
