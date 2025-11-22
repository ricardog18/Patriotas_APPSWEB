import Link from 'next/link'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      <aside className="w-60 border-r bg-gray-50 p-4 space-y-3">
        <h1 className="text-xl font-semibold">Administración</h1>
        <nav className="flex flex-col gap-2">
          <Link className="text-blue-600 hover:underline" href="/admin">Inicio</Link>
          <Link className="text-blue-600 hover:underline" href="/admin/categories">Categorías</Link>
          <Link className="text-blue-600 hover:underline" href="/admin/products">Productos</Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  )
}
