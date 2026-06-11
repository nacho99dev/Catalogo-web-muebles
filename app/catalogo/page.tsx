import Navbar from "@/components/navbar"
import { supabase } from "@/lib/supabase"

const imagenesEjemplo: Record<string, string> = {
  sillones: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
  sofas: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
  respaldos: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
  "pie-de-cama": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80",
}

export default async function Catalogo({ searchParams }: { searchParams: Promise<{ categoria?: string }> }) {
  const params = await searchParams
  const { data: categorias } = await supabase.from("categorias").select("*").order("orden")

  let query = supabase.from("productos").select("*, categorias(nombre, slug)").eq("activo", true)
  if (params.categoria) {
    const cat = categorias?.find((c) => c.slug === params.categoria)
    if (cat) query = query.eq("categoria_id", cat.id)
  }

  const { data: productos } = await query.order("creado_en", { ascending: false })

  return (
    <div className="min-h-screen w-full">
      <Navbar />
      <main className="w-full max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-semibold text-stone-800 mb-8">Catálogo</h1>

        {/* Filtros */}
        <div className="flex gap-3 mb-10 flex-wrap">
          <a href="/catalogo" className={`px-4 py-2 rounded-full text-sm border transition-colors ${!params.categoria ? "bg-stone-800 text-white border-stone-800" : "border-stone-300 text-stone-600 hover:bg-stone-100"}`}>
            Todos
          </a>
          {categorias?.map((cat) => (
            <a key={cat.id} href={`/catalogo?categoria=${cat.slug}`} className={`px-4 py-2 rounded-full text-sm border transition-colors ${params.categoria === cat.slug ? "bg-stone-800 text-white border-stone-800" : "border-stone-300 text-stone-600 hover:bg-stone-100"}`}>
              {cat.nombre}
            </a>
          ))}
        </div>

        {/* Grilla de productos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {productos?.map((producto) => {
            const slug = producto.categorias?.slug ?? "sillones"
            const imagen = imagenesEjemplo[slug] ?? imagenesEjemplo["sillones"]
            return (
              <div key={producto.id} className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:border-stone-400 hover:shadow-sm transition-all">
                <div className="h-56 overflow-hidden">
                  <img src={imagen} alt={producto.nombre} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-5">
                  <span className="text-xs text-stone-400 uppercase tracking-wide">{producto.categorias?.nombre}</span>
                  <h3 className="text-base font-medium text-stone-800 mt-1 mb-2">{producto.nombre}</h3>
                  <p className="text-sm text-stone-500 mb-4 line-clamp-2">{producto.descripcion}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-stone-800">${producto.precio?.toLocaleString("es-AR")}</span>
                    <a href={`https://wa.me/5491100000000?text=Hola, me interesa el ${producto.nombre}`} target="_blank" className="bg-stone-800 text-white text-xs px-4 py-2 rounded-full hover:bg-stone-700 transition-colors">
                      Consultar
                    </a>
                  </div>
                  {producto.colores_tapizados && (
                    <div className="flex gap-2 mt-3 flex-wrap">
                      {producto.colores_tapizados.map((color: string) => (
                        <span key={color} className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded-full">{color}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}