"use client"

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { LogIn, Mail, Lock, Sparkles } from 'lucide-react';

export default function SignInPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const result = await signIn("credentials", {
            email,
            password,
            redirect: false,
        });

        if (result?.error) {
            setError("Invalid email or password");
        } else {
            router.push("/admin");
        }
    };

    return (
        <div className="min-h-screen bg-amber-50 flex items-center justify-center py-12 px-6">
            <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-10 border border-amber-100">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center bg-amber-100 p-4 rounded-3xl mb-4">
                        <Sparkles className="h-8 w-8 text-amber-600" />
                    </div>
                    <h1 className="text-3xl font-black text-amber-900">Welcome Back!</h1>
                    <p className="text-amber-600 font-medium">Log in to your magic dashboard</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-2xl mb-6 text-center font-bold border border-red-100 italic">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-amber-900 mb-2 ml-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-3.5 h-5 w-5 text-amber-400" />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="parent@example.com"
                                className="w-full bg-amber-50 border-none rounded-2xl py-3.5 pl-12 pr-4 focus:ring-2 focus:ring-amber-400 transition"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-amber-900 mb-2 ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-3.5 h-5 w-5 text-amber-400" />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full bg-amber-50 border-none rounded-2xl py-3.5 pl-12 pr-4 focus:ring-2 focus:ring-amber-400 transition"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-900/20 flex items-center justify-center gap-2 mt-8"
                    >
                        <LogIn className="h-6 w-6" /> Open Dashboard
                    </button>
                </form>
            </div>
        </div>
    );
}
