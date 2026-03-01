"use client"

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { Search, Filter, BookOpen, Download } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

function BooksContent() {
    const searchParams = useSearchParams();
    const initialSearch = searchParams.get('search') || "";
    const initialCategory = searchParams.get('category') || "";

    const [books, setBooks] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [search, setSearch] = useState(initialSearch);
    const [selectedCategory, setSelectedCategory] = useState(initialCategory);
    const [loading, setLoading] = useState(true);

    // Sync state with URL params if they change
    useEffect(() => {
        setSearch(searchParams.get('search') || "");
        setSelectedCategory(searchParams.get('category') || "");
    }, [searchParams]);

    useEffect(() => {
        fetch('/api/categories').then(res => res.json()).then(data => setCategories(data));
    }, []);

    useEffect(() => {
        setLoading(true);
        const params = new URLSearchParams();
        if (search) params.append('search', search);
        if (selectedCategory) params.append('category', selectedCategory);

        fetch(`/api/books?${params.toString()}`)
            .then(res => res.json())
            .then(data => {
                setBooks(data);
                setLoading(false);
            });
    }, [search, selectedCategory]);

    return (
        <div className="bg-amber-50 min-h-screen py-12">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
                    <h1 className="text-4xl font-black text-amber-900">Discover Stories</h1>

                    <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                        {/* Search Input */}
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-3.5 h-5 w-5 text-amber-400" />
                            <input
                                type="text"
                                placeholder="Search by title..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full md:w-80 bg-white border-2 border-amber-100 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-amber-400 outline-none transition"
                            />
                        </div>

                        {/* Category Filter */}
                        <div className="relative">
                            <Filter className="absolute left-4 top-3.5 h-5 w-5 text-amber-400 pointer-events-none" />
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="w-full md:w-60 bg-white border-2 border-amber-100 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-amber-400 outline-none appearance-none cursor-pointer transition"
                            >
                                <option value="">All Categories</option>
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-20">
                        <div className="inline-block animate-bounce bg-amber-200 p-4 rounded-full">
                            <BookOpen className="h-8 w-8 text-amber-600" />
                        </div>
                        <p className="mt-4 text-amber-700 font-bold">Turning pages...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10">
                        {books.map((book) => (
                            <div key={book.id} className="group cursor-pointer">
                                <Link href={`/book/${book.id}`}>
                                    <div className="relative aspect-[3/4] bg-white rounded-3xl mb-4 overflow-hidden shadow-lg group-hover:shadow-2xl transition-all border border-amber-50">
                                        <img
                                            src={book.coverImage}
                                            alt={book.title}
                                            className="object-cover w-full h-full"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-6 translate-y-full group-hover:translate-y-0 transition-transform">
                                            <button className="bg-amber-400 text-amber-900 w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2">
                                                View Adventure
                                            </button>
                                        </div>
                                    </div>
                                    <h3 className="font-bold text-xl text-amber-900 text-left line-clamp-1">{book.title}</h3>
                                    <div className="flex justify-between items-center mt-1">
                                        <p className="text-amber-600 font-medium">{book.category?.name}</p>
                                        <p className="text-orange-600 font-black">${book.price.toFixed(2)}</p>
                                    </div>
                                </Link>
                            </div>
                        ))}
                        {books.length === 0 && (
                            <div className="col-span-full py-20 text-center">
                                <p className="text-amber-700 text-xl font-medium">No stories found with those filters. Try another path!</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function BooksPage() {
    return (
        <Suspense fallback={<div className="p-20 text-center">Loading search...</div>}>
            <BooksContent />
        </Suspense>
    );
}
