'use client';
import React, { useState } from 'react';
import { Search } from 'lucide-react';

export default function ProductList({ products, setProducts, onEdit }) {
  const [search, setSearch] = useState('');

  const filtered = products.filter(
    (p) => p?.title?.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/delete/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setProducts(products.filter((p) => p._id !== id));
      } else {
        console.error('Error al eliminar producto');
      }
    } catch (error) {
      console.error('Error en eliminar producto:', error);
    }
  };

  return (
    <div className="p-6">
      <div className="relative w-full max-w-md mb-6">
        <input
          type="text"
          placeholder="Buscar productos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
        />
        <Search className="absolute left-3 top-2.5 text-gray-900" size={20} />
      </div>

      <table className="w-full border-collapse border text-left text-gray-900">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">Nombre</th>
            <th className="border px-4 py-2">Precio</th>
            <th className="border px-4 py-2">Categoría</th>
            <th className="border px-4 py-2">Stock</th>
            <th className="border px-4 py-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length > 0 ? (
            filtered.map((product) => (
              <tr key={product._id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{product.title}</td>
                <td className="border px-4 py-2">${product.price}</td>
                <td className="border px-4 py-2">{product.category}</td>
                <td className="border px-4 py-2">
                  {product.stock}
                  <p
                    className={
                      product.stock <= 5
                        ? 'text-red-600 font-semibold'
                        : product.stock <= 10
                        ? 'text-yellow-600 font-semibold'
                        : 'text-green-600 font-semibold'
                    }
                  >
                    {product.stock <= 5
                      ? 'Quedan muy pocas unidades'
                      : product.stock <= 10
                      ? 'Quedan poquitas unidades'
                      : 'Hay un buen stock'}
                  </p>
                </td>
                <td className="border px-4 py-2 space-x-2">
                  <button
                    className="text-blue-500 hover:underline"
                    onClick={() => onEdit(product)}
                    aria-label={`Editar ${product.title}`}
                  >
                    Editar
                  </button>
                  <button
                    className="text-red-500 hover:underline"
                    onClick={() => handleDelete(product._id)}
                    aria-label={`Eliminar ${product.title}`}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center py-4 text-gray-500">
                No se encontraron productos.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
