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
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden group hover:border-gold-500/50 hover:shadow-lg transition-all duration-300">
            <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden flex items-center justify-center">
                {/* Gradient placeholder thumbnail */}
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 via-slate-100 to-white group-hover:scale-105 transition-transform duration-700" />
                <Home size={64} className="text-slate-300 relative z-10" />

                <div className="absolute top-4 left-4 z-20">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${isAvailable ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-600 border border-red-200'}`}>
                        {flat.status}
                    </span>
                </div>
            </div>

            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900">{flat.bhk} BHK Premium</h3>
                        {flat.floorNum && <span className="text-slate-500 text-sm">Floor {flat.floorNum}</span>}
                    </div>
                    <div className="text-right">
                        <span className="text-xl font-bold text-gold-600">{formatPrice(flat.price)}</span>
                    </div>
                </div>

                <div className="flex gap-4 text-sm text-slate-600 mb-6">
                    <div className="flex items-center gap-1.5 border border-slate-200 rounded-lg px-3 py-1.5 bg-slate-50">
                        <Ruler size={14} /> {flat.sizeSqFt} SQFT
                    </div>
                    <div className="flex items-center gap-1.5 border border-slate-200 rounded-lg px-3 py-1.5 bg-slate-50">
                        <IndianRupee size={14} /> ₹{(flat.price / flat.sizeSqFt).toFixed(0)} / SQFT
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <Link
                        href={`/flats/${flat._id}/3d`}
                        className="w-full py-3 text-center border border-slate-300 rounded-md font-semibold text-slate-700 hover:bg-slate-50 transition-colors text-sm"
                    >
                        View 3D
                    </Link>
                    {isAvailable ? (
                        <Link
                            href={`/flats/${flat._id}/book`}
                            className="w-full py-3 text-center bg-gold-500 text-white rounded-md font-semibold hover:bg-gold-600 transition-colors shadow-sm text-sm"
                        >
                            Book Now
                        </Link>
                    ) : (
                        <button disabled className="w-full py-3 text-center bg-slate-100 text-slate-400 rounded-md font-semibold cursor-not-allowed text-sm">
                            Sold Out
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
