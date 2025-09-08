import React, { useState } from "react";
import { useProductContext } from "../../Contexts/ProductContext";
import useModal from "../../Hooks/useModal";
import { useDarkMode } from "../../Hooks/useDarkMode";
import Modal from "../../Components/Admin Panel Components/Modal";
import ProductForm from "../../Components/Admin Panel Components/ProductForm";
import ProductsTable from "../../Components/Admin Panel Components/ProductsTable";
import DeleteConfirmation from "../../Components/Admin Panel Components/DeleteConfirmation";
import AdminHeader from "../../Components/Admin Panel Components/AdminHeader";
import useToast from "../../Hooks/useToast";
import Toast from "../../Components/Common/Toast";

const AdminPanel = () => {
  const { products, loading, error, setProducts, refreshProducts } =
    useProductContext();
  const { isDark, toggleDarkMode } = useDarkMode();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const addModal = useModal();
  const editModal = useModal();
  const deleteModal = useModal();
  const { toasts, addToast, removeToast } = useToast();

  const refreshData = async () => {
    try {
      setRefreshing(true); 
      await refreshProducts();
      addToast("Data refreshed successfully!", "success");
    } catch (error) {
      console.error("Error refreshing data:", error);
      addToast("Error refreshing data", "error");
    } finally {
      setRefreshing(false); 
    }
  };

  const handleAddProduct = (formData) => {
    const newProduct = {
      ...formData,
      id: Date.now(),
    };
    setProducts([...products, newProduct]);
    addModal.closeModal();
    addToast("Product added successfully!", "success");
  };

  const handleEditProduct = (formData) => {
    const updatedProducts = products.map((product) =>
      product.id === selectedProduct.id
        ? { ...product, ...formData, rating: product.rating }
        : product
    );
    setProducts(updatedProducts);
    editModal.closeModal();
    setSelectedProduct(null);
    addToast("Product updated successfully!", "success");
  };

  const handleDeleteProduct = () => {
    const updatedProducts = products.filter(
      (product) => product.id !== selectedProduct.id
    );
    setProducts(updatedProducts);
    deleteModal.closeModal();
    setSelectedProduct(null);
    addToast("Product deleted successfully!", "success");
  };

  const openEditModal = (product) => {
    setSelectedProduct(product);
    editModal.openModal();
  };

  const openDeleteModal = (product) => {
    setSelectedProduct(product);
    deleteModal.openModal();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        <span className="ml-3 text-gray-700 dark:text-gray-300">
          Loading products...
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-red-500 text-lg">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4">
      <div className="fixed top-4 right-4 z-50">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </div>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AdminHeader
          title="Admin Panel - Product Management"
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onRefresh={refreshData}
          onAddProduct={addModal.openModal}
          isDark={isDark}
          onToggleDarkMode={toggleDarkMode}
          showBackButton={true}
          refreshing={refreshing}
        />

        {/* Products Table */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <ProductsTable
            products={products}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
            searchTerm={searchTerm}
          />
        </div>

        {/* Modals */}
        <Modal
          isOpen={addModal.isOpen}
          onClose={addModal.closeModal}
          title="Add New Product"
          isDark={isDark}
        >
          <ProductForm
            onSubmit={handleAddProduct}
            onCancel={addModal.closeModal}
            submitText="Add Product"
            isDark={isDark}
          />
        </Modal>

        <Modal
          isOpen={editModal.isOpen}
          onClose={editModal.closeModal}
          title="Edit Product"
          isDark={isDark}
        >
          {selectedProduct && (
            <ProductForm
              product={selectedProduct}
              onSubmit={handleEditProduct}
              onCancel={editModal.closeModal}
              submitText="Update Product"
              isDark={isDark}
            />
          )}
        </Modal>

        <Modal
          isOpen={deleteModal.isOpen}
          onClose={deleteModal.closeModal}
          title="Delete Product"
          isDark={isDark}
        >
          {selectedProduct && (
            <DeleteConfirmation
              product={selectedProduct}
              onConfirm={handleDeleteProduct}
              onCancel={deleteModal.closeModal}
              isDark={isDark}
            />
          )}
        </Modal>
      </div>
    </div>
  );
};

export default AdminPanel;
