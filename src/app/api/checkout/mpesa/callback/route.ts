import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
    const data = await req.json();
    const { Body } = data;

    if (!Body.stkCallback) {
        return NextResponse.json({ message: "Invalid callback" }, { status: 400 });
    }

    const { MerchantRequestID, CheckoutRequestID, ResultCode, ResultDesc, CallbackMetadata } = Body.stkCallback;

    const transaction = await prisma.transaction.findFirst({
        where: {
            merchantRequestID: MerchantRequestID,
            checkoutRequestID: CheckoutRequestID
        }
    });

    if (!transaction) {
        return NextResponse.json({ message: "Transaction not found" }, { status: 404 });
    }

    if (ResultCode === 0) {
        // Success
        const receipt = CallbackMetadata.Item.find((item: any) => item.Name === "MpesaReceiptNumber")?.Value;

        await prisma.$transaction([
            prisma.transaction.update({
                where: { id: transaction.id },
                data: {
                    status: "COMPLETED",
                    mpesaReceiptNumber: receipt
                }
            }),
            prisma.order.update({
                where: { id: transaction.orderId },
                data: { status: "COMPLETED" }
            })
        ]);
    } else {
        // Failure
        await prisma.$transaction([
            prisma.transaction.update({
                where: { id: transaction.id },
                data: { status: "FAILED" }
            }),
            prisma.order.update({
                where: { id: transaction.orderId },
                data: { status: "CANCELLED" }
            })
        ]);
    }

    return NextResponse.json({ message: "Callback processed" });
}
