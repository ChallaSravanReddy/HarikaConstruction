"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import api from "@/utils/api";
import Link from "next/link";
import { toast } from "react-hot-toast";

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const { login } = useAuthStore();
    const router = useRouter();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const { data } = await api.post('/auth/register', { name, email, password, phone });
            login(data.user, data.token);
            toast.success("Registration successful");
            router.push('/flats');
        } catch (err: any) {
            toast.error(err.response?.data?.message || err.response?.data?.error || "Registration failed");
        }
    };

    const inputClass = "w-full bg-slate-50 border border-slate-300 text-slate-900 rounded-lg px-4 py-3 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 focus:outline-none transition-colors";
    const labelClass = "block text-sm font-medium text-slate-700 mb-1";

    return (
        <main className="min-h-screen pt-24 px-6 flex items-center justify-center pb-12 bg-light-50">
            <div className="w-full max-w-md bg-white border border-slate-200 shadow-sm p-8 rounded-2xl">
                <h2 className="text-3xl font-bold mb-2 text-center text-slate-900">Create Account</h2>
                <p className="text-center text-slate-500 mb-8 text-sm">Join Harika Constructions to book your premium flat.</p>

                <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                        <label className={labelClass}>Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className={inputClass}
                            placeholder="John Doe"
                            required
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={inputClass}
                            placeholder="you@example.com"
                            required
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Phone Number</label>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className={inputClass}
                            placeholder="+91 98765 43210"
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={inputClass}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button type="submit" className="w-full bg-gold-500 text-white font-bold py-3 rounded-lg hover:bg-gold-600 transition-colors mt-6 shadow-sm">
                        Register
                    </button>
                </form>

                <p className="text-center text-sm text-slate-500 mt-6">
                    Already have an account? <Link href="/login" className="text-gold-600 font-medium hover:underline">Login here</Link>
                </p>
            </div>
        </main>
    );
}
