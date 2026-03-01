import React from 'react';
import Link from 'next/link';
import prisma from "@/lib/prisma";
import { ArrowLeft, Download, ShieldCheck, Zap } from 'lucide-react';
import Image from 'next/image';

export default async function BookDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const book = await prisma.book.findUnique({
        where: { id: id },
        include: { category: true }
    });

    if (!book) return <div className="p-20 text-center">Book not found</div>;

    return (
        <div className="bg-amber-50 min-h-screen py-12">
            <div className="container mx-auto px-6">
                <Link href="/books" className="inline-flex items-center text-amber-900 font-bold mb-8 hover:text-amber-600 transition">
                    <ArrowLeft className="mr-2 h-5 w-5" /> Back to Library
                </Link>

                <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden border border-amber-100">
                    <div className="flex flex-col lg:flex-row">
                        {/* Book Cover */}
                        <div className="lg:w-1/3 bg-amber-100 p-12 flex items-center justify-center">
                            <div className="relative w-full aspect-[3/4] shadow-2xl rounded-2xl overflow-hidden transform hover:scale-105 transition-transform duration-500">
                                <Image
                                    src={book.coverImage}
                                    alt={book.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        {/* Book Details */}
                        <div className="lg:w-2/3 p-12 lg:p-20">
                            <div className="inline-block bg-amber-100 text-amber-700 px-4 py-1 rounded-full text-sm font-bold mb-4">
                                {book.category.name}
                            </div>
                            <h1 className="text-5xl lg:text-6xl font-black text-amber-900 mb-6 leading-tight">{book.title}</h1>
                            <p className="text-2xl font-bold text-orange-600 mb-8">${book.price.toFixed(2)}</p>

                            <div className="prose prose-amber lg:prose-xl mb-12 text-amber-800">
                                <p>{book.description}</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                                <div className="flex items-center gap-4 bg-amber-50 p-4 rounded-2xl">
                                    <div className="bg-white p-2 rounded-xl text-amber-600 shadow-sm">
                                        <Download className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-amber-900">Instant Download</p>
                                        <p className="text-sm text-amber-600">Start reading in seconds</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 bg-amber-50 p-4 rounded-2xl">
                                    <div className="bg-white p-2 rounded-xl text-amber-600 shadow-sm">
                                        <ShieldCheck className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-amber-900">Lifetime Access</p>
                                        <p className="text-sm text-amber-600">Keep it in your library forever</p>
                                    </div>
                                </div>
                            </div>

                            <button className="w-full bg-indigo-600 text-white py-6 rounded-3xl font-black text-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-900/20 flex items-center justify-center gap-3 active:scale-95">
                                <Zap className="h-8 w-8 fill-current" /> Add to Magic Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
