import Link from 'next/link'

export default function AdminHome() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Panel de administración</h2>
      <p>Gestiona categorías y productos del kiosco.</p>
      <div className="flex gap-4">
        <Link href="/admin/categories" className="px-4 py-2 bg-blue-600 text-white rounded">Ir a Categorías</Link>
        <Link href="/admin/products" className="px-4 py-2 bg-blue-600 text-white rounded">Ir a Productos</Link>
      </div>
    </div>
  )
}
