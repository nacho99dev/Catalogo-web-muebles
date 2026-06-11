import Link from "next/link"

export default function Navbar() {
  return (
    <header className="w-full border-b border-stone-200 bg-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold text-stone-800">
          Tu Mueblería
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm text-stone-600 hover:text-stone-900">Inicio</Link>
          <Link href="/catalogo" className="text-sm text-stone-600 hover:text-stone-900">Catálogo</Link>
          <Link href="#contacto" className="text-sm text-stone-600 hover:text-stone-900">Contacto</Link>
        </nav>
        <a href="https://wa.me/5491100000000" target="_blank" className="bg-stone-800 text-white text-sm px-4 py-2 rounded-full hover:bg-stone-700">
          Consultar
        </a>
      </div>
    </header>
  )
}