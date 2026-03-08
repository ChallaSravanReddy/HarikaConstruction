"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import api from "@/utils/api";
import Link from "next/link";
import { toast } from "react-hot-toast";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useAuthStore();
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const { data } = await api.post('/auth/login', { email, password });
            login(data.user, data.token);
            toast.success("Logged in successfully");
            router.push('/flats');
        } catch (err: any) {
            toast.error(err.response?.data?.message || "Login failed");
        }
    };

    return (
        <main className="min-h-screen pt-24 px-6 flex items-center justify-center bg-light-50">
            <div className="w-full max-w-md bg-white border border-slate-200 shadow-sm p-8 rounded-2xl">
                <h2 className="text-3xl font-bold mb-2 text-center text-slate-900">Welcome Back</h2>
                <p className="text-center text-slate-500 mb-8 text-sm">Sign in to your Harika Constructions account.</p>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-300 text-slate-900 rounded-lg px-4 py-3 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none transition-colors"
                            placeholder="you@example.com"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-300 text-slate-900 rounded-lg px-4 py-3 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none transition-colors"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button type="submit" className="w-full bg-gold-500 text-white font-bold py-3 rounded-lg hover:bg-gold-600 transition-colors mt-6 shadow-sm">
                        Login
                    </button>
                </form>

                <p className="text-center text-sm text-slate-500 mt-6">
                    Don&apos;t have an account? <Link href="/register" className="text-gold-600 font-medium hover:underline">Register here</Link>
                </p>
            </div>
        </main>
    );
}
