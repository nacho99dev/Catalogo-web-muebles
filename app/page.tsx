import Navbar from "@/components/navbar"
import { supabase } from "@/lib/supabase"

export default async function Home() {
  const { data: categorias } = await supabase.from("categorias").select("*").order("orden")

  return (
    <div className="min-h-screen w-full">
      <Navbar />

      {/* Hero con imagen */}
      <section className="w-full relative h-[520px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1600&q=80"
          alt="Sofá moderno en living"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-6 gap-6">
          <span className="text-white/80 text-sm tracking-widest uppercase">Diseño y confort para tu hogar</span>
          <h1 className="text-5xl font-semibold text-white leading-tight max-w-2xl">
            Sillones y sofás hechos para durar
          </h1>
          <p className="text-white/80 text-lg max-w-xl">
            Tapizados a medida, múltiples colores y entrega en toda la región.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="/catalogo" className="bg-white text-stone-800 px-6 py-3 rounded-full text-sm font-medium hover:bg-stone-100 transition-colors">
              Ver catálogo
            </a>
            <a href="#contacto" className="border border-white text-white px-6 py-3 rounded-full text-sm hover:bg-white/10 transition-colors">
              Contactarnos
            </a>
          </div>
        </div>
      </section>

      {/* Categorías */}
      <section className="w-full max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-semibold text-stone-800 mb-8">Nuestros productos</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categorias?.map((cat) => (
            <a key={cat.id} href={`/catalogo?categoria=${cat.slug}`} className="group bg-white border border-stone-200 rounded-2xl p-8 flex flex-col items-center gap-3 hover:border-stone-400 hover:shadow-sm transition-all">
              <div className="w-12 h-12 bg-stone-100 rounded-full group-hover:bg-stone-200 transition-colors" />
              <span className="text-sm font-medium text-stone-700">{cat.nombre}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="w-full bg-stone-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-semibold mb-3">¿Tenés alguna consulta?</h2>
            <p className="text-stone-400">Escribinos por WhatsApp y te respondemos a la brevedad.</p>
          </div>
          <a href="https://wa.me/5491100000000" target="_blank" className="bg-white text-stone-800 px-8 py-4 rounded-full font-medium hover:bg-stone-100 transition-colors whitespace-nowrap">
            Escribir por WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}