import { Product, Category } from '@prisma/client'
import ProductForm from '@/app/admin/components/ProductForm'
import DeleteButton from '@/app/admin/components/DeleteButton'

async function fetchProducts(): Promise<(Product & { category: Category })[]> {
  const res = await fetch(`/api/products`, { cache: 'no-store' })
  if (!res.ok) throw new Error('Error cargando productos')
  return res.json()
}

export default async function ProductsAdminPage() {
  const products = await fetchProducts()

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Productos</h2>
      <ProductForm />
      <table className="min-w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Nombre</th>
            <th className="p-2 border">Precio</th>
            <th className="p-2 border">Categoría</th>
            <th className="p-2 border">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id} className="odd:bg-white even:bg-gray-50">
              <td className="p-2 border">{p.id}</td>
              <td className="p-2 border">{p.name}</td>
              <td className="p-2 border">{p.price.toFixed(2)}</td>
              <td className="p-2 border">{p.category.name}</td>
              <td className="p-2 border space-x-2">
                <DeleteButton endpoint={`/api/products/${p.id}`} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
