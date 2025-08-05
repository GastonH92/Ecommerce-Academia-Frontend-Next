"use client";

import { useCart } from "../../../context/CartContext";


export default function ClearCartButton() {
  const { clearCart } = useCart();

  return (
    <button
      onClick={() => {
        if (window.confirm("¿Estás seguro que querés vaciar el carrito?")) {
          clearCart();
        }
      }}
      className="p-2 bg-red-600 text-white rounded hover:bg-red-700"
    >
      Vaciar Carrito
    </button>
  );
}
