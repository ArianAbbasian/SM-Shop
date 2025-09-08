import React, { useState } from "react";
import { FaSort, FaFilter, FaSync } from "react-icons/fa";
import ProductCard from "./ProductCard";
import FilterSection from "./FilterSection";
import MobileFilterModal from "./MobileFilterModal";
import SortModal from "./SortModal";
import { useProductContext } from "../../../Contexts/ProductContext";

const Products = () => {
  const [showSortModal, setShowSortModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [sortOption, setSortOption] = useState("The Most Relevant");
  const [openAccordions, setOpenAccordions] = useState({});

  const { products, loading, error, refreshProducts } = useProductContext();

  const sortOptions = [
    "The Most Relevant",
    "Most Visited",
    "The Newest",
    "the Most Expensive",
    "Chosen",
    "Buyers' Suggestion",
    "Fastest shipping",
  ];

  const toggleAccordion = (id) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleRetry = () => {
    refreshProducts();
  };

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col justify-center items-center h-64 space-y-4">
          <div className="text-red-500 text-lg font-medium">Error: {error}</div>
          <button
            onClick={handleRetry}
            className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
          >
            <FaSync className="mr-2" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          <span className="ml-3">Loading products...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* ------------------------------ Filter Section ------------------------------*/}
      <div className="flex flex-col lg:flex-row">
        <FilterSection
          openAccordions={openAccordions}
          toggleAccordion={toggleAccordion}
        />

        <div className="lg:w-3/4">
          {/* MOBILE FILTERS */}
          <div className="flex lg:hidden items-center gap-x-2 mb-4">
            {/* SORT BTN */}
            <button
              onClick={() => setShowSortModal(true)}
              className="text-sm py-1.5 px-3 border border-gray-300 dark:border-gray-600 rounded-full flex items-center gap-x-1"
            >
              <FaSort className="w-4 h-4 text-gray-400" />
              <p>{sortOption}</p>
            </button>

            {/* FILTER BTN */}
            <button
              onClick={() => setShowFilterModal(true)}
              className="text-sm py-1.5 px-3 border border-gray-300 dark:border-gray-600 rounded-full flex items-center gap-x-1"
            >
              <FaFilter className="w-4 h-4 text-gray-400" />
              <p>Filter</p>
            </button>

            <span className="text-sm text-gray-400 mr-auto py-1.5 px-4">
              {products.length} products
            </span>
          </div>

          {/* TOP FILTER BOX */}
          <div className="hidden lg:flex items-center justify-between mb-6">
            <div className="flex items-center gap-x-5">
              <div className="flex items-center gap-x-2">
                <FaSort className="w-6 h-6 text-gray-400" />
                <h2 className="font-semibold text-gray-400">Sort by:</h2>
              </div>
              <ul className="flex items-center gap-x-4">
                <li className="text-blue-500 cursor-pointer transition-all rounded-lg px-1 py-1">
                  Most Popular
                </li>
                <li className="text-gray-400 cursor-pointer transition-all rounded-lg px-1 py-1">
                  Best Selling
                </li>
                <li className="text-gray-400 cursor-pointer transition-all rounded-lg px-1 py-1">
                  Price: Low to High
                </li>
                <li className="text-gray-400 cursor-pointer transition-all rounded-lg px-1 py-1">
                  Price: High to Low
                </li>
              </ul>
            </div>
            <span className="text-sm text-gray-400">
              {products.length} products
            </span>
          </div>

          {/* PRODUCTS */}
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {products.slice().reverse().map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Empty state */}
          {products.length === 0 && !loading && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="text-gray-400 text-lg mb-4">
                No products found
              </div>
              <button
                onClick={handleRetry}
                className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
              >
                <FaSync className="mr-2" />
                Refresh Products
              </button>
            </div>
          )}
        </div>
      </div>
      {/* Sort Modal */}
      <SortModal
        showSortModal={showSortModal}
        setShowSortModal={setShowSortModal}
        sortOptions={sortOptions}
        setSortOption={setSortOption}
      />
      {/* Filter Modal */}
      <MobileFilterModal
        showFilterModal={showFilterModal}
        setShowFilterModal={setShowFilterModal}
        openAccordions={openAccordions}
        toggleAccordion={toggleAccordion}
      />
    </div>
  );
};

export default Products;
