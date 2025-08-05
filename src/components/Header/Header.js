'use client'
import Image from 'next/image'
import React from 'react'
import HeaderCard from './HeaderCard'

const Header = () => {
  return (
    <section className="bg-gradient-to-r from-zinc-900 to-zinc-800 py-20 relative overflow-hidden">
     <div className="absolute inset-0 z-0 opacity-20">
    <Image
      src="/wmremove-transformed.jpeg"
      alt="Fondo"
       fill
      style={{ objectFit: 'cover', objectPosition: 'center' }}
      priority
    />
  </div>
    <div className="container mx-auto px-4 relative z-10">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl font-bold text-zinc-100 mb-6 tracking-tight">
            DOMINA EL
            <span className="text-red-500"> ESCENARIO</span>
          </h1>
          <p className="text-xl text-zinc-300 mb-8">
            Descubre nuestra colección de guitarras diseñadas para rockstars. Potencia, actitud y sonido que rompe
            límites.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#"
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition duration-300"
            >
              Explorar Guitarras
            </a>
            <a
              href="#"
              className="bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-semibold py-3 px-6 rounded-lg shadow-lg transition duration-300 flex items-center gap-2"
            >
              Ver Ofertas
            </a>
          </div>
        </div>
        
         
         <HeaderCard/>
          
        
      </div>
    </div>
  </section>
  )
}

export default Header