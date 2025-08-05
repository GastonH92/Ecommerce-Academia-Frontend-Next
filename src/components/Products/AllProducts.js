"use client"
import React, { useEffect, useState } from "react"
import ProductCard from "./ProductCard"
import { api } from "../../../api/api"

const AllProducts = () => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [category, setCategory] = useState("all")
  const [maxPrice, setMaxPrice] = useState(10000)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      const data = await api.getAllProducts()
      setProducts(data)
      setFilteredProducts(data)
      setLoading(false)
    }

    fetchData()
  }, [])

  useEffect(() => {
    const filtered = products.filter((p) => {
      const byCategory = category === "all" || p.category === category
      const byPrice = p.price <= maxPrice
      return byCategory && byPrice
    })

    setFilteredProducts(filtered)
  }, [category, maxPrice, products])

  const categories = [...new Set(products.map((p) => p.category))]

  return (
    <div id="product" className="min-h-screen bg-black text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Todos los Productos</h2>

        {/* Filtros */}
        <div className="flex flex-wrap gap-4 mb-2 items-center justify-between">
          <div>
            <label className="block text-sm mb-1">Categoría</label>
            <select
              className="bg-zinc-800 border border-zinc-700 text-white px-3 py-2 rounded"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">Todas</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1">Precio máximo: ${maxPrice}</label>
            <input
              type="range"
              min="0"
              max="10000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-48"
            />
          </div>
        </div>
        {/* Productos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12">
          {loading ? (
            <div className="col-span-full text-center text-gray-400">Cargando productos...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="col-span-full text-center text-gray-400">No se encontraron productos</div>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          )}</div>

      </div>
    </div>
  )
}

export default AllProducts
