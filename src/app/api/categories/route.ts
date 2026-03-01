import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export const dynamic = 'force-dynamic'

export async function GET() {
    const categories = await prisma.category.findMany()
    return NextResponse.json(categories)
}

export async function POST(req: Request) {
    const session: any = await getServerSession(authOptions as any)

    if (session?.user?.role !== "ADMIN") {
        return new NextResponse("Unauthorized", { status: 401 })
    }

    const { name } = await req.json()
    const category = await prisma.category.create({
        data: { name }
    })

    return NextResponse.json(category)
}
