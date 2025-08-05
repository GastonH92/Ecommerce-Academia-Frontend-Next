"use client";

import { useCart } from "../../../context/CartContext";
import { useUser } from "@clerk/nextjs";
import { api } from "../../../api/api";


export default function CheckoutButton() {
  const { cart } = useCart();
  // useUser provee { user, isLoaded, isSignedIn }
  const { user, isLoaded, isSignedIn } = useUser();

  // Esperamos a que Clerk cargue los datos de usuario
  if (!isLoaded) {
    return <button disabled className="px-4 py-2 rounded opacity-50">Cargando...</button>;
  }

  // Si no hay sesión iniciada, deshabilitamos
  if (!isSignedIn) {
    return (
      <button disabled className="px-4 py-2 rounded opacity-50">
        Iniciá sesión para comprar
      </button>
    );
  }

  // Extraemos el nombre completo o el email
  const userName = user.fullName || user.primaryEmailAddress?.emailAddress;

  const handleCheckout = async () => {
    if (!cart || cart.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }

    const payload = {
      userName,
      products: cart.map(item => ({
        productId: item.id,
        title:     item.title,
        price:     item.price,
        quantity:  item.quantity || 1,
      })),
    };

    try {
      const response = await api.createPreferenceMp(
        payload.products,
        userName
      );
      const init_point = response?.init_point || response?.initPoint;
      if (init_point) {
        window.location.href = init_point;
      } else {
        alert("No se pudo generar la preferencia de pago.");
      }
    } catch (err) {
      console.error("Error al iniciar el checkout:", err);
      alert("Ocurrió un error iniciando el pago.");
    }
  };

  return (
    <button
      onClick={handleCheckout}
      disabled={!cart || cart.length === 0}
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-50"
    >
      Finalizar compra
    </button>
  );
}
