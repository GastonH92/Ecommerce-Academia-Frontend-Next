"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../../context/CartContext";
import { useCurrentUser } from "../../../context/UserContext";
import CartModalContent from "./CartModalContent";



export default function CartModal() {
  const router = useRouter();
  const currentUser = useCurrentUser();
  const { isCartOpen, closeCart } = useCart();

  useEffect(() => {
    if (!currentUser && isCartOpen) {
      alert("Debés iniciar sesión para ver el carrito.");
      closeCart();
      router.push("/");
    }
  }, [currentUser, isCartOpen, closeCart, router]);

  if (!isCartOpen || !currentUser) return null;

  return <CartModalContent />;
}
