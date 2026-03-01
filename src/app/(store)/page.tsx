import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, BookOpen, Download } from 'lucide-react';

export default function HomePage() {
    return (
        <div>
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-amber-400 to-orange-500 py-20 lg:py-32">
                <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
                    {/* Decorative shapes can be added here */}
                </div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white font-bold text-sm mb-6">
                            <Sparkles className="h-4 w-4 animate-pulse" />
                            New Books Every Week!
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight mb-8">
                            Where Every Click Starts a <span className="text-indigo-900">New Adventure!</span>
                        </h1>
                        <p className="text-xl text-amber-50 mb-10 leading-relaxed font-medium">
                            Explore our magical collection of interactive e-books designed to spark curiosity and joy in children of all ages.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/books" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-900/20 flex items-center group">
                                Browse Collection <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link href="/about" className="bg-white text-orange-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-orange-50 transition-all shadow-xl shadow-orange-900/10">
                                How it Works
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="py-20 bg-amber-50">
                <div className="container mx-auto px-6">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-4xl font-black text-amber-900 mb-4">Choose Your Story</h2>
                            <p className="text-amber-700 font-medium">From bedtime tales to science wonders.</p>
                        </div>
                        <Link href="/categories" className="text-indigo-600 font-bold flex items-center hover:underline">
                            All Categories <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { name: 'Fantasy', color: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
                            { name: 'Animals', color: 'bg-green-100 text-green-700 border-green-200' },
                            { name: 'Science', color: 'bg-blue-100 text-blue-700 border-blue-200' },
                            { name: 'Bedtime', color: 'bg-purple-100 text-purple-700 border-purple-200' },
                        ].map((cat) => (
                            <div key={cat.name} className={`${cat.color} rounded-3xl p-8 border-2 hover:scale-105 transition-transform cursor-pointer text-center group`}>
                                <div className="bg-white/50 w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center group-hover:bg-white transition-colors">
                                    <BookOpen className="h-8 w-8" />
                                </div>
                                <h3 className="font-black text-xl">{cat.name}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Books */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-4xl font-black text-amber-900 mb-12">Popular Downloads</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10">
                        {/* Placeholder for books */}
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="relative aspect-[3/4] bg-amber-100 rounded-3xl mb-4 overflow-hidden shadow-lg group-hover:shadow-2xl transition-all">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-6 translate-y-2 group-hover:translate-y-0 transition-transform">
                                        <button className="bg-amber-400 text-amber-900 w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2">
                                            <Download className="h-5 w-5" /> Quick Buy
                                        </button>
                                    </div>
                                </div>
                                <h3 className="font-bold text-xl text-amber-900 text-left">The Magical Garden Vol. {i}</h3>
                                <p className="text-amber-600 text-left font-medium">$9.99</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
