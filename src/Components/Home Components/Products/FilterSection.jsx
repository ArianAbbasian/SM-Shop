import React from "react";
import { FaRocket, FaChevronDown, FaChevronUp } from "react-icons/fa";

const FilterSection = ({ openAccordions, toggleAccordion }) => {
  const categories = [
    { id: "all", name: "All Products" },
    { id: "shoes", name: "Shoes" },
    { id: "tshirt", name: "T-Shirts" },
    { id: "pants", name: "Pants" },
  ];

  return (
    <div className="hidden lg:block w-1/4 pr-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sticky top-4">
        <h2 className="font-bold text-lg mb-4 text-gray-800 dark:text-gray-100">
          Filters
        </h2>

        {/* Categories */}
        <div className="mb-6">
          <button
            onClick={() => toggleAccordion("category")}
            className="w-full flex justify-between items-center py-3 text-gray-800 dark:text-gray-100"
          >
            <span>Categories</span>
            {openAccordions["category"] ? <FaChevronUp /> : <FaChevronDown />}
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              openAccordions["category"] ? "max-h-96" : "max-h-0"
            }`}
          >
            <div className="pb-3 text-gray-700 dark:text-gray-300 flex flex-col gap-y-2">
              {categories.map((category) => (
                <div key={category.id} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id={`category-${category.id}`}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                  />
                  <label
                    htmlFor={`category-${category.id}`}
                    className="mr-2 text-sm cursor-pointer"
                  >
                    {category.name}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Only Avalible Products */}
        <div className="flex items-center justify-between py-4 border-t border-gray-200 dark:border-gray-700">
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
          </label>
          <span className="text-sm text-gray-800 dark:text-gray-100">
            Only Avalible Products
          </span>
        </div>

        {/* Shiping Today */}
        <div className="flex items-center justify-between py-4 border-t border-gray-200 dark:border-gray-700">
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
          </label>
          <span className="text-sm text-gray-800 dark:text-gray-100 flex items-center gap-x-2">
            <span className="w-5 h-5 bg-gray-300 rounded-full flex items-center justify-center">
              <FaRocket className="w-3 h-3 text-blue-500" />
            </span>
            Shiping Today
          </span>
        </div>
      </div>
    </div>
  );
};

export default FilterSection;
