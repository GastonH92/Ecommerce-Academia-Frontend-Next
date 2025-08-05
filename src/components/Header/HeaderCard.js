import Image from 'next/image'
import React from 'react'

const HeaderCard = () => {
  return (
    <div className="relative group w-fit mx-auto p-1">
    <div className="absolute -inset-1 bg-gradient-to-r from-red-500 to-purple-600 rounded-xl blur-lg opacity-70 group-hover:opacity-100 transition duration-700 animate-pulse z-0"></div>
  
    <div className="relative z-10 rounded-xl overflow-hidden shadow-2xl border border-white/10">
      <Image
        src="/LPSSP300WHCH1_front.png"
        alt="Guitarra destacada"
        width={600}
        height={500}
        className="rounded-xl transition-transform duration-300 group-hover:scale-105 drop-shadow-xl"
      />
    </div>
  </div>
  )
}

export default HeaderCard