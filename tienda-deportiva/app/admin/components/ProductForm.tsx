"use client"
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Category } from '@prisma/client'

export default function ProductForm() {
  const router = useRouter()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [name, setName] = useState('')
  const [price, setPrice] = useState<string>('')
  const [image, setImage] = useState('')
  const [categoryId, setCategoryId] = useState<string>('')

  useEffect(() => {
    (async () => {
      const res = await fetch('/api/categories', { cache: 'no-store' })
      if (res.ok) {
        const data = await res.json()
        setCategories(data)
      }
    })()
  }, [])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const payload = {
        name,
        price: Number(price),
        image,
        categoryId: Number(categoryId),
      }
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('No se pudo crear el producto')
      setName('')
      setPrice('')
      setImage('')
      setCategoryId('')
      router.refresh()
    } catch (err: any) {
      setError(err.message ?? 'Error inesperado')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-wrap gap-3 items-end">
      <div>
        <label className="block text-sm">Nombre</label>
        <input className="border p-2 rounded min-w-64" value={name} onChange={e => setName(e.target.value)} required />
      </div>
      <div>
        <label className="block text-sm">Precio</label>
        <input type="number" step="0.01" className="border p-2 rounded min-w-40" value={price} onChange={e => setPrice(e.target.value)} required />
      </div>
      <div>
        <label className="block text-sm">Imagen (URL)</label>
        <input className="border p-2 rounded min-w-64" value={image} onChange={e => setImage(e.target.value)} required />
      </div>
      <div>
        <label className="block text-sm">Categoría</label>
        <select className="border p-2 rounded min-w-48" value={categoryId} onChange={e => setCategoryId(e.target.value)} required>
          <option value="">Selecciona…</option>
          {categories.map(c => (
            <option key={c.id} value={String(c.id)}>{c.name}</option>
          ))}
        </select>
      </div>
      <button disabled={loading} className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50" type="submit">
        {loading ? 'Guardando…' : 'Crear producto'}
      </button>
      {error && <p className="text-red-600 text-sm">{error}</p>}
    </form>
  )
}
