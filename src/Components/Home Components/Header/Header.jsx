import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaRegMoon,
  FaBars,
  FaTimes,
  FaUser,
  FaEnvelope,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import { IoCartOutline, IoSunnyOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { MdOutlineManageAccounts } from "react-icons/md";
import { useDarkMode } from "../../../Hooks/useDarkMode";
import NavBar from "../NavBar/NavBar";

export default function Header() {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDark, toggleDarkMode } = useDarkMode();

  return (
    <header className="bg-white dark:bg-gray-900 transition-colors duration-300 p-2 relative">
      {/* Desktop Header */}
      <div className="hidden lg:flex flex-col gap-y-4">
        {/* Top Row: Actions, Logo, Search */}
        <div className="flex justify-between items-center mb-2">
          {/* Action Buttons */}
          <div className="flex items-center gap-x-3">
            <button className="flex items-center justify-center p-2 bg-blue-600 text-white rounded-full relative hover:bg-blue-700 transition-all duration-300 dark:bg-blue-700 dark:hover:bg-blue-800">
              <IoCartOutline className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-600 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-xs items-center justify-center text-white">
                  2
                </span>
              </span>
            </button>

            <button
              onClick={toggleDarkMode}
              className="flex items-center justify-center p-2 border border-gray-300 dark:border-gray-600 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
              aria-label="Toggle dark mode"
            >
              {isDark ? (
                <IoSunnyOutline className="w-5 h-5 text-white" />
              ) : (
                <FaRegMoon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              )}
            </button>

            {/* Admin Pannel */}
            <div className="relative">
              <Link to="/panel">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center justify-center py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 dark:text-white"
                >
                  <div className="flex items-center gap-x-1">
                    <MdOutlineManageAccounts className="w-5 h-5" />
                    <p className="text-sm">Admin Panel</p>
                  </div>
                </button>
              </Link>

              {isUserMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-52 p-2 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg shadow-lg z-50">
                  <Link
                    to="/dashboard-orders"
                    className="flex items-center gap-x-2 py-2 px-3 rounded-lg hover:bg-blue-500 hover:text-white transition-all duration-300 mb-1 dark:text-gray-200 dark:hover:bg-blue-600"
                    onClick={() => setIsUserMenuOpen(false)}
                  >
                    <FaUser className="w-4 h-4" />
                    My Orders
                  </Link>
                  <Link
                    to="/dashboard-messages"
                    className="flex items-center gap-x-2 py-2 px-3 rounded-lg hover:bg-blue-500 hover:text-white transition-all duration-300 mb-1 dark:text-gray-200 dark:hover:bg-blue-600"
                    onClick={() => setIsUserMenuOpen(false)}
                  >
                    <FaEnvelope className="w-4 h-4" />
                    Messages
                  </Link>
                  <Link
                    to="/dashboard-account"
                    className="flex items-center gap-x-2 py-2 px-3 rounded-lg hover:bg-blue-500 hover:text-white transition-all duration-300 mb-1 dark:text-gray-200 dark:hover:bg-blue-600"
                    onClick={() => setIsUserMenuOpen(false)}
                  >
                    <FaCog className="w-4 h-4" />
                    User Information
                  </Link>
                  <button className="flex items-center gap-x-2 py-2 px-3 rounded-lg hover:bg-red-500 hover:text-white transition-all duration-300 w-full text-right dark:text-gray-200 dark:hover:bg-red-600">
                    <FaSignOutAlt className="w-4 h-4" />
                    Log Out
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* LOGO */}
          <div className="flex-shrink-0 absolute left-1/2 transform -translate-x-1/2">
            <Link to="/" className="flex flex-col items-center text-center">
              <span className="font-bold text-3xl xl:text-4xl flex items-center dark:text-white">
                <span className="text-blue-500 dark:text-blue-400">
                  Clothes
                </span>
                SHOP
              </span>
              <p className="font-medium text-gray-400 text-sm mt-1 dark:text-gray-300">
                Welcome To My Website
              </p>
            </Link>
          </div>

          {/* Search */}
          <div className="w-64 xl:w-[21.5rem] h-10 xl:h-[2.8rem] flex items-center gap-x-2 border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 p-1 rounded-full cursor-pointer focus-within:ring-2 focus-within:ring-blue-400 focus-within:border-transparent transition-all duration-300">
            <input
              placeholder="Search Here ..."
              type="text"
              className="bg-transparent outline-none text-sm w-full pl-3 placeholder-gray-500 dark:placeholder-gray-400 dark:text-white"
            />
            <div className="p-1.5 flex items-center justify-center text-white bg-blue-600 rounded-full dark:bg-blue-700">
              <CiSearch className="w-4 h-4 xl:w-5 xl:h-5" />
            </div>
          </div>
        </div>

        {/* NavBar Desktop */}
        <NavBar isMobile={false} />
      </div>

      {/* Mobile & Tablet Header */}
      <div className="flex lg:hidden justify-between items-center">
        <div className="flex items-center gap-x-2">
          <button className="flex items-center justify-center p-2 bg-blue-600 text-white rounded-full relative hover:bg-blue-700 transition-all duration-300 dark:bg-blue-700 dark:hover:bg-blue-800">
            <IoCartOutline className="w-5 h-5 md:w-6 md:h-6" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-600 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-xs items-center justify-center text-white">
                2
              </span>
            </span>
          </button>

          <button
            onClick={toggleDarkMode}
            className="flex items-center justify-center p-2 border border-gray-300 dark:border-gray-600 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
          >
            {isDark ? (
              <IoSunnyOutline className="w-5 h-5 text-white" />
            ) : (
              <FaRegMoon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            )}
          </button>

          {/* Admin Panel Button for Mobile & Tablet */}
          <Link to="/panel">
            <button className="flex items-center justify-center p-2 border border-gray-300 dark:border-gray-600 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 dark:text-white">
              <MdOutlineManageAccounts className="w-5 h-5" />
            </button>
          </Link>
        </div>

        <Link to="/" className="font-bold text-xl md:text-2xl dark:text-white">
          <span className="text-blue-500 dark:text-blue-400">Clothes</span>SHOP
        </Link>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex items-center justify-center p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
        >
          {isMobileMenuOpen ? (
            <FaTimes className="w-6 h-6 dark:text-white" />
          ) : (
            <FaBars className="w-6 h-6 dark:text-white" />
          )}
        </button>
      </div>

      {/* Mobile & Tablet Search */}
      <div className="lg:hidden mt-3 px-2">
        <div className="flex items-center gap-x-2 border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 p-2 rounded-full cursor-pointer focus-within:ring-2 focus-within:ring-blue-400 focus-within:border-transparent transition-all duration-300">
          <input
            placeholder="Search products..."
            type="text"
            className="bg-transparent outline-none text-sm w-full pl-2 placeholder-gray-500 dark:placeholder-gray-400 dark:text-white"
          />
          <div className="p-1.5 flex items-center justify-center text-white bg-blue-600 rounded-full dark:bg-blue-700">
            <CiSearch className="w-4 h-4 md:w-5 md:h-5" />
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Sidebar */}
      <div
        className={`fixed top-0 right-0 w-80 h-full bg-white dark:bg-gray-900 shadow-lg transform transition-transform duration-300 z-50 lg:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
          <p className="font-bold text-lg dark:text-white">Menu</p>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors dark:text-white"
          >
            <FaTimes className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-6 overflow-y-auto h-[calc(100%-4rem)]">
          {/* User Section */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-700 dark:text-gray-300">
              My Account
            </h3>
            <div className="space-y-2">
              <Link
                to="/dashboard-orders"
                className="flex items-center gap-x-2 py-2 px-3 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors dark:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <FaUser className="w-4 h-4" />
                My Orders
              </Link>
              <Link
                to="/dashboard-messages"
                className="flex items-center gap-x-2 py-2 px-3 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors dark:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <FaEnvelope className="w-4 h-4" />
                Messages
              </Link>
              <Link
                to="/dashboard-account"
                className="flex items-center gap-x-2 py-2 px-3 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors dark:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <FaCog className="w-4 h-4" />
                User Information
              </Link>

              {/* Admin Panel Link in Mobile Menu */}
              <Link
                to="/panel"
                className="flex items-center gap-x-2 py-2 px-3 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors dark:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <MdOutlineManageAccounts className="w-4 h-4" />
                Admin Panel
              </Link>

              <button className="flex items-center gap-x-2 py-2 px-3 rounded-lg hover:bg-red-100 dark:hover:bg-red-900 transition-colors w-full text-left dark:text-white">
                <FaSignOutAlt className="w-4 h-4" />
                Log Out
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Navigation
            </h3>
            <NavBar isMobile={true} />
          </div>
        </div>
      </div>

      {/* Backdrop for mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </header>
  );
}
