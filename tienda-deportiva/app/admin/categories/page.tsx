import { Category } from '@prisma/client'
import CategoryForm from '@/app/admin/components/CategoryForm'
import DeleteButton from '@/app/admin/components/DeleteButton'

async function fetchCategories(): Promise<Category[]> {
  const res = await fetch(`/api/categories`, { cache: 'no-store' })
  if (!res.ok) throw new Error('Error cargando categorías')
  return res.json()
}

export default async function CategoriesAdminPage() {
  const categories = await fetchCategories()

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Categorías</h2>
      <CategoryForm />
      <table className="min-w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Nombre</th>
            <th className="p-2 border">Slug</th>
            <th className="p-2 border">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {categories.map(c => (
            <tr key={c.id} className="odd:bg-white even:bg-gray-50">
              <td className="p-2 border">{c.id}</td>
              <td className="p-2 border">{c.name}</td>
              <td className="p-2 border">{c.slug}</td>
              <td className="p-2 border space-x-2">
                <DeleteButton endpoint={`/api/categories/${c.id}`} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
