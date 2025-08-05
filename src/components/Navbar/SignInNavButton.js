'use client';

import { SignInButton, SignedOut } from '@clerk/nextjs';
import { LogIn } from 'lucide-react';

export function SignInNavButton() {
  return (
    <SignedOut>
      <SignInButton mode="modal" asChild>
        <button className="text-zinc-400 hover:text-red-500 hover:bg-zinc-800 p-2 rounded flex items-center gap-2">
          <LogIn className="h-5 w-5" />
          <span className="sr-only">Iniciar Sesión</span>
        </button>
      </SignInButton>
    </SignedOut>
  );
}