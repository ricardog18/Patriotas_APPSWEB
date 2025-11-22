import { NextResponse } from 'next/server'
import { prisma } from '@/src/lib/prisma'

export const dynamic = 'force-dynamic'

// GET /api/categories
export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { id: 'asc' },
    })
    return NextResponse.json(categories)
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching categories' }, { status: 500 })
  }
}

// POST /api/categories
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, slug } = body ?? {}

    if (!name || typeof name !== 'string' || !slug || typeof slug !== 'string') {
      return NextResponse.json({ message: 'Invalid payload: name and slug are required' }, { status: 400 })
    }

    const created = await prisma.category.create({
      data: { name, slug },
    })
    return NextResponse.json(created, { status: 201 })
  } catch (error) {
    return NextResponse.json({ message: 'Error creating category' }, { status: 500 })
  }
}
