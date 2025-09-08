import React, { useState, useEffect } from "react";
import { FaHeart, FaShoppingCart, FaStar, FaRocket } from "react-icons/fa";

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [hasFastDelivery, setHasFastDelivery] = useState(false);

  useEffect(() => {
    if (product.price > 50) {
      setDiscountPercent(Math.floor(Math.random() * 30) + 10);
    }

    // Product has fast ship ? yes : no
    setHasFastDelivery(Math.random() > 0.5);
  }, [product.price]);

  const getProductImages = (imageUrl) => {
    return [imageUrl, imageUrl];
  };

  const images = getProductImages(product.image);

  // Price Calculator by discount
  const discountedPrice =
    product.price > 50
      ? (product.price * (1 - discountPercent / 100)).toFixed(2)
      : product.price;

  return (
    <div
      className="product-card group bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden relative transition-all duration-300 hover:shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* product header */}
      <div className="product-card_header absolute top-3 left-3 right-3 z-10 flex justify-between items-center">
        <div className="flex items-center gap-x-2">
          <div className="tooltip-container relative">
            <button className="rounded-full p-1.5 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <FaShoppingCart className="w-4 h-4 text-blue-500" />
            </button>
            <div className="tooltip absolute top-full left-0 mt-1 hidden group-hover:block bg-gray-800 text-white text-xs py-1 px-2 rounded">
              Add to Cart
            </div>
          </div>
          <div className="tooltip-container relative">
            <button className="rounded-full p-1.5 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <FaHeart className="w-4 h-4 text-red-600" />
            </button>
            <div className="tooltip absolute top-full left-0 mt-1 hidden group-hover:block bg-gray-800 text-white text-xs py-1 px-2 rounded">
              Add to Favorites
            </div>
          </div>
        </div>
        {/* badge offer */}
        {product.price > 50 && (
          <span className="product-card_badge bg-red-500 text-white text-xs font-bold py-1 px-2 rounded">
            {discountPercent}% OFF
          </span>
        )}
      </div>

      {/* product image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={images[0]}
          alt={product.title}
          className={`w-full h-full object-contain transition-opacity duration-300 ${
            isHovered ? "opacity-0" : "opacity-100"
          }`}
        />
        <img
          src={images[1]}
          alt={product.title}
          className={`w-full h-full object-contain absolute top-0 left-0 transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* product footer */}
      <div className="p-4 space-y-2">
        <a
          href="/"
          className="product-card_link text-sm text-gray-800 dark:text-gray-200 line-clamp-2 hover:text-blue-600 dark:hover:text-blue-400"
        >
          {product.title}
        </a>

        {/* Rate and Price */}
        <div className="product-card_price-wrapper flex justify-between items-center">
          {/* RATE */}
          <div className="product-card_rate flex flex-col items-start">
            {/* Shipping Fast */}
            {hasFastDelivery && (
              <span className="flex items-center gap-x-1 text-blue-500 text-xs mb-1">
                <FaRocket className="w-3 h-3" />
                Fast Delivery
              </span>
            )}
            <span className="text-gray-400 flex items-center gap-x-1 text-sm">
              <span>{product.rating?.rate || 4.5}</span>
              <FaStar className="w-3 h-3 text-yellow-400" />
            </span>
          </div>

          {/* Price */}
          <div className="product-card_price flex flex-col items-end">
            {product.price > 50 && (
              <del className="text-gray-400 text-xs flex items-center">
                ${product.price.toFixed(2)}
              </del>
            )}
            <div className="flex items-center">
              <p className="text-gray-800 dark:text-gray-100 font-bold text-lg">
                ${discountedPrice}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
