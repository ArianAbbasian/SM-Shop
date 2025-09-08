import React from "react";
import { FaSearch, FaSync, FaPlus } from "react-icons/fa";
import { FaRegMoon } from "react-icons/fa";
import { IoSunnyOutline, IoChevronBackSharp } from "react-icons/io5";
import { Link } from "react-router-dom";

const AdminHeader = ({
  title = "Admin Panel - Product Management",
  searchTerm,
  onSearchChange,
  onRefresh,
  onAddProduct,
  isDark,
  onToggleDarkMode,
  showBackButton = true,
  refreshing = false,
}) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 md:p-6 mb-6">
      {/* Mobile Warning */}
      <div className="lg:hidden bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-md mb-4">
        <p className="text-sm font-medium">
          Please Use Desktop for Better Experience
        </p>
      </div>

      <div className="flex gap-5 mb-4">
        {showBackButton && (
          <Link to="/" className="bg-blue-500 flex items-center rounded-lg">
            <IoChevronBackSharp className="text-white size-9" />
          </Link>
        )}
        <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">
          {/* text */}
          <span className="lg:hidden">Admin Panel</span>
          <span className="hidden lg:inline">{title}</span>
        </h1>
      </div>

      {/* Main Content - Different layout for mobile vs desktop/tablet */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Search - Full Width on Mobile, Flexible on Desktop */}
        <div className="w-full lg:flex-1">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search products..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-700 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        </div>

        {/* Action Buttons - Stacked on Mobile, Row on Desktop/Tablet */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="flex items-center justify-center p-2 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 w-full sm:w-auto"
            aria-label="Toggle dark mode"
          >
            {isDark ? (
              <IoSunnyOutline className="w-5 h-5 text-white" />
            ) : (
              <FaRegMoon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            )}
          </button>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <button
              onClick={onRefresh}
              disabled={refreshing}
              className={`flex items-center justify-center px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors w-full sm:w-auto ${
                refreshing ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <FaSync className={`mr-2 ${refreshing ? "animate-spin" : ""}`} />
              {refreshing ? "Refreshing..." : "Refresh"}
            </button>

            <button
              onClick={onAddProduct}
              className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors w-full sm:w-auto"
            >
              <FaPlus className="mr-2" />
              Add Product
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHeader;
