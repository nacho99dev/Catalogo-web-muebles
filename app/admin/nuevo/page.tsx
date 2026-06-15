"use client"
import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

type Categoria = { id: string; nombre: string }

export default function NuevoProducto() {
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [nombre, setNombre] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [precio, setPrecio] = useState("")
  const [categoriaId, setCategoriaId] = useState("")
  const [colores, setColores] = useState("")
  const [ancho, setAncho] = useState("")
  const [alto, setAlto] = useState("")
  const [profundidad, setProfundidad] = useState("")
  const [foto, setFoto] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  useEffect(() => {
    checkAuth()
    supabase.from("categorias").select("id, nombre").order("orden").then(({ data }) => setCategorias(data ?? []))
  }, [])

  async function checkAuth() {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) router.push("/admin")
  }

  async function handleGuardar() {
    if (!nombre || !categoriaId || !precio) {
      setError("Nombre, categoría y precio son obligatorios")
      return
    }
    setLoading(true)
    setError("")

    let fotoUrl = null

    if (foto) {
      const ext = foto.name.split(".").pop()
      const path = `${Date.now()}.${ext}`
      const { error: uploadError } = await supabase.storage.from("fotos-productos").upload(path, foto)
      if (uploadError) {
        setError("Error al subir la foto")
        setLoading(false)
        return
      }
      const { data: urlData } = supabase.storage.from("fotos-productos").getPublicUrl(path)
      fotoUrl = urlData.publicUrl
    }

    const { error: insertError } = await supabase.from("productos").insert({
      nombre,
      descripcion,
      precio: parseFloat(precio),
      categoria_id: categoriaId,
      colores_tapizados: colores ? colores.split(",").map((c) => c.trim()) : [],
      ancho_cm: ancho ? parseInt(ancho) : null,
      alto_cm: alto ? parseInt(alto) : null,
      profundidad_cm: profundidad ? parseInt(profundidad) : null,
      activo: true,
    })

    if (insertError) {
      setError("Error al guardar el producto")
      setLoading(false)
      return
    }

    if (fotoUrl) {
      const { data: prod } = await supabase.from("productos").select("id").eq("nombre", nombre).single()
      if (prod) {
        await supabase.from("fotos_productos").insert({ producto_id: prod.id, url: fotoUrl, es_principal: true, orden: 0 })
      }
    }

    router.push("/admin/dashboard")
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="bg-white border-b border-stone-200 px-6 py-4 flex items-center gap-4">
        <button onClick={() => router.push("/admin/dashboard")} className="text-stone-500 hover:text-stone-800 text-sm">← Volver</button>
        <h1 className="font-semibold text-stone-800">Nuevo producto</h1>
      </header>
      <main className="max-w-2xl mx-auto px-6 py-10">
        <div className="bg-white border border-stone-200 rounded-2xl p-8 flex flex-col gap-5">
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div>
            <label className="text-sm text-stone-600 mb-1 block">Nombre *</label>
            <input value={nombre} onChange={(e) => setNombre(e.target.value)} className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-stone-400" placeholder="Sillón Relax Premium" />
          </div>
          <div>
            <label className="text-sm text-stone-600 mb-1 block">Categoría *</label>
            <select value={categoriaId} onChange={(e) => setCategoriaId(e.target.value)} className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-stone-400">
              <option value="">Seleccioná una categoría</option>
              {categorias.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm text-stone-600 mb-1 block">Descripción</label>
            <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-stone-400 resize-none" rows={3} placeholder="Descripción del producto..." />
          </div>
          <div>
            <label className="text-sm text-stone-600 mb-1 block">Precio *</label>
            <input type="number" value={precio} onChange={(e) => setPrecio(e.target.value)} className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-stone-400" placeholder="85000" />
          </div>
          <div>
            <label className="text-sm text-stone-600 mb-1 block">Colores / tapizados <span className="text-stone-400">(separados por coma)</span></label>
            <input value={colores} onChange={(e) => setColores(e.target.value)} className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-stone-400" placeholder="Gris, Beige, Negro" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-sm text-stone-600 mb-1 block">Ancho (cm)</label>
              <input type="number" value={ancho} onChange={(e) => setAncho(e.target.value)} className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-stone-400" />
            </div>
            <div>
              <label className="text-sm text-stone-600 mb-1 block">Alto (cm)</label>
              <input type="number" value={alto} onChange={(e) => setAlto(e.target.value)} className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-stone-400" />
            </div>
            <div>
              <label className="text-sm text-stone-600 mb-1 block">Profundidad (cm)</label>
              <input type="number" value={profundidad} onChange={(e) => setProfundidad(e.target.value)} className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-stone-400" />
            </div>
          </div>
          <div>
            <label className="text-sm text-stone-600 mb-1 block">Foto del producto</label>
            <input type="file" accept="image/*" onChange={(e) => setFoto(e.target.files?.[0] ?? null)} className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm" />
          </div>
          <button onClick={handleGuardar} disabled={loading} className="bg-stone-800 text-white py-3 rounded-lg text-sm hover:bg-stone-700 transition-colors disabled:opacity-50">
            {loading ? "Guardando..." : "Guardar producto"}
          </button>
        </div>
      </main>
    </div>
  )
}