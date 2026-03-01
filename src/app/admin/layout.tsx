import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, BookOpen, Layers, ShoppingCart, LogOut } from 'lucide-react';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-indigo-900 text-white flex flex-col">
                <div className="p-6 text-2xl font-bold border-b border-indigo-800">
                    Admin Panel
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/admin" className="flex items-center p-3 rounded-lg hover:bg-indigo-800 transition-colors">
                        <LayoutDashboard className="mr-3 h-5 w-5" />
                        Dashboard
                    </Link>
                    <Link href="/admin/books" className="flex items-center p-3 rounded-lg hover:bg-indigo-800 transition-colors">
                        <BookOpen className="mr-3 h-5 w-5" />
                        Books
                    </Link>
                    <Link href="/admin/categories" className="flex items-center p-3 rounded-lg hover:bg-indigo-800 transition-colors">
                        <Layers className="mr-3 h-5 w-5" />
                        Categories
                    </Link>
                    <Link href="/admin/orders" className="flex items-center p-3 rounded-lg hover:bg-indigo-800 transition-colors">
                        <ShoppingCart className="mr-3 h-5 w-5" />
                        Orders
                    </Link>
                </nav>
                <div className="p-4 border-t border-indigo-800">
                    <button className="flex items-center w-full p-3 rounded-lg hover:bg-red-800 transition-colors">
                        <LogOut className="mr-3 h-5 w-5" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto p-10">
                {children}
            </main>
        </div>
    );
}
