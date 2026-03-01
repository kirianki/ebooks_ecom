import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";
import { initiateStkPush } from "@/lib/mpesa";

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
    const session: any = await getServerSession(authOptions as any);
    if (!session) return new NextResponse("Unauthorized", { status: 401 });

    const { phoneNumber, cartItems, total } = await req.json();

    // 1. Create Order
    const order = await prisma.order.create({
        data: {
            userId: session.user.id,
            total: total,
            status: "PENDING",
            items: {
                create: cartItems.map((item: any) => ({
                    bookId: item.id,
                    quantity: item.quantity,
                    price: item.price
                }))
            }
        }
    });

    // 2. Initiate M-Pesa STK Push
    try {
        const mpesaResponse = await initiateStkPush(phoneNumber, total, order.id);

        if (mpesaResponse.ResponseCode === "0") {
            // 3. Create Pending Transaction
            await prisma.transaction.create({
                data: {
                    orderId: order.id,
                    merchantRequestID: mpesaResponse.MerchantRequestID,
                    checkoutRequestID: mpesaResponse.CheckoutRequestID,
                    amount: total,
                    phoneNumber: phoneNumber,
                    status: "PENDING"
                }
            });

            return NextResponse.json({ success: true, orderId: order.id });
        } else {
            return NextResponse.json({ success: false, error: mpesaResponse.CustomerMessage }, { status: 400 });
        }
    } catch (error) {
        console.error("M-Pesa Error:", error);
        return NextResponse.json({ success: false, error: "Payment initiation failed" }, { status: 500 });
    }
}
