import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";

export const dynamic = 'force-dynamic'

export async function GET(req: Request, { params }: { params: Promise<{ bookId: string }> }) {
    const session: any = await getServerSession(authOptions as any);
    if (!session) return new NextResponse("Unauthorized", { status: 401 });

    const { bookId } = await params;

    // 1. Verify that the user has purchased the book
    const order = await prisma.order.findFirst({
        where: {
            userId: session.user.id,
            status: "COMPLETED",
            items: {
                some: {
                    bookId: bookId
                }
            }
        },
        include: {
            items: {
                where: { bookId: bookId },
                include: { book: true }
            }
        }
    });

    if (!order || !order.items[0]?.book) {
        return new NextResponse("Forbidden", { status: 403 });
    }

    const book = order.items[0].book;

    // 2. Return the PDF file
    return NextResponse.redirect(new URL(book.pdfUrl, req.url));
}
