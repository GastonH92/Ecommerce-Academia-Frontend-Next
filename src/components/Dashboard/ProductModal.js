import React, { useState, useEffect } from "react";

const ProductModal = ({ isOpen, onClose, onSubmit, product }) => {
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    featured: false,
  });

  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title || "",
        description: product.description || "",
        price: product.price || "",
        stock: product.stock || "",
        category: product.category || "",
        featured: product.featured || false,
      });
      setImages([]); 
    } else {
      setFormData({
        title: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        featured: false,
      });
      setImages([]);
    }
  }, [product, isOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      images,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg relative text-gray-900">
        <h2 className="text-xl font-semibold mb-4">
          {product ? "Editar producto" : "Agregar nuevo producto"}
        </h2>
        <form onSubmit={handleSubmit}>
          <input
            name="title"
            type="text"
            placeholder="Nombre del producto"
            className="w-full mb-3 px-3 py-2 border rounded text-gray-900 placeholder-gray-700"
            value={formData.title}
            onChange={handleChange}
            required
          />
          <input
            name="description"
            type="text"
            placeholder="Descripción del producto"
            className="w-full mb-3 px-3 py-2 border rounded text-gray-900 placeholder-gray-700"
            value={formData.description}
            onChange={handleChange}
            required
          />
          <input
            name="price"
            type="number"
            placeholder="Precio"
            className="w-full mb-3 px-3 py-2 border rounded text-gray-900 placeholder-gray-700"
            value={formData.price}
            onChange={handleChange}
            required
          />
          <input
            name="stock"
            type="number"
            placeholder="Stock"
            className="w-full mb-3 px-3 py-2 border rounded text-gray-900 placeholder-gray-700"
            value={formData.stock}
            onChange={handleChange}
            min={0}
            required
          />

          <label htmlFor="category" className="block mb-1 font-medium">
            Categoría
          </label>
          <select
            name="category"
            id="category"
            className="w-full mb-4 px-3 py-2 border rounded text-gray-900"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Seleccione una categoría</option>
            <option value="Guitarras Electricas">Guitarras Electricas</option>
            <option value="Guitarras Acusticas">Guitarras Acusticas</option>
            <option value="Bajos">Bajos</option>
            <option value="Accesorios">Accesorios</option>
          </select>

          <label className="block mb-1 font-medium text-gray-900">
            Imágenes (puede subir varias)
          </label>
          <input
            name="images"
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageChange}
            className="w-full mb-4 text-gray-900"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 text-gray-900"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Guardar
            </button>
          </div>
        </form>

        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-700 hover:text-gray-900"
          aria-label="Cerrar modal"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default ProductModal;
