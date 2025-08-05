import { Star } from "lucide-react";
import ProductDetailCarrusel from "./product-detail-carrusel";
import ProductQuantity from "./ProductQuantity";
import AddToCartButton from "./AddToCartButton";

export default function ProductDetail({ product }) {
  if (!product) {
    return <p className="text-center py-10 text-gray-700">Cargando producto...</p>;
  }

  return (
    <>
    

      <div className="pt-20 grid max-w-6xl mx-auto gap-10 md:grid-cols-2 bg-white p-6 rounded-lg shadow">
        {/* Carrusel de imágenes */}
        <ProductDetailCarrusel product={product} />

        {/* Detalle del producto */}
        <div className="space-y-6">
          {/* Título y precio */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
            <div className="flex items-center justify-between mt-4">
              {/* Reseñas */}
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating || 0)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500">(120 reseñas)</span>
              </div>

              {/* Precio */}
              <span className="text-3xl font-semibold text-gray-900">${product.price}</span>
            </div>
          </div>

          {/* Descripción */}
          <div>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          {/* Stock */}
          {product.stock !== undefined && (
            <p
              className={`text-sm font-medium ${
                product.stock <= 5
                  ? "text-red-600"
                  : product.stock <= 10
                  ? "text-yellow-600"
                  : "text-green-600"
              }`}
            >
              {product.stock <= 5
                ? "¡Últimas unidades disponibles!"
                : product.stock <= 10
                ? "Stock limitado"
                : "Stock disponible"}
            </p>
          )}

          {/* Selector de cantidad + acciones */}
          <div className="space-y-6 pt-4">
            <ProductQuantity max={product.stock} />

            <div className="flex gap-4">
            <button className="flex items-center justify-center gap-2 flex-1 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold transition">
              <AddToCartButton product={product} />
              </button>
              <button className="flex-1 h-14 border border-red-600 text-red-600 font-medium rounded-xl hover:bg-red-50 transition">
                Añadir a favoritos
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
