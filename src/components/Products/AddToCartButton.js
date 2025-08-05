"use client";

import React, { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { useCart } from "../../../context/CartContext";
import { useCurrentUser } from "../../../context/UserContext";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const currentUser = useCurrentUser();

  const handleAdd = () => {
    if (!currentUser) {
      alert("Debés iniciar sesión para agregar productos al carrito.");
      return;
    }
    if (!product || (!product.id && !product._id)) {
      console.warn("Producto inválido para agregar al carrito:", product);
      return;
    }

    const productWithId = {
      ...product,
      id: product.id || product._id,
    };

    addToCart(productWithId);
    setAdded(true);

    // Reinicia estado después de 2 segundos
    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  return (
    <button
      onClick={handleAdd}
      disabled={added}
      className={`${
        added
          ? "bg-red-600 hover:bg-red-700"
          : "bg-red-600 hover:bg-red-700"
      } text-white px-4 py-2 rounded transition flex items-center gap-2 text-sm disabled:opacity-70`}
      aria-label={`Agregar ${product.name} al carrito`}
    >
      {added ? <Check className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
      {added ? "Agregado" : "Añadir al carrito"}
    </button>
  );
}
