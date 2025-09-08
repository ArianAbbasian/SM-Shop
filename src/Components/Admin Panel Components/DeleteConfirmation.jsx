import React from "react";

const DeleteConfirmation = ({
  product,
  onConfirm,
  onCancel,
  isDark = false
}) => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h3 className={`text-lg font-semibold ${isDark ? "text-red-400" : "text-red-600"} mb-2`}>
          Confirm Deletion
        </h3>
        <p className={isDark ? "text-gray-300" : "text-gray-700"}>
          Are you sure you want to delete this product? This action cannot be undone.
        </p>
      </div>

      <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg mb-6">
        <h4 className={`font-medium mb-2 ${isDark ? "text-gray-200" : "text-gray-800"}`}>
          Product Details:
        </h4>
        <div className="flex items-start space-x-4">
          <img
            src={product.image}
            alt={product.title}
            className="w-16 h-16 object-cover rounded border"
          />
          <div className="flex-1">
            <p className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>
              {product.title}
            </p>
            <p className={isDark ? "text-gray-300" : "text-gray-600"}>
              Category: {product.category}
            </p>
            <p className={isDark ? "text-gray-300" : "text-gray-600"}>
              Price: ${product.price}
            </p>
            <p className={isDark ? "text-gray-300" : "text-gray-600"}>
              ID: {product.id}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <button
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
        >
          Delete Product
        </button>
      </div>
    </div>
  );
};

export default DeleteConfirmation;