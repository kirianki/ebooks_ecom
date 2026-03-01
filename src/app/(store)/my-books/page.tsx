import React from 'react';
import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import prisma from '@/lib/prisma';
import { BookOpen, Download, Clock } from 'lucide-react';

export default async function MyBooksPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
    const session: any = await getServerSession(authOptions as any);
    const { status } = await searchParams;

    if (!session) {
        return (
            <div className="min-h-screen bg-amber-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-3xl font-black text-amber-900 mb-4">Please log in to see your library</h1>
                    <Link href="/auth/signin" className="text-indigo-600 font-bold hover:underline">Go to Sign In</Link>
                </div>
            </div>
        );
    }

    const orders = await prisma.order.findMany({
        where: {
            userId: session.user.id,
            status: "COMPLETED"
        },
        include: {
            items: {
                include: {
                    book: true
                }
            }
        }
    });

    const purchasedBooks = orders.flatMap((order: any) => order.items.map((item: any) => item.book));

    return (
        <div className="bg-amber-50 min-h-screen py-12">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl font-black text-amber-900 mb-8 flex items-center gap-3">
                    <BookOpen className="h-10 w-10 text-amber-600" />
                    My Magic Library
                </h1>

                {status === 'pending' && (
                    <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-3xl mb-10 flex items-start gap-4 animate-pulse">
                        <Clock className="h-6 w-6 text-indigo-600 mt-1" />
                        <div>
                            <p className="font-bold text-indigo-900">Payment in Progress!</p>
                            <p className="text-indigo-700">We're waiting for M-Pesa to confirm your purchase. Refresh this page in a moment to see your new book!</p>
                        </div>
                    </div>
                )}

                {purchasedBooks.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {purchasedBooks.map((book: any) => (
                            <div key={book.id} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-amber-100 flex flex-col">
                                <div className="aspect-[3/4] bg-amber-50 rounded-2xl mb-6 overflow-hidden relative">
                                    <img src={book.coverImage} alt={book.title} className="object-cover w-full h-full" />
                                </div>
                                <h3 className="text-2xl font-black text-amber-900 mb-2 line-clamp-1">{book.title}</h3>
                                <p className="text-amber-600 font-medium mb-8 line-clamp-2">{book.description}</p>
                                <div className="mt-auto">
                                    <Link
                                        href={`/api/download/${book.id}`}
                                        className="w-full bg-green-500 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-green-600 transition shadow-lg shadow-green-900/10"
                                    >
                                        <Download className="h-5 w-5" /> Download PDF
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-[3rem] border border-amber-100 border-dashed">
                        <p className="text-2xl font-bold text-amber-700 mb-8">No books in your library yet.</p>
                        <Link href="/books" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition shadow-xl shadow-indigo-900/10">
                            Start Your Adventure
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
