import { NextResponse } from 'next/server'
import { prisma } from '@/src/lib/prisma'

export const dynamic = 'force-dynamic'

// GET /api/categories/[id]
export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  if (Number.isNaN(id)) return NextResponse.json({ message: 'Invalid id' }, { status: 400 })

  try {
    const category = await prisma.category.findUnique({ where: { id } })
    if (!category) return NextResponse.json({ message: 'Category not found' }, { status: 404 })
    return NextResponse.json(category)
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching category' }, { status: 500 })
  }
}

// PUT /api/categories/[id]
export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  if (Number.isNaN(id)) return NextResponse.json({ message: 'Invalid id' }, { status: 400 })

  try {
    const body = await request.json()
    const { name, slug } = body ?? {}
    if ((name && typeof name !== 'string') || (slug && typeof slug !== 'string')) {
      return NextResponse.json({ message: 'Invalid payload' }, { status: 400 })
    }
    const updated = await prisma.category.update({
      where: { id },
      data: { ...(name !== undefined ? { name } : {}), ...(slug !== undefined ? { slug } : {}) },
    })
    return NextResponse.json(updated)
  } catch (error) {
    return NextResponse.json({ message: 'Error updating category' }, { status: 500 })
  }
}

// DELETE /api/categories/[id]
export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  if (Number.isNaN(id)) return NextResponse.json({ message: 'Invalid id' }, { status: 400 })

  try {
    // Prevent deleting category with products
    const count = await prisma.product.count({ where: { categoryId: id } })
    if (count > 0) {
      return NextResponse.json({ message: 'Cannot delete category with products' }, { status: 409 })
    }
    const deleted = await prisma.category.delete({ where: { id } })
    return NextResponse.json(deleted)
  } catch (error) {
    return NextResponse.json({ message: 'Error deleting category' }, { status: 500 })
  }
}
