"use client"
import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <header className="w-full border-b border-[#e8d5c0] bg-[#f5f0e8] sticky top-0 z-50">
      <div className="w-full max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold tracking-tight text-[#1a2f5e]">
          WB Tapizados
        </Link>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm text-[#1a2f5e]/70 hover:text-[#1a2f5e] transition-colors">Inicio</Link>
          <Link href="/catalogo" className="text-sm text-[#1a2f5e]/70 hover:text-[#1a2f5e] transition-colors">Catálogo</Link>
          <Link href="#contacto" className="text-sm text-[#1a2f5e]/70 hover:text-[#1a2f5e] transition-colors">Contacto</Link>
        </nav>
        <a href="https://wa.me/5492995303956" target="_blank" className="hidden md:block bg-[#e84c1e] text-white text-sm px-4 py-2 rounded-full hover:bg-[#cc3f14] transition-colors">
          Consultar
        </a>

        {/* Botón hamburguesa */}
        <button onClick={() => setMenuAbierto(!menuAbierto)} className="md:hidden flex flex-col gap-1.5 p-2" aria-label="Menú">
          <span className={`block w-6 h-0.5 bg-[#1a2f5e] transition-all duration-300 ${menuAbierto ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-[#1a2f5e] transition-all duration-300 ${menuAbierto ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-[#1a2f5e] transition-all duration-300 ${menuAbierto ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Menú mobile */}
      {menuAbierto && (
        <div className="md:hidden bg-[#f5f0e8] border-t border-[#e8d5c0] px-6 py-4 flex flex-col gap-4">
          <Link href="/" onClick={() => setMenuAbierto(false)} className="text-sm text-[#1a2f5e]/70 hover:text-[#1a2f5e]">Inicio</Link>
          <Link href="/catalogo" onClick={() => setMenuAbierto(false)} className="text-sm text-[#1a2f5e]/70 hover:text-[#1a2f5e]">Catálogo</Link>
          <Link href="#contacto" onClick={() => setMenuAbierto(false)} className="text-sm text-[#1a2f5e]/70 hover:text-[#1a2f5e]">Contacto</Link>
          <a href="https://wa.me/5492995303956" target="_blank" className="bg-[#e84c1e] text-white text-sm px-4 py-2 rounded-full text-center hover:bg-[#cc3f14] transition-colors">
            Consultar
          </a>
        </div>
      )}
    </header>
  )
}