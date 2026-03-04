"use client";

import Link from "next/link";
import { Home, Ruler, IndianRupee } from "lucide-react";

interface Flat {
    _id: string;
    bhk: number;
    price: number;
    sizeSqFt: number;
    status: 'Available' | 'Booked';
    floorNum?: number;
}

export default function FlatCard({ flat }: { flat: Flat }) {
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(price);
    };

    const isAvailable = flat.status === 'Available';

    return (
        <div className="glass rounded-xl overflow-hidden group hover:border-gold-500/30 transition-all">
            <div className="aspect-[4/3] bg-dark-800 relative overflow-hidden flex items-center justify-center">
                {/* Simple placeholder thumbnail */}
                <div className="absolute inset-0 bg-gradient-to-tr from-dark-900 via-dark-800 to-dark-900 group-hover:scale-105 transition-transform duration-700" />
                <Home size={64} className="text-white/10 relative z-10" />

                <div className="absolute top-4 left-4 z-20">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${isAvailable ? 'bg-green-500/20 text-green-400 border border-green-500/20' : 'bg-red-500/20 text-red-400 border border-red-500/20'}`}>
                        {flat.status}
                    </span>
                </div>
            </div>

            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-2xl font-bold">{flat.bhk} BHK Premium</h3>
                        {flat.floorNum && <span className="text-gray-500 text-sm">Floor {flat.floorNum}</span>}
                    </div>
                    <div className="text-right">
                        <span className="text-xl font-bold text-gold-500">{formatPrice(flat.price)}</span>
                    </div>
                </div>

                <div className="flex gap-4 text-sm text-gray-400 mb-6">
                    <div className="flex items-center gap-1.5 border border-white/5 rounded-lg px-3 py-1.5 bg-white/5">
                        <Ruler size={14} /> {flat.sizeSqFt} SQFT
                    </div>
                    <div className="flex items-center gap-1.5 border border-white/5 rounded-lg px-3 py-1.5 bg-white/5">
                        <IndianRupee size={14} /> ₹{(flat.price / flat.sizeSqFt).toFixed(0)} / SQFT
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <Link
                        href={`/flats/${flat._id}/3d`}
                        className="w-full py-3 text-center border border-white/10 rounded font-semibold hover:bg-white/5 transition-colors"
                    >
                        View 3D
                    </Link>
                    {isAvailable ? (
                        <Link
                            href={`/flats/${flat._id}/book`}
                            className="w-full py-3 text-center bg-gold-500 text-black rounded font-semibold hover:bg-gold-600 transition-colors shadow-lg shadow-gold-500/20"
                        >
                            Book Now
                        </Link>
                    ) : (
                        <button disabled className="w-full py-3 text-center bg-white/5 text-gray-500 rounded font-semibold cursor-not-allowed">
                            Sold Out
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
