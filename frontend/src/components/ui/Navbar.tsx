"use client";

import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";
import { LogOut, User } from "lucide-react";

export default function Navbar() {
    const { user, logout } = useAuthStore();

    return (
        <nav className="fixed top-0 w-full z-50 glass px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold tracking-tighter text-slate-900">
                    HARIKA<span className="text-gold-600">.</span>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-slate-700">
                    <Link href="/#about" className="hover:text-gold-600 font-medium transition-colors">About</Link>
                    <Link href="/flats" className="hover:text-gold-600 font-medium transition-colors">Flats</Link>
                    <Link href="/#amenities" className="hover:text-gold-600 font-medium transition-colors">Amenities</Link>
                    <Link href="/tour" className="hover:text-gold-600 font-medium transition-colors text-gold-600 flex items-center gap-1">
                        🏠 3D Tour
                    </Link>

                    {user ? (
                        <div className="flex items-center gap-4 ml-4">
                            <span className="text-sm font-medium text-slate-600 flex items-center gap-2">
                                <User size={16} /> {user.name}
                            </span>
                            <button onClick={logout} className="text-sm text-red-500 hover:text-red-600 transition-colors">
                                <LogOut size={16} />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4 ml-4">
                            <Link href="/login" className="text-sm font-medium hover:text-slate-900 transition-colors">Login</Link>
                            <Link href="/register" className="px-4 py-2 bg-gold-500 text-white text-sm font-semibold rounded-md shadow-sm hover:bg-gold-600 transition-colors">
                                Register
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
