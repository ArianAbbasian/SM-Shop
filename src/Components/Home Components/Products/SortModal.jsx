import React from "react";

const SortModal = ({
  showSortModal,
  setShowSortModal,
  sortOptions,
  setSortOption,
}) => {
  const handleOptionSelect = (option) => {
    setSortOption(option);
    setShowSortModal(false);
  };

  if (!showSortModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 lg:hidden">
      <div className="bg-white dark:bg-gray-800 rounded-lg w-full max-w-md p-4">
        <div className="flex justify-between items-center mb-4">
          <p className="font-semibold">Sort by</p>
          <button
            onClick={() => setShowSortModal(false)}
            className="text-gray-800 dark:text-gray-300"
          >
            <span className="text-xl">×</span>
          </button>
        </div>
        <ul className="divide-y divide-gray-300 dark:divide-gray-700">
          {sortOptions.map((option) => (
            <li
              key={option}
              className="py-3 text-center cursor-pointer"
              onClick={() => handleOptionSelect(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SortModal;
