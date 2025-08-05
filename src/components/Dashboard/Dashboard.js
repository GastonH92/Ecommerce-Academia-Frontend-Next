'use client';
import React, { useState, useEffect } from "react";
import Link from "next/link";
import ProductModal from "./ProductModal";
import ProductList from "./ProductList";
import { api } from '../../../api/api'; 
const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await api.getAllProducts();
      if (data) setProducts(data);
    };
    fetchProducts();
  }, []);

  const openModal = () => {
    setProductToEdit(null);
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setProductToEdit(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setProductToEdit(null);
  };

  const handleSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("price", data.price);
      formData.append("category", data.category);
      formData.append("featured", data.featured ? "true" : "false");
      formData.append("stock", data.stock);
  
      if (data.images && data.images.length > 0) {
        data.images.forEach((file) => {
          formData.append("images", file);
        });
      }
  
      let res;
      if (productToEdit) {
        res = await api.editProduct(formData, productToEdit._id);
      } else {
        res = await api.postProduct(formData);
      }
  
      const updatedProduct = res.product || res;
  
      if (updatedProduct && (res.status === 201 || res.status === 200 || updatedProduct._id)) {
        alert(`Producto ${productToEdit ? "actualizado" : "creado"} con éxito`);
        closeModal();
  
        if (!productToEdit) {
          setProducts((prev) => [...prev, updatedProduct]);
        } else {
          setProducts((prev) =>
            prev.map((p) => (p._id === productToEdit._id ? updatedProduct : p))
          );
        }
      } else {
        console.error("Error al guardar producto:", res);
      }
    } catch (error) {
      console.error("Error en handleSubmit:", error);
    }
  };
  

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Gestión de Productos</h1>
          <p className="text-gray-400">Administra el inventario de tu tienda</p>
        </div>
        <div className="flex gap-4">
            <Link
              href="/"
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition"
            >
              Inicio
            </Link>

            <button
              onClick={openModal}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
            >
              Agregar Producto
            </button>
          </div>
      </header>

      <section className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-1">Productos</h3>
        <p className="text-sm text-gray-500 mb-4">Lista completa de productos en tu inventario</p>
        <ProductList products={products} setProducts={setProducts} onEdit={openEditModal} />
      </section>

      <ProductModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        product={productToEdit}
      />
    </div>
  );
};

export default Dashboard;
