"use client";

import { Minus, Plus } from "lucide-react";
import { useCart } from "../../../context/CartContext";

export default function CartQuantity({ product}) {
  const { increaseQuantity, decreaseQuantity } = useCart();

  const quantity = product?.quantity ?? 1;

  return (
    <div className="flex items-center gap-2 mt-2 bg-gray-100 p-1 rounded w-fit">
      <button
        onClick={() => decreaseQuantity(product._id)}
        disabled={quantity <= 1}
        className="p-1 bg-gray-300 hover:bg-gray-400 text-black rounded disabled:opacity-50"
      >
        <Minus className="w-4 h-4" />
      </button>

      <span className="text-sm font-medium w-6 text-center">{quantity}</span>

      <button
        onClick={() => increaseQuantity(product._id)}
        disabled={quantity >= product.stock}
        className="p-1 bg-gray-300 hover:bg-gray-400 text-black rounded disabled:opacity-50"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
}
