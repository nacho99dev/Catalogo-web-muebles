import Navbar from "@/components/navbar"
import { supabase } from "@/lib/supabase"

const imagenesCategoria: Record<string, string> = {
  sillones: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
  sofas: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
  respaldos: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
  "pie-de-cama": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80",
}

export default async function Home() {
  const { data: categorias } = await supabase.from("categorias").select("*").order("orden")

  return (
    <div className="min-h-screen w-full">
      <Navbar />

      {/* Hero */}
      <section className="w-full relative h-[540px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1600&q=80"
          alt="Sofá moderno en living"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1a2f5e]/60 flex flex-col items-center justify-center text-center px-6 gap-6">
          <span className="text-white/70 text-sm tracking-widest uppercase">Diseño y confort para tu hogar</span>
          <h1 className="text-5xl font-semibold text-white leading-tight max-w-2xl">
            Sillones y sofás hechos para durar
          </h1>
          <p className="text-white/80 text-lg max-w-xl">
            Tapizados a medida, múltiples colores y entrega en toda la región.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="/catalogo" className="bg-[#e84c1e] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#cc3f14] transition-colors">
              Ver catálogo
            </a>
            <a href="#contacto" className="border border-white text-white px-6 py-3 rounded-full text-sm hover:bg-white/10 transition-colors">
              Contactarnos
            </a>
          </div>
        </div>
      </section>

      {/* Categorías */}
      <section className="w-full max-w-6xl mx-auto px-6 lg:px-8 py-20">
        <h2 className="text-2xl font-semibold text-[#1a2f5e] mb-8">Nuestros productos</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categorias?.map((cat) => {
            const imagen = imagenesCategoria[cat.slug] ?? imagenesCategoria["sillones"]
            return (
              <a key={cat.id} href={`/catalogo?categoria=${cat.slug}`} className="group bg-white border border-[#e8d5c0] rounded-2xl overflow-hidden hover:border-[#e84c1e] hover:shadow-md transition-all">
                <div className="h-40 overflow-hidden">
                  <img src={imagen} alt={cat.nombre} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#1a2f5e]">{cat.nombre}</span>
                  <span className="text-[#e84c1e] text-xs">Ver →</span>
                </div>
              </a>
            )
          })}
        </div>
      </section>

      {/* Características */}
      <section className="w-full bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 bg-[#e84c1e]/10 rounded-full flex items-center justify-center">
                <span className="text-[#e84c1e] text-lg">✦</span>
              </div>
              <h3 className="font-semibold text-[#1a2f5e]">Tapizados a medida</h3>
              <p className="text-sm text-[#1a2f5e]/60 leading-relaxed">Elegí el color y tela que mejor se adapte a tu espacio. Trabajamos con los mejores materiales.</p>
            </div>
            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 bg-[#e84c1e]/10 rounded-full flex items-center justify-center">
                <span className="text-[#e84c1e] text-lg">✦</span>
              </div>
              <h3 className="font-semibold text-[#1a2f5e]">Entrega en la región</h3>
              <p className="text-sm text-[#1a2f5e]/60 leading-relaxed">Entregamos en toda la región. Coordinamos el día y horario que mejor te convenga.</p>
            </div>
            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 bg-[#e84c1e]/10 rounded-full flex items-center justify-center">
                <span className="text-[#e84c1e] text-lg">✦</span>
              </div>
              <h3 className="font-semibold text-[#1a2f5e]">Calidad garantizada</h3>
              <p className="text-sm text-[#1a2f5e]/60 leading-relaxed">Todos nuestros productos están fabricados con materiales de primera calidad para que duren años.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="w-full bg-[#1a2f5e] text-white py-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-semibold mb-3">¿Tenés alguna consulta?</h2>
            <p className="text-white/60">Escribinos por WhatsApp y te respondemos a la brevedad.</p>
          </div>
          <a href="https://wa.me/5492995303956" target="_blank" className="bg-[#e84c1e] text-white px-8 py-4 rounded-full font-medium hover:bg-[#cc3f14] transition-colors whitespace-nowrap">
            Escribir por WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}