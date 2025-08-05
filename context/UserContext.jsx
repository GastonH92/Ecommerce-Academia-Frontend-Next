"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";

const UserContext = createContext();

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const UserProvider = ({ children }) => {
  const { user } = useUser();
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    if (!user) {
      setCurrentUser(null); 
      return;
    }
    const fetchUser = async () => {
      if (!user) return;

      try {
        const res = await fetch(`${API_URL}/users/ensure-user`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ clerkId: user.id }),
        });

        const data = await res.json();
        setCurrentUser(data.user);
      } catch (err) {
        console.error("Error al obtener usuario desde backend:", err);
      }
      
    };

    fetchUser();
  }, [user]);

  return (
    <UserContext.Provider value={currentUser}>
      {children}
    </UserContext.Provider>
  );
};


export const useCurrentUser = () => useContext(UserContext);
