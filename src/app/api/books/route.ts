import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const categoryId = searchParams.get('category')
    const search = searchParams.get('search')

    const where: any = {}
    if (categoryId) {
        where.categoryId = categoryId
    }
    if (search) {
        where.title = {
            contains: search,
            mode: 'insensitive'
        }
    }

    const books = await prisma.book.findMany({
        where,
        include: { category: true }
    })
    return NextResponse.json(books)
}

export async function POST(req: Request) {
    const session: any = await getServerSession(authOptions)

    if (session?.user?.role !== "ADMIN") {
        return new NextResponse("Unauthorized", { status: 401 })
    }

    const data = await req.json()
    const book = await prisma.book.create({
        data: {
            title: data.title,
            description: data.description,
            price: parseFloat(data.price),
            coverImage: data.coverImage,
            pdfUrl: data.pdfUrl,
            categoryId: data.categoryId,
        }
    })

    return NextResponse.json(book)
}
