import React from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const MobileFilterModal = ({
  showFilterModal,
  setShowFilterModal,
  openAccordions,
  toggleAccordion,
}) => {
  const categories = [
    { id: "all", name: "All Products" },
    { id: "shoes", name: "Shoes" },
    { id: "tshirt", name: "T-Shirts" },
    { id: "pants", name: "Pants" },
  ];

  if (!showFilterModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 lg:hidden">
      <div className="bg-white dark:bg-gray-800 rounded-lg w-full max-w-md p-4 max-h-screen overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <p className="font-semibold">Filters</p>
          <button
            onClick={() => setShowFilterModal(false)}
            className="text-gray-800 dark:text-gray-300"
          >
            <span className="text-xl">×</span>
          </button>
        </div>
        {/* Filterssssss */}
        <div className="space-y-4">
          <div>
            <button
              onClick={() => toggleAccordion("mobile-category")}
              className="w-full flex justify-between items-center py-3 text-gray-800 dark:text-gray-100"
            >
              <span>Categories</span>
              {openAccordions["mobile-category"] ? (
                <FaChevronUp />
              ) : (
                <FaChevronDown />
              )}
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openAccordions["mobile-category"] ? "max-h-96" : "max-h-0"
              }`}
            >
              <div className="pb-3 text-gray-700 dark:text-gray-300 flex flex-col gap-y-2">
                {categories.map((category) => (
                  <div key={category.id} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`mobile-category-${category.id}`}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                    />
                    <label
                      htmlFor={`mobile-category-${category.id}`}
                      className="mr-2 text-sm cursor-pointer"
                    >
                      {category.name}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between py-4 border-t border-gray-200 dark:border-gray-700">
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
            <span className="text-sm text-gray-800 dark:text-gray-100">
              Only Avalible Products
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileFilterModal;
