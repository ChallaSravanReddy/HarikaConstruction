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

    return (
        <main className="min-h-screen pt-24 px-6 flex items-center justify-center pb-12">
            <div className="w-full max-w-md glass p-8 rounded-2xl">
                <h2 className="text-3xl font-bold mb-6 text-center">Create Account</h2>
                <p className="text-center text-gray-400 mb-8">Join Harika Constructions to book your premium flat.</p>

                <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-3 focus:border-gold-500 focus:outline-none transition-colors"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-3 focus:border-gold-500 focus:outline-none transition-colors"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Phone Number</label>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-3 focus:border-gold-500 focus:outline-none transition-colors"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-3 focus:border-gold-500 focus:outline-none transition-colors"
                            required
                        />
                    </div>

                    <button type="submit" className="w-full bg-gold-500 text-black font-bold py-3 rounded-lg hover:bg-gold-600 transition-colors mt-6">
                        Register
                    </button>
                </form>

                <p className="text-center text-sm text-gray-400 mt-6">
                    Already have an account? <Link href="/login" className="text-gold-500 hover:underline">Login here</Link>
                </p>
            </div>
        </main>
    );
}
