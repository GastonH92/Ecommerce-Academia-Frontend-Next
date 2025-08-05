"use client";

import { Trash2 } from "lucide-react";
import { useCart } from "../../../context/CartContext";

export default function RemoveFromCartButton({ productId }) {
  const { removeFromCart } = useCart();

  return (
    <button
      onClick={() => {if (window.confirm("¿Estás seguro de que querés eliminar este producto del carrito?")) {
        removeFromCart(productId);}
        }}
      className="p-2 rounded hover:bg-red-100 text-red-600"
      
    >
      <Trash2 className="w-5 h-5" />
    </button>
  );
}
