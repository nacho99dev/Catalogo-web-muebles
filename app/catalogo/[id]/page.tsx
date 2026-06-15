import Navbar from "@/components/navbar"
import { supabase } from "@/lib/supabase"
import { notFound } from "next/navigation"

const imagenesEjemplo: Record<string, string> = {
  sillones: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
  sofas: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
  respaldos: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
  "pie-de-cama": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80",
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { data: producto } = await supabase
    .from("productos")
    .select("nombre, descripcion")
    .eq("id", id)
    .single()

  return {
    title: `${producto?.nombre ?? "Producto"} | WB Tapizados`,
    description: producto?.descripcion ?? "Consultá este producto en WB Tapizados.",
  }
}
export default async function DetalleProducto({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const { data: producto } = await supabase
    .from("productos")
    .select("*, categorias(nombre, slug), fotos_productos(url, es_principal, orden)")
    .eq("id", id)
    .single()

  if (!producto) notFound()

  const fotos = producto.fotos_productos ?? []
  const fotoPrincipal = fotos.find((f: any) => f.es_principal)?.url ?? fotos[0]?.url ?? null
  const slug = producto.categorias?.slug ?? "sillones"
  const imagen = fotoPrincipal ?? imagenesEjemplo[slug]
  const tieneDimensiones = producto.ancho_cm || producto.alto_cm || producto.profundidad_cm

  return (
    <div className="min-h-screen w-full">
      <Navbar />
      <main className="w-full max-w-6xl mx-auto px-6 py-12 lg:px-8">
        <div className="flex items-center gap-2 text-sm text-stone-400 mb-8">
          <a href="/" className="hover:text-stone-600">Inicio</a>
          <span>/</span>
          <a href="/catalogo" className="hover:text-stone-600">Catálogo</a>
          <span>/</span>
          <a href={`/catalogo?categoria=${slug}`} className="hover:text-stone-600">{producto.categorias?.nombre}</a>
          <span>/</span>
          <span className="text-stone-600">{producto.nombre}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="flex flex-col gap-3">
            <div className="rounded-2xl overflow-hidden bg-stone-100 h-96">
              <img src={imagen} alt={producto.nombre} className="w-full h-full object-cover" />
            </div>
            {fotos.length > 1 && (
              <div className="flex gap-3">
                {fotos.map((f: any, i: number) => (
                  <div key={i} className="w-20 h-20 rounded-xl overflow-hidden border border-stone-200">
                    <img src={f.url} alt={`${producto.nombre} ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-col gap-5">
            <div>
              <span className="text-xs text-stone-400 uppercase tracking-widest">{producto.categorias?.nombre}</span>
              <h1 className="text-3xl font-semibold text-stone-800 mt-1">{producto.nombre}</h1>
            </div>
            <span className="text-3xl font-semibold text-stone-800">
              ${producto.precio?.toLocaleString("es-AR")}
            </span>
            {producto.descripcion && (
              <p className="text-stone-500 leading-relaxed">{producto.descripcion}</p>
            )}
            {producto.colores_tapizados?.length > 0 && (
              <div>
                <p className="text-sm font-medium text-stone-700 mb-2">Colores disponibles</p>
                <div className="flex gap-2 flex-wrap">
                  {producto.colores_tapizados.map((color: string) => (
                    <span key={color} className="text-sm bg-stone-100 text-stone-600 px-3 py-1 rounded-full">{color}</span>
                  ))}
                </div>
              </div>
            )}
            {tieneDimensiones && (
              <div>
                <p className="text-sm font-medium text-stone-700 mb-3">Dimensiones</p>
                <div className="grid grid-cols-3 gap-3">
                  {producto.ancho_cm && (
                    <div className="bg-stone-50 rounded-xl p-3 text-center">
                      <p className="text-lg font-medium text-stone-800">{producto.ancho_cm}</p>
                      <p className="text-xs text-stone-400 mt-1">Ancho (cm)</p>
                    </div>
                  )}
                  {producto.alto_cm && (
                    <div className="bg-stone-50 rounded-xl p-3 text-center">
                      <p className="text-lg font-medium text-stone-800">{producto.alto_cm}</p>
                      <p className="text-xs text-stone-400 mt-1">Alto (cm)</p>
                    </div>
                  )}
                  {producto.profundidad_cm && (
                    <div className="bg-stone-50 rounded-xl p-3 text-center">
                      <p className="text-lg font-medium text-stone-800">{producto.profundidad_cm}</p>
                      <p className="text-xs text-stone-400 mt-1">Prof. (cm)</p>
                    </div>
                  )}
                </div>
              </div>
            )}
            <div className="flex flex-col gap-3 mt-2">
             <a href={`https://wa.me/5492995303956?text=Hola, me interesa el ${producto.nombre}`} target="_blank" className="bg-[#1a2f5e] text-white text-center py-4 rounded-full font-medium hover:bg-[#0f1d3a] transition-colors">
                Consultar por WhatsApp
              </a>
              <a href="/catalogo" className="border border-stone-300 text-stone-600 text-center py-4 rounded-full text-sm hover:bg-stone-100 transition-colors">
                Ver más productos
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}