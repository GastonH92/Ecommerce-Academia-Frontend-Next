'use client'
import React from 'react'
import Link from 'next/link';
import { Guitar,  Heart, ShoppingCart } from 'lucide-react';
import { SignInNavButton } from './SignInNavButton';
import { SignedIn, UserButton } from "@clerk/nextjs";
import EnsureUser from '../EnsureUser';
import { useCurrentUser } from "../../../context/UserContext";
import { useCart } from '../../../context/CartContext';




export default function Navbar() {
  const user = useCurrentUser();

  const { cart, toggleCart } = useCart();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-zinc-800 sticky top-0 z-50 bg-zinc-900/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Guitar className="h-8 w-8 text-red-500" strokeWidth={2.5} />
              <span className="text-2xl font-bold text-red-500 tracking-wider">ROCK GUITARS</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-zinc-100 hover:text-red-500 transition-colors font-medium">
                Inicio
              </Link>
              <Link href="#product" className="text-zinc-400 hover:text-red-500 transition-colors font-medium">
                Productos
              </Link>
              
              
              <Link href="#" className="text-zinc-400 hover:text-red-500 transition-colors font-medium">
                Contacto
              </Link>
            </nav>
            <div className="flex items-center space-x-4">

            <div className="bg-zinc-900 p-4  flex justify-between items-center text-zinc-100 font-medium">
                  <div className="flex gap-4 items-center">
                    {user && (
                    <>
                      
                      {user.role === "admin" && (
                          <Link href="/dashboard" className=" px-3 py-1 rounded hover:bg-red-700 transition-colors ">
                          Panel de Administración
                          </Link>
                      )}
                      <span>{user.name}</span>
                    </>
                  )}
                </div>
                </div>
                    
                <SignInNavButton />
            <SignedIn>
            <UserButton/>
            </SignedIn>
            <EnsureUser />
                
              <button  size="icon" className="text-zinc-400 hover:text-red-500 hover:bg-zinc-800">
                <Heart className="h-5 w-5" />
                <span className="sr-only">Favoritos</span>
              </button>

              

              <button
                  onClick={toggleCart}
                  aria-label="Abrir carrito"
                  className="relative px-4 py-2 rounded hover:bg-zinc-800 transition"
                >
                  <ShoppingCart className="h-6 w-6 text-zinc-400 hover:text-red-500" />

                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full shadow">
                      {totalItems}
                    </span>
                  )}
                </button>
            </div>
          </div>
        </div>
      </header>
  )
}

