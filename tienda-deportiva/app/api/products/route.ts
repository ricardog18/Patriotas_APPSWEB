import { NextResponse } from 'next/server'
import { prisma } from '@/src/lib/prisma'

export const dynamic = 'force-dynamic'

// GET /api/products
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: { category: true },
      orderBy: { id: 'asc' },
    })
    return NextResponse.json(products)
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching products' }, { status: 500 })
  }
}

// POST /api/products
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, price, image, categoryId } = body ?? {}
    if (!name || typeof name !== 'string' || typeof price !== 'number' || price < 0 || !image || typeof image !== 'string' || typeof categoryId !== 'number') {
      return NextResponse.json({ message: 'Invalid payload' }, { status: 400 })
    }
    // Ensure category exists
    const category = await prisma.category.findUnique({ where: { id: categoryId } })
    if (!category) return NextResponse.json({ message: 'Category not found' }, { status: 404 })

    const created = await prisma.product.create({
      data: { name, price, image, categoryId },
      include: { category: true },
    })
    return NextResponse.json(created, { status: 201 })
  } catch (error) {
    return NextResponse.json({ message: 'Error creating product' }, { status: 500 })
  }
}
