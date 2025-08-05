"use client";

import { useCurrentUser } from "../../context/UserContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AdminGuard({ children }) {
  const user = useCurrentUser();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(null); 
  useEffect(() => {
    if (!user) return; 

    if (user.role !== "admin") {
      router.replace("/"); 
    } else {
      setAuthorized(true);
    }
  }, [user]);

  if (authorized === null) {
    return <p className="text-center mt-10 text-white">Cargando…</p>;
  }

  return children;
}
