"use client"
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function CategoryForm() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, slug }),
      })
      if (!res.ok) throw new Error('No se pudo crear la categoría')
      setName('')
      setSlug('')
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
        <label className="block text-sm">Slug</label>
        <input className="border p-2 rounded min-w-64" value={slug} onChange={e => setSlug(e.target.value)} required />
      </div>
      <button disabled={loading} className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50" type="submit">
        {loading ? 'Guardando…' : 'Crear categoría'}
      </button>
      {error && <p className="text-red-600 text-sm">{error}</p>}
    </form>
  )
}
