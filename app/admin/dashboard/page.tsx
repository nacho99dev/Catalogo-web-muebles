"use client"
import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

type Producto = {
  id: string
  nombre: string
  precio: number
  activo: boolean
  categorias: { nombre: string } | null
}

export default function Dashboard() {
  const [productos, setProductos] = useState<Producto[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    checkAuth()
    fetchProductos()
  }, [])

  async function checkAuth() {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) router.push("/admin")
  }

  async function fetchProductos() {
  const { data } = await supabase
    .from("productos")
    .select("id, nombre, precio, activo, categorias(nombre)")
    .order("creado_en", { ascending: false })
  
  const productos = (data ?? []).map((p: any) => ({
    id: p.id,
    nombre: p.nombre,
    precio: p.precio,
    activo: p.activo,
    categorias: Array.isArray(p.categorias) ? p.categorias[0] ?? null : p.categorias,
  }))
  
  setProductos(productos)
  setLoading(false)
}

  async function toggleActivo(id: string, activo: boolean) {
    await supabase.from("productos").update({ activo: !activo }).eq("id", id)
    fetchProductos()
  }

  async function eliminar(id: string) {
    if (!confirm("¿Seguro que querés eliminar este producto?")) return
    await supabase.from("productos").delete().eq("id", id)
    fetchProductos()
  }

  async function cerrarSesion() {
    await supabase.auth.signOut()
    router.push("/admin")
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="bg-white border-b border-stone-200 px-6 py-4 flex items-center justify-between">
        <h1 className="font-semibold text-stone-800">Panel de administración</h1>
        <div className="flex gap-3">
          <button onClick={() => router.push("/admin/nuevo")} className="bg-stone-800 text-white text-sm px-4 py-2 rounded-full hover:bg-stone-700">
            + Nuevo producto
          </button>
          <button onClick={cerrarSesion} className="border border-stone-300 text-stone-600 text-sm px-4 py-2 rounded-full hover:bg-stone-100">
            Cerrar sesión
          </button>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-10">
        {loading ? (
          <p className="text-stone-500 text-sm">Cargando productos...</p>
        ) : (
          <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-stone-50 border-b border-stone-200">
                <tr>
                  <th className="text-left px-5 py-3 text-stone-500 font-medium">Producto</th>
                  <th className="text-left px-5 py-3 text-stone-500 font-medium">Categoría</th>
                  <th className="text-left px-5 py-3 text-stone-500 font-medium">Precio</th>
                  <th className="text-left px-5 py-3 text-stone-500 font-medium">Estado</th>
                  <th className="text-left px-5 py-3 text-stone-500 font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((p) => (
                  <tr key={p.id} className="border-b border-stone-100 last:border-0">
                    <td className="px-5 py-4 font-medium text-stone-800">{p.nombre}</td>
                    <td className="px-5 py-4 text-stone-500">{p.categorias?.nombre ?? "-"}</td>
                    <td className="px-5 py-4 text-stone-800">${p.precio?.toLocaleString("es-AR")}</td>
                    <td className="px-5 py-4">
                      <button onClick={() => toggleActivo(p.id, p.activo)} className={`text-xs px-3 py-1 rounded-full ${p.activo ? "bg-green-100 text-green-700" : "bg-stone-100 text-stone-500"}`}>
                        {p.activo ? "Activo" : "Inactivo"}
                      </button>
                    </td>
                    <td className="px-5 py-4 flex gap-2">
                      <button onClick={() => router.push(`/admin/editar/${p.id}`)} className="text-xs border border-stone-300 px-3 py-1 rounded-full hover:bg-stone-100">
                        Editar
                      </button>
                      <button onClick={() => eliminar(p.id)} className="text-xs border border-red-200 text-red-500 px-3 py-1 rounded-full hover:bg-red-50">
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}