import Link from "next/link"

export default function Navbar() {
  return (
    <header className="w-full border-b border-[#e8d5c0] bg-[#f5f0e8] sticky top-0 z-50">
      <div className="w-full max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold tracking-tight text-[#1a2f5e]">
          WB Tapizados
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm text-[#1a2f5e]/70 hover:text-[#1a2f5e] transition-colors">Inicio</Link>
          <Link href="/catalogo" className="text-sm text-[#1a2f5e]/70 hover:text-[#1a2f5e] transition-colors">Catálogo</Link>
          <Link href="#contacto" className="text-sm text-[#1a2f5e]/70 hover:text-[#1a2f5e] transition-colors">Contacto</Link>
        </nav>
        <a href="https://wa.me/5492995303956" target="_blank" className="bg-[#e84c1e] text-white text-sm px-4 py-2 rounded-full hover:bg-[#cc3f14] transition-colors">
          Consultar
        </a>
      </div>
    </header>
  )
}