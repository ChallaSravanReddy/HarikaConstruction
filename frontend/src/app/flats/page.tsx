"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import FlatCard from "../../components/ui/FlatCard";
import api from "@/utils/api";

export interface Flat {
    _id: string;
    bhk: number;
    price: number;
    sizeSqFt: number;
    status: 'Available' | 'Booked';
    floorNum?: number;
}

export default function FlatsPage() {
    const [flats, setFlats] = useState<Flat[]>([]);
    const [loading, setLoading] = useState(true);

    // For dummy visual if API fails
    const dummyFlats: Flat[] = [
        { _id: 'dummy1', bhk: 2, price: 5500000, sizeSqFt: 1200, status: 'Available', floorNum: 1 },
        { _id: 'dummy2', bhk: 3, price: 8500000, sizeSqFt: 1800, status: 'Available', floorNum: 4 },
        { _id: 'dummy3', bhk: 4, price: 12000000, sizeSqFt: 2500, status: 'Booked', floorNum: 10 },
    ];

    useEffect(() => {
        // Attempt to fetch flats from backend
        api.get('/flats')
            .then((res) => setFlats(res.data.length ? res.data : dummyFlats))
            .catch((err) => {
                console.warn("Backend not reachable or error, using dummy data:", err.message);
                setFlats(dummyFlats); // fallback for purely frontend demo
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <main className="min-h-screen pt-24 px-6 pb-24">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <h1 className="text-4xl font-bold mb-4">Available Flats</h1>
                    <p className="text-gray-400 max-w-2xl">
                        Browse our premium selection of 2, 3, and 4 BHK luxury apartments. Click on "View 3D" to explore the interiors and customize finishes before booking.
                    </p>
                </motion.div>

                {loading ? (
                    <div className="flex justify-center py-24 text-gold-500">
                        <div className="animate-spin w-8 h-8 border-4 border-current border-t-transparent rounded-full" />
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {flats.map((flat, idx) => (
                            <motion.div
                                key={flat._id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: idx * 0.1 }}
                            >
                                <FlatCard flat={flat} />
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
