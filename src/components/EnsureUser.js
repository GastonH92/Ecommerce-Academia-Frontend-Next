'use client';
import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";

export default function EnsureUser() {
    const { user, isSignedIn } = useUser();
    
    const API_URL = process.env.NEXT_PUBLIC_API_URL;


    useEffect(() => {
        if (isSignedIn && user) {
          console.log("Enviando usuario al backend:", user.id);

            fetch(`${API_URL}/users/ensure-user`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ clerkId: user.id }),
              });
            }
          }, [isSignedIn, user]);
        
          return null;
        }