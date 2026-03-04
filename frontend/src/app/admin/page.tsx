"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import api from "@/utils/api";
import { toast } from "react-hot-toast";
import { Plus, Download } from "lucide-react";

interface Booking {
    _id: string;
    user: { name: string; email: string; phone: string };
    flat: { bhk: number; price: number };
    amount: number;
    status: string;
    razorpayOrderId: string;
}

export default function AdminDashboard() {
    const { user } = useAuthStore();
    const router = useRouter();
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);

    // Example dummy admin access check
    useEffect(() => {
        // In a real app we would check `user.role === 'admin'` via protected route
        // if (!user || user.role !== 'admin') {
        //   router.push('/');
        // }

        fetchBookings();
    }, [user, router]);

    const fetchBookings = async () => {
        try {
            const { data } = await api.get('/bookings/all');
            setBookings(data);
        } catch (err) {
            toast.error("Failed to fetch bookings. Using dummy data for demo.");
            setBookings([
                {
                    _id: "demo_1",
                    user: { name: "John Doe", email: "john@test.com", phone: "9876543210" },
                    flat: { bhk: 3, price: 8500000 },
                    amount: 8500000,
                    status: "Confirmed",
                    razorpayOrderId: "order_mock_123"
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const downloadCSV = () => {
        const headers = "ID,Customer Name,Email,Phone,BHK,Flat Price,Status,Order ID\n";
        const csvData = bookings.map(b =>
            `${b._id},${b.user?.name || '-'},${b.user?.email || '-'},${b.user?.phone || '-'},${b.flat?.bhk || '-'},${b.flat?.price || '-'},${b.status},${b.razorpayOrderId || '-'}`
        ).join("\n");

        const blob = new Blob([headers + csvData], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `bookings_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center pt-24">Loading...</div>;

    return (
        <main className="min-h-screen pt-24 px-6 pb-24">
            <div className="max-w-7xl mx-auto glass p-8 rounded-2xl">
                <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
                    <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                    <div className="flex gap-4">
                        <button className="flex items-center gap-2 px-4 py-2 glass hover:bg-white/10 transition-colors rounded text-sm">
                            <Plus size={16} /> Add New Flat
                        </button>
                        <button
                            onClick={downloadCSV}
                            className="flex items-center gap-2 px-4 py-2 bg-gold-500 text-black font-semibold hover:bg-gold-600 transition-colors rounded text-sm"
                        >
                            <Download size={16} /> Export CSV
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-gray-400 border-b border-white/5">
                                <th className="pb-3 font-medium">Customer</th>
                                <th className="pb-3 font-medium">Contact</th>
                                <th className="pb-3 font-medium">Flat</th>
                                <th className="pb-3 font-medium">Order ID</th>
                                <th className="pb-3 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((booking) => (
                                <tr key={booking._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="py-4 font-medium">{booking.user?.name || 'N/A'}</td>
                                    <td className="py-4 text-sm text-gray-400">
                                        <div>{booking.user?.email || '-'}</div>
                                        <div>{booking.user?.phone || '-'}</div>
                                    </td>
                                    <td className="py-4">
                                        <span className="bg-dark-900 border border-white/10 px-2 py-1 rounded text-xs">
                                            {booking.flat?.bhk} BHK
                                        </span>
                                    </td>
                                    <td className="py-4 text-sm font-mono text-gray-500">{booking.razorpayOrderId}</td>
                                    <td className="py-4">
                                        <span className={`px-2 py-1 rounded text-xs font-semibold ${booking.status === 'Confirmed' ? 'bg-green-500/20 text-green-400 border border-green-500/20' :
                                                booking.status === 'Pending' ? 'bg-gold-500/20 text-gold-500 border border-gold-500/20' :
                                                    'bg-red-500/20 text-red-500 border border-red-500/20'
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {bookings.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="py-8 text-center text-gray-500">No bookings found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>
        </main>
    );
}
