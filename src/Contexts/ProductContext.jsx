import React, { createContext, useContext, useState, useEffect } from "react";

const ProductContext = createContext();

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProductContext must be used within a ProductProvider");
  }
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProductsFromAPI = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://fakestoreapi.com/products");

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();

      // Saving in to thelocalStorage
      localStorage.setItem(
        "products",
        JSON.stringify({
          data,
          timestamp: Date.now(),
        })
      );

      setProducts(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  const loadProductsFromStorage = () => {
    try {
      const storedProducts = localStorage.getItem("products");

      if (storedProducts) {
        const parsedData = JSON.parse(storedProducts);
        setProducts(parsedData.data || []);
        setError(null);
        setLoading(false);
      } else {
        // if local storage === null
        fetchProductsFromAPI();
      }
    } catch (err) {
      setError("Error loading products from localStorage");
      console.error("Error loading products:", err);
      fetchProductsFromAPI();
    }
  };

  useEffect(() => {
    // Load initial products
    loadProductsFromStorage();

    // Listen for storage changes
    const handleStorageChange = (e) => {
      if (e.key === "products") {
        loadProductsFromStorage();
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const updateProducts = (newProducts) => {
    try {
      localStorage.setItem(
        "products",
        JSON.stringify({
          data: newProducts,
          timestamp: Date.now(),
        })
      );
      setProducts(newProducts);

      // Trigger custom event for same-tab updates
      window.dispatchEvent(new Event("storage"));
    } catch (err) {
      setError("Error saving products to localStorage");
      console.error("Error saving products:", err);
    }
  };

  const refreshProducts = () => {
    fetchProductsFromAPI();
  };

  const value = {
    products,
    loading,
    error,
    setProducts: updateProducts,
    refreshProducts,
  };

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
};
