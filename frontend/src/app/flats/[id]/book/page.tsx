"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import api from "@/utils/api";
import { toast } from "react-hot-toast";

interface Flat {
    _id: string;
    bhk: number;
    price: number;
    sizeSqFt: number;
    status: string;
}

export default function BookFlat() {
    const { id } = useParams();
    const router = useRouter();
    const { user } = useAuthStore();
    const [flat, setFlat] = useState<Flat | null>(null);
    const [loading, setLoading] = useState(true);

    const [aadhaar, setAadhaar] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        if (!user) {
            toast.error("Please login to book a flat");
            router.push('/login');
            return;
        }

        // Attempt to fetch flat
        if (id === 'dummy') {
            setFlat({ _id: 'dummy', bhk: 3, price: 8500000, sizeSqFt: 1800, status: 'Available' });
            setLoading(false);
        } else {
            api.get(`/flats/${id}`)
                .then(res => setFlat(res.data))
                .catch(() => {
                    toast.error("Flat not found or error loading flat details");
                    router.push('/flats');
                })
                .finally(() => setLoading(false));
        }
    }, [id, user, router]);

    const handleBooking = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!flat) return;
        setIsProcessing(true);

        try {
            // 1. Create order on backend
            const { data: orderData } = await api.post('/bookings/create-order', {
                flatId: flat._id === 'dummy' ? '000000000000000000000000' : flat._id, // fallback for dummy
                amount: flat.price,
                aadhaar
            });

            // 2. Initialize Razorpay (Mocking frontend for dummy test if Razorpay script fails or isn't loaded)
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_dummy",
                amount: orderData.order.amount,
                currency: "INR",
                name: "Harika Constructions",
                description: `Booking Advance for ${flat.bhk} BHK Flat`,
                order_id: orderData.order.id,
                handler: async function (response: any) {
                    try {
                        await api.post('/bookings/verify-payment', {
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature
                        });
                        toast.success("Payment Successful! Flat Booked.");
                        router.push('/flats'); // Or to a success page
                    } catch (err) {
                        toast.error("Payment verification failed");
                    }
                },
                prefill: {
                    name: user?.name,
                    email: "customer@example.com", // Should be from user state ideally
                },
                theme: {
                    color: "#d4af37"
                }
            };

            if (window.Razorpay) {
                const rzp1 = new window.Razorpay(options);
                rzp1.on('payment.failed', function (response: any) {
                    toast.error("Payment failed. Please try again.");
                    setIsProcessing(false);
                });
                rzp1.open();
            } else {
                // Mock successful payment behavior if Razorpay is not loaded (Demo purpose)
                toast.success("Mock Payment Successful! (Razorpay not initialized)");
                router.push('/flats');
            }

        } catch (err: any) {
            toast.error(err.response?.data?.message || "Failed to initiate booking");
        } finally {
            setIsProcessing(false);
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (!flat) return null;

    return (
        <main className="min-h-screen pt-24 px-6 flex items-center justify-center pb-12">
            <div className="w-full max-w-2xl grid md:grid-cols-2 gap-8 glass p-8 rounded-2xl">

                {/* Flat Details Summary */}
                <div>
                    <h2 className="text-2xl font-bold mb-4 border-b border-white/10 pb-4">Booking Summary</h2>
                    <div className="space-y-4">
                        <div>
                            <p className="text-sm text-gray-400">Property</p>
                            <p className="text-lg font-semibold">{flat.bhk} BHK Premium Flat</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Size</p>
                            <p className="text-lg font-semibold">{flat.sizeSqFt} sq.ft.</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Total Price</p>
                            <p className="text-2xl font-bold text-gold-500">
                                ₹{flat.price.toLocaleString('en-IN')}
                            </p>
                        </div>
                        <div className="bg-dark-900/50 p-4 rounded-lg mt-6 border border-white/5">
                            <p className="text-sm text-gray-400 mb-2">Note on Payment:</p>
                            <p className="text-xs text-gray-500">
                                You are paying a fully refundable booking token amount of <span className="text-white font-semibold">₹1,00,000</span> to reserve this flat. The remaining amount will be processed off-platform.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div>
                    <form onSubmit={handleBooking} className="space-y-4">
                        <h3 className="font-bold mb-4">Applicant Details</h3>

                        <div>
                            <label className="block text-sm text-gray-400 mb-1">Name</label>
                            <input type="text" value={user?.name || ""} disabled className="w-full bg-dark-800 border border-white/5 rounded-lg px-4 py-3 text-gray-400 cursor-not-allowed" />
                        </div>

                        <div>
                            <label className="block text-sm text-gray-400 mb-1">Aadhaar Number (Optional)</label>
                            <input
                                type="text"
                                value={aadhaar}
                                onChange={(e) => setAadhaar(e.target.value)}
                                placeholder="XXXX-XXXX-XXXX"
                                className="w-full bg-dark-900 border border-white/10 rounded-lg px-4 py-3 focus:border-gold-500 focus:outline-none transition-colors"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isProcessing}
                            className="w-full bg-gold-500 text-black font-bold py-4 rounded-lg hover:bg-gold-600 transition-colors mt-8 shadow-lg shadow-gold-500/20 disabled:opacity-50"
                        >
                            {isProcessing ? "Processing..." : "Pay ₹1,00,000 Token Amount"}
                        </button>
                    </form>
                </div>

            </div>
        </main>
    );
}
