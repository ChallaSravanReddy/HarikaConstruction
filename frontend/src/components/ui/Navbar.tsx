"use client";

import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";
import { LogOut, User } from "lucide-react";

export default function Navbar() {
    const { user, logout } = useAuthStore();

    return (
        <nav className="fixed top-0 w-full z-50 glass px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold tracking-tighter">
                    HARIKA<span className="text-gold-500">.</span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <Link href="/#about" className="hover:text-gold-500 transition-colors">About</Link>
                    <Link href="/flats" className="hover:text-gold-500 transition-colors">Flats</Link>
                    <Link href="/#amenities" className="hover:text-gold-500 transition-colors">Amenities</Link>

                    {user ? (
                        <div className="flex items-center gap-4 ml-4">
                            <span className="text-sm opacity-80 flex items-center gap-2">
                                <User size={16} /> {user.name}
                            </span>
                            <button onClick={logout} className="text-sm text-red-400 hover:text-red-300">
                                <LogOut size={16} />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4 ml-4">
                            <Link href="/login" className="text-sm hover:text-white/80">Login</Link>
                            <Link href="/register" className="px-4 py-2 bg-gold-500 text-black text-sm font-semibold rounded hover:bg-gold-600 transition-colors">
                                Register
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
