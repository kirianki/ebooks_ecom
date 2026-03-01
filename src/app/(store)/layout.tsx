"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, User, Search, BookOpen } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function StoreLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [searchQuery, setSearchQuery] = useState("");
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/books?search=${encodeURIComponent(searchQuery)}`);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-amber-50 font-sans">
            {/* Navigation */}
            <header className="bg-white border-b border-amber-100 sticky top-0 z-50 shadow-sm">
                <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="bg-amber-400 p-2 rounded-xl">
                            <BookOpen className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold text-amber-900 tracking-tight">TinyTales</span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/books" className="text-amber-900 font-bold hover:text-orange-600 transition">Explore</Link>
                        <Link href="/my-books" className="text-amber-900 font-bold hover:text-orange-600 transition">My Library</Link>
                        <Link href="/about" className="text-amber-900 font-bold hover:text-orange-600 transition">About</Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        <form onSubmit={handleSearch} className="relative group">
                            <input
                                type="text"
                                placeholder="Find a story..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="bg-amber-100 border-none rounded-full py-2 px-4 pl-10 focus:ring-2 focus:ring-amber-400 focus:bg-white transition-all w-48 lg:w-64 outline-none"
                            />
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-amber-500" />
                        </form>
                        <Link href="/cart" className="p-2 text-amber-900 hover:bg-amber-100 rounded-full transition relative">
                            <ShoppingCart className="h-6 w-6" />
                            <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">1</span>
                        </Link>
                        <Link href="/auth/signin" className="p-2 text-amber-900 hover:bg-amber-100 rounded-full transition">
                            <User className="h-6 w-6" />
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-amber-900 text-amber-50 py-12">
                <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <BookOpen className="h-6 w-6 text-amber-400" />
                            <span className="text-2xl font-bold text-white tracking-tight">TinyTales</span>
                        </div>
                        <p className="text-amber-200">Magical stories for little adventurers. Spark your child's imagination with our digital library.</p>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-4">Explore</h4>
                        <ul className="space-y-2">
                            <li><Link href="/books" className="hover:text-amber-400 transition">All Books</Link></li>
                            <li><Link href="/books?sort=new" className="hover:text-amber-400 transition">New Arrivals</Link></li>
                            <li><Link href="/books?sort=popular" className="hover:text-amber-400 transition">Best Sellers</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-4">Support</h4>
                        <ul className="space-y-2">
                            <li><Link href="/faq" className="hover:text-amber-400 transition">FAQ</Link></li>
                            <li><Link href="/contact" className="hover:text-amber-400 transition">Contact Us</Link></li>
                            <li><Link href="/privacy" className="hover:text-amber-400 transition">Privacy Policy</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-4">Newsletter</h4>
                        <div className="flex gap-2">
                            <input type="email" placeholder="Parent's email" className="bg-amber-800 border-none rounded-lg p-2 flex-1 focus:ring-1 focus:ring-amber-400 text-white outline-none" />
                            <button className="bg-amber-400 text-amber-900 px-4 py-2 rounded-lg font-bold hover:bg-amber-300 transition">Join</button>
                        </div>
                    </div>
                </div>
                <div className="container mx-auto px-6 mt-12 pt-8 border-t border-amber-800 text-center text-sm text-amber-400">
                    © {new Date().getFullYear()} TinyTales E-books. Created with ❤️ for kids.
                </div>
            </footer>
        </div>
    );
}
