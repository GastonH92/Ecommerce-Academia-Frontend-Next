"use client";

import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import CartQuantity from "./CartQuantity";
import RemoveFromCartButton from "./RemoveFromCartButton";
import ClearCartButton from "./ClearCartButton";
import { useCart } from "../../../context/CartContext";
import CheckoutButton from "./CheckoutButton";

export default function CartModalContent() {
  const { cart, closeCart } = useCart();

  return (
    <div className="fixed inset-0 bg-black/60 z-[9999] flex justify-end">
      <div className="w-80 bg-white text-gray-800 h-full p-4 overflow-y-auto shadow-2xl border-l border-gray-300">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="flex gap-2 text-xl font-bold">
            <ShoppingCart className="w-5 h-5" /> Tu carrito
          </h2>
          <button
            onClick={closeCart}
            className="text-2xl font-bold text-gray-500 hover:text-red-600 transition"
            aria-label="Cerrar carrito"
          >
            ×
          </button>
        </div>

        {/* Contenido del carrito */}
        {cart.length === 0 ? (
          <p className="text-gray-600">El carrito está vacío.</p>
        ) : (
          <>
            <ul className="space-y-4">
              {cart.map((product) => (
                <li key={product._id} className="flex gap-3 border-b pb-2">
                  {product.images?.[0] && (
                    <Image
                      src={product.images[0].secure_url || "/no-image.png"}
                      alt={product.title}
                      width={64}
                      height={64}
                      className="rounded object-cover"
                    />
                  )}

                  <div className="flex-1">
                    <p className="font-semibold text-sm">{product.title}</p>
                    <p className="text-xs text-gray-600">Cantidad: {product.quantity}</p>
                    <p className="text-sm font-medium text-gray-800">
                      ${product.price * product.quantity}
                    </p>
                    <CartQuantity product={product} />
                    <RemoveFromCartButton productId={product._id} />
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <p className="font-semibold text-lg">
                Total: $
                {cart.reduce((total, product) => total + product.price  * product.quantity, 0)}
              </p>
              </div>

              <div className="mt-4">
                <CheckoutButton />
              </div>



            <div className="mt-4">
              <ClearCartButton />
            </div>
           

          </>
        )}
      </div>
    </div>
  );
}
