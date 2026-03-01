"use client"

import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit } from 'lucide-react';

export default function BooksPage() {
    const [books, setBooks] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [isAdding, setIsAdding] = useState(false);
    const [newBook, setNewBook] = useState({
        title: "",
        description: "",
        price: "",
        coverImage: "",
        pdfUrl: "",
        categoryId: ""
    });

    useEffect(() => {
        fetch('/api/books').then(res => res.json()).then(data => setBooks(data));
        fetch('/api/categories').then(res => res.json()).then(data => setCategories(data));
    }, []);

    const handleCreateBook = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await fetch('/api/books', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newBook)
        });

        if (res.ok) {
            const added = await res.json();
            setBooks([...books, added]);
            setIsAdding(false);
            setNewBook({ title: "", description: "", price: "", coverImage: "", pdfUrl: "", categoryId: "" });
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Book Management</h1>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center"
                >
                    <Plus className="mr-2 h-5 w-5" /> {isAdding ? "Cancel" : "Add New Book"}
                </button>
            </div>

            {isAdding && (
                <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200 mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
                    <form onSubmit={handleCreateBook} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">Title</label>
                            <input
                                type="text"
                                required
                                value={newBook.title}
                                onChange={e => setNewBook({ ...newBook, title: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">Category</label>
                            <select
                                required
                                value={newBook.categoryId}
                                onChange={e => setNewBook({ ...newBook, categoryId: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            >
                                <option value="">Select Category</option>
                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        <div className="space-y-2 md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea
                                required
                                value={newBook.description}
                                onChange={e => setNewBook({ ...newBook, description: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none h-24"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">Price ($)</label>
                            <input
                                type="number"
                                step="0.01"
                                required
                                value={newBook.price}
                                onChange={e => setNewBook({ ...newBook, price: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">Cover Image URL</label>
                            <input
                                type="text"
                                required
                                value={newBook.coverImage}
                                onChange={e => setNewBook({ ...newBook, coverImage: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">PDF File URL</label>
                            <input
                                type="text"
                                required
                                value={newBook.pdfUrl}
                                onChange={e => setNewBook({ ...newBook, pdfUrl: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <button
                                type="submit"
                                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
                            >
                                Create Book
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Title</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Category</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Price</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {books.map((book) => (
                            <tr key={book.id}>
                                <td className="px-6 py-4 text-gray-800 font-medium">{book.title}</td>
                                <td className="px-6 py-4 text-gray-600">{book.category?.name}</td>
                                <td className="px-6 py-4 text-gray-800">${book.price.toFixed(2)}</td>
                                <td className="px-6 py-4 text-right space-x-3">
                                    <button className="text-indigo-600 hover:text-indigo-800 transition">
                                        <Edit className="h-5 w-5" />
                                    </button>
                                    <button className="text-red-600 hover:text-red-800 transition">
                                        <Trash2 className="h-5 w-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {books.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-6 py-8 text-center text-gray-500 italic">
                                    No books found. Add your first book above.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
