import React, { useState, useEffect } from "react";

const ProductForm = ({
  product,
  onSubmit,
  onCancel,
  submitText = "Submit",
  isDark = false,
}) => {
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title || "",
        price: product.price || "",
        description: product.description || "",
        category: product.category || "",
        image: product.image || "",
      });
    }
  }, [product]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = "Price must be greater than 0";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!formData.category.trim()) {
      newErrors.category = "Category is required";
    }

    if (!formData.image.trim()) {
      newErrors.image = "Image URL is required";
    } else if (!isValidUrl(formData.image)) {
      newErrors.image = "Please enter a valid URL";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const productData = {
      title: formData.title.trim(),
      price: parseFloat(formData.price),
      description: formData.description.trim(),
      category: formData.category.trim(),
      image: formData.image.trim(),
      rating: {
        rate: Math.random() * 5,
        count: Math.floor(Math.random() * 1000),
      },
    };

    onSubmit(productData);
  };

  const inputClasses = `w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
    isDark
      ? "bg-gray-700 border-gray-600 text-white"
      : "bg-white border-gray-300 text-gray-900"
  }`;

  const labelClasses = `block text-sm font-medium mb-1 ${
    isDark ? "text-gray-300" : "text-gray-700"
  }`;

  const errorClasses = "text-red-500 text-xs mt-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="title" className={labelClasses}>
          Title *
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`${inputClasses} ${errors.title ? "border-red-500" : ""}`}
          placeholder="Enter product title"
        />
        {errors.title && <p className={errorClasses}>{errors.title}</p>}
      </div>

      <div>
        <label htmlFor="price" className={labelClasses}>
          Price *
        </label>
        <input
          type="number"
          id="price"
          name="price"
          step="0.01"
          min="0"
          value={formData.price}
          onChange={handleChange}
          className={`${inputClasses} ${errors.price ? "border-red-500" : ""}`}
          placeholder="Enter price"
        />
        {errors.price && <p className={errorClasses}>{errors.price}</p>}
      </div>

      <div>
        <label htmlFor="description" className={labelClasses}>
          Description *
        </label>
        <textarea
          id="description"
          name="description"
          rows="3"
          value={formData.description}
          onChange={handleChange}
          className={`${inputClasses} ${
            errors.description ? "border-red-500" : ""
          }`}
          placeholder="Enter product description"
        />
        {errors.description && (
          <p className={errorClasses}>{errors.description}</p>
        )}
      </div>

      <div>
        <label htmlFor="category" className={labelClasses}>
          Category *
        </label>
        <input
          type="text"
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          className={`${inputClasses} ${
            errors.category ? "border-red-500" : ""
          }`}
          placeholder="Enter category"
        />
        {errors.category && <p className={errorClasses}>{errors.category}</p>}
      </div>

      <div>
        <label htmlFor="image" className={labelClasses}>
          Image URL *
        </label>
        <input
          type="url"
          id="image"
          name="image"
          value={formData.image}
          onChange={handleChange}
          className={`${inputClasses} ${errors.image ? "border-red-500" : ""}`}
          placeholder="https://example.com/image.jpg"
        />
        {errors.image && <p className={errorClasses}>{errors.image}</p>}

        {formData.image && !errors.image && (
          <div className="mt-2">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Image Preview:
            </p>
            <img
              src={formData.image}
              alt="Preview"
              className="w-20 h-20 object-cover rounded border"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          </div>
        )}
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          {submitText}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
