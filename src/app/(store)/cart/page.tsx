"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { Trash2, Plus, Minus, ArrowLeft, CreditCard, Phone, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function CartPage() {
    const [phoneNumber, setPhoneNumber] = useState("");
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    // Demo cart state (in a real app, this would come from a context or state manager)
    const cartItems = [
        { id: '1', title: 'The Reading Dragon', price: 9.99, quantity: 1 },
    ];

    const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <div className="bg-amber-50 min-h-screen py-12">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl font-black text-amber-900 mb-12">Your Magic Bag</h1>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Cart Items */}
                    <div className="lg:w-2/3">
                        <div className="bg-white rounded-3xl shadow-sm border border-amber-100 overflow-hidden">
                            {cartItems.map((item) => (
                                <div key={item.id} className="p-8 border-b border-amber-50 flex items-center gap-8 hover:bg-amber-50/50 transition-colors">
                                    <div className="w-24 h-32 bg-amber-100 rounded-xl flex-shrink-0"></div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-amber-900 mb-2">{item.title}</h3>
                                        <p className="text-orange-600 font-bold">${item.price.toFixed(2)}</p>
                                    </div>
                                    <div className="flex items-center gap-4 bg-white border border-amber-200 rounded-xl p-1">
                                        <button className="p-2 hover:bg-amber-50 rounded-lg text-amber-600"><Minus className="h-4 w-4" /></button>
                                        <span className="font-bold text-amber-900 px-2">{item.quantity}</span>
                                        <button className="p-2 hover:bg-amber-50 rounded-lg text-amber-600"><Plus className="h-4 w-4" /></button>
                                    </div>
                                    <button className="text-red-400 hover:text-red-600 transition">
                                        <Trash2 className="h-6 w-6" />
                                    </button>
                                </div>
                            ))}

                            {cartItems.length === 0 && (
                                <div className="p-20 text-center">
                                    <p className="text-amber-700 text-xl font-medium mb-8">Your bag is empty! Let's find some magic.</p>
                                    <Link href="/" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition">
                                        Go to Library
                                    </Link>
                                </div>
                            )}
                        </div>

                        <Link href="/" className="inline-flex items-center text-amber-700 font-bold mt-8 hover:underline">
                            <ArrowLeft className="mr-2 h-5 w-5" /> Continue Shopping
                        </Link>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:w-1/3">
                        <div className="bg-white rounded-3xl shadow-xl p-8 border border-amber-100 sticky top-32">
                            <h2 className="text-2xl font-black text-amber-900 mb-8">Summary</h2>

                            <div className="space-y-6 mb-8">
                                <div>
                                    <label className="block text-sm font-bold text-amber-900 mb-2 ml-1">M-Pesa Phone Number</label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-3.5 h-5 w-5 text-amber-400" />
                                        <input
                                            type="tel"
                                            placeholder="254712345678"
                                            value={phoneNumber}
                                            onChange={(e) => setPhoneNumber(e.target.value)}
                                            className="w-full bg-amber-50 border-none rounded-2xl py-3.5 pl-12 pr-4 focus:ring-2 focus:ring-amber-400 transition"
                                        />
                                    </div>
                                    <p className="text-[10px] text-amber-500 mt-2 ml-1">Enter your Safaricom number starting with 254</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex justify-between text-amber-700 font-medium">
                                        <span>Subtotal</span>
                                        <span>${total.toFixed(2)}</span>
                                    </div>
                                    <div className="border-t border-amber-100 pt-4 flex justify-between text-2xl font-black text-amber-900">
                                        <span>Total</span>
                                        <span>${total.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>

                            {error && (
                                <div className="bg-red-50 text-red-600 p-4 rounded-2xl mb-6 text-sm font-bold border border-red-100">
                                    {error}
                                </div>
                            )}

                            <button
                                onClick={handleCheckout}
                                disabled={isCheckingOut || !phoneNumber}
                                className="w-full bg-orange-500 text-white py-5 rounded-2xl font-black text-xl hover:bg-orange-600 transition shadow-lg shadow-orange-900/20 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isCheckingOut ? (
                                    <>
                                        <Loader2 className="h-6 w-6 animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <CreditCard className="h-6 w-6" />
                                        Checkout Now
                                    </>
                                )}
                            </button>
                            <p className="text-center text-amber-500 text-sm mt-6 font-medium">Secure Payment via M-Pesa</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    async function handleCheckout() {
        setIsCheckingOut(true);
        setError("");

        try {
            const res = await fetch("/api/checkout/mpesa", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    phoneNumber,
                    cartItems,
                    total
                })
            });

            const data = await res.json();

            if (data.success) {
                // In a real app, you'd poll for transaction completion or wait for redirect
                router.push("/my-books?status=pending");
            } else {
                setError(data.error || "Something went wrong. Please try again.");
            }
        } catch (err) {
            setError("Failed to initiate payment. Please check your connection.");
        } finally {
            setIsCheckingOut(false);
        }
    }
}
