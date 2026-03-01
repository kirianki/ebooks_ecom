import React from 'react';
import prisma from "@/lib/prisma";
import {
    BookOpen,
    Layers,
    ShoppingBag,
    DollarSign,
    TrendingUp,
    Clock,
    ExternalLink
} from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
    // Fetch real statistics
    const [bookCount, categoryCount, orderCount, revenueResult, recentOrders] = await Promise.all([
        prisma.book.count(),
        prisma.category.count(),
        prisma.order.count(),
        prisma.order.aggregate({
            where: { status: 'COMPLETED' },
            _sum: { total: true }
        }),
        prisma.order.findMany({
            take: 5,
            orderBy: { createdAt: 'desc' },
            include: {
                user: { select: { name: true, email: true } }
            }
        })
    ]);

    const totalRevenue = revenueResult._sum.total || 0;

    const stats = [
        {
            name: 'Total Books',
            value: bookCount.toString(),
            icon: <BookOpen className="h-6 w-6" />,
            color: 'from-blue-500 to-indigo-600',
            shadow: 'shadow-blue-200'
        },
        {
            name: 'Categories',
            value: categoryCount.toString(),
            icon: <Layers className="h-6 w-6" />,
            color: 'from-emerald-400 to-teal-600',
            shadow: 'shadow-emerald-200'
        },
        {
            name: 'Total Orders',
            value: orderCount.toString(),
            icon: <ShoppingBag className="h-6 w-6" />,
            color: 'from-purple-500 to-violet-600',
            shadow: 'shadow-purple-200'
        },
        {
            name: 'Revenue',
            value: `$${totalRevenue.toLocaleString()}`,
            icon: <DollarSign className="h-6 w-6" />,
            color: 'from-orange-400 to-rose-500',
            shadow: 'shadow-orange-200'
        },
    ];

    return (
        <div className="space-y-10">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">Executive Dashboard</h1>
                    <p className="text-slate-500 font-medium mt-1">Real-time performance metrics for TinyTales.</p>
                </div>
                <div className="flex gap-3">
                    <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl font-bold shadow-sm hover:bg-slate-50 transition flex items-center gap-2">
                        <Clock className="h-4 w-4" /> Export Report
                    </button>
                    <Link href="/admin/books" className="bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition">
                        Add New Book
                    </Link>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((stat) => (
                    <div key={stat.name} className={`relative overflow-hidden bg-white rounded-[2rem] p-8 border border-slate-100 shadow-xl ${stat.shadow} group`}>
                        <div className="relative z-10">
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                                {stat.icon}
                            </div>
                            <div className="text-slate-500 font-bold text-sm uppercase tracking-wider mb-1">{stat.name}</div>
                            <div className="text-4xl font-black text-slate-900 tracking-tight">{stat.value}</div>
                            <div className="mt-4 flex items-center gap-1 text-emerald-500 font-bold text-sm">
                                <TrendingUp className="h-4 w-4" /> +12.5% <span className="text-slate-400 font-medium ml-1">vs last month</span>
                            </div>
                        </div>
                        {/* Decorative Background Element */}
                        <div className={`absolute -right-4 -bottom-4 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-[0.03] rounded-full`}></div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
                {/* Recent Orders Table */}
                <div className="xl:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
                    <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Recent Sales</h2>
                        <Link href="/admin/orders" className="text-indigo-600 font-bold text-sm flex items-center gap-1 hover:underline">
                            View All <ExternalLink className="h-4 w-4" />
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50/50 text-slate-400 font-bold text-xs uppercase tracking-widest">
                                    <th className="px-8 py-4">Customer</th>
                                    <th className="px-8 py-4">Status</th>
                                    <th className="px-8 py-4">Total</th>
                                    <th className="px-8 py-4">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {recentOrders.length > 0 ? recentOrders.map((order: any) => (
                                    <tr key={order.id} className="hover:bg-slate-50/50 transition">
                                        <td className="px-8 py-5">
                                            <div className="font-bold text-slate-900">{order.user.name || 'Anonymous'}</div>
                                            <div className="text-xs text-slate-400 font-medium">{order.user.email}</div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${order.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-700' :
                                                order.status === 'PENDING' ? 'bg-amber-100 text-amber-700' :
                                                    'bg-rose-100 text-rose-700'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5 font-black text-slate-900">${order.total.toFixed(2)}</td>
                                        <td className="px-8 py-5 text-slate-400 font-medium text-sm">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={4} className="px-8 py-20 text-center text-slate-400 font-medium">
                                            No orders found yet. Time to start marketing!
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick Actions / Sidebar */}
                <div className="space-y-8">
                    <div className="bg-indigo-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-900/20">
                        <div className="relative z-10">
                            <h3 className="text-2xl font-black mb-4 tracking-tight">Ready for more stories?</h3>
                            <p className="text-indigo-200 mb-8 font-medium">Keep your library growing by adding fresh adventures every week.</p>
                            <Link href="/admin/books" className="inline-block bg-white text-indigo-900 px-6 py-3 rounded-2xl font-black hover:bg-indigo-50 transition shadow-xl">
                                Go to Book Manager
                            </Link>
                        </div>
                        <BookOpen className="absolute -right-8 -bottom-8 w-48 h-48 text-white opacity-[0.05] rotate-12" />
                    </div>

                    <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-xl shadow-slate-200/50">
                        <h3 className="text-xl font-black text-slate-900 mb-6 tracking-tight">Quick Insights</h3>
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                                    A
                                </div>
                                <div>
                                    <div className="text-slate-900 font-bold">Top Category</div>
                                    <div className="text-sm text-slate-400 font-medium">Fantasy Adventures</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                                    S
                                </div>
                                <div>
                                    <div className="text-slate-900 font-bold">Best Seller</div>
                                    <div className="text-sm text-slate-400 font-medium">The Magical Garden</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
