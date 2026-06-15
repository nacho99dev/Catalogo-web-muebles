import Navbar from "@/components/navbar"

export default function NotFound() {
  return (
    <div className="min-h-screen w-full">
      <Navbar />
      <main className="w-full max-w-6xl mx-auto px-6 lg:px-8 py-32 flex flex-col items-center text-center gap-6">
        <span className="text-8xl font-semibold text-[#e84c1e]">404</span>
        <h1 className="text-3xl font-semibold text-[#1a2f5e]">Página no encontrada</h1>
        <p className="text-[#1a2f5e]/60 max-w-md">La página que estás buscando no existe o fue movida. Podés volver al inicio o explorar nuestro catálogo.</p>
        <div className="flex gap-4 mt-4">
          <a href="/" className="bg-[#e84c1e] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#cc3f14] transition-colors">
            Volver al inicio
          </a>
          <a href="/catalogo" className="border border-[#e8d5c0] text-[#1a2f5e] px-6 py-3 rounded-full text-sm hover:bg-[#f5f0e8] transition-colors">
            Ver catálogo
          </a>
        </div>
      </main>
    </div>
  )
}