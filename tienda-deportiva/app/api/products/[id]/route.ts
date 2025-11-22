import { NextResponse } from 'next/server'
import { prisma } from '@/src/lib/prisma'

export const dynamic = 'force-dynamic'

// GET /api/products/[id]
export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  if (Number.isNaN(id)) return NextResponse.json({ message: 'Invalid id' }, { status: 400 })
  try {
    const product = await prisma.product.findUnique({ where: { id }, include: { category: true } })
    if (!product) return NextResponse.json({ message: 'Product not found' }, { status: 404 })
    return NextResponse.json(product)
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching product' }, { status: 500 })
  }
}

// PUT /api/products/[id]
export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  if (Number.isNaN(id)) return NextResponse.json({ message: 'Invalid id' }, { status: 400 })
  try {
    const body = await request.json()
    const { name, price, image, categoryId } = body ?? {}

    if ((name && typeof name !== 'string') || (price && (typeof price !== 'number' || price < 0)) || (image && typeof image !== 'string') || (categoryId && typeof categoryId !== 'number')) {
      return NextResponse.json({ message: 'Invalid payload' }, { status: 400 })
    }

    if (categoryId) {
      const exists = await prisma.category.findUnique({ where: { id: categoryId } })
      if (!exists) return NextResponse.json({ message: 'Category not found' }, { status: 404 })
    }

    const updated = await prisma.product.update({
      where: { id },
      data: {
        ...(name !== undefined ? { name } : {}),
        ...(price !== undefined ? { price } : {}),
        ...(image !== undefined ? { image } : {}),
        ...(categoryId !== undefined ? { categoryId } : {}),
      },
      include: { category: true },
    })
    return NextResponse.json(updated)
  } catch (error) {
    return NextResponse.json({ message: 'Error updating product' }, { status: 500 })
  }
}

// DELETE /api/products/[id]
export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  if (Number.isNaN(id)) return NextResponse.json({ message: 'Invalid id' }, { status: 400 })
  try {
    const deleted = await prisma.product.delete({ where: { id } })
    return NextResponse.json(deleted)
  } catch (error) {
    return NextResponse.json({ message: 'Error deleting product' }, { status: 500 })
  }
}
