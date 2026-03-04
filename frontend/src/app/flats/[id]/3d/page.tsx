"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Sky, ContactShadows } from "@react-three/drei";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Settings2 } from "lucide-react";
import InteractiveRoom from "@/components/3d/InteractiveRoom";

export default function Flat3DView() {
    const [wallColor, setWallColor] = useState("#ffffff");
    const [sofaColor, setSofaColor] = useState("#2e3440");

    const colors = ["#ffffff", "#f0ece1", "#e6e6e6", "#dadae0", "#a5b4c1"];
    const sofaColors = ["#2e3440", "#bf616a", "#d08770", "#ebcb8b", "#a3be8c"];

    return (
        <main className="h-screen w-full relative bg-dark-900 overflow-hidden">
            {/* 3D Canvas wrapper */}
            <div className="absolute inset-0 z-0">
                <Canvas shadows camera={{ position: [5, 4, 6], fov: 50 }}>
                    <ambientLight intensity={0.5} />
                    <directionalLight castShadow position={[10, 10, 5]} intensity={1.5} shadow-mapSize={[1024, 1024]} />
                    <Environment preset="apartment" />
                    <Sky distance={450000} sunPosition={[0, 1, 0]} inclination={0} azimuth={0.25} />

                    <InteractiveRoom wallColor={wallColor} sofaColor={sofaColor} />

                    <ContactShadows position={[0, -0.1, 0]} opacity={0.4} scale={20} blur={2} far={4} />
                    <OrbitControls maxPolarAngle={Math.PI / 2} minDistance={2} maxDistance={15} />
                </Canvas>
            </div>

            {/* UI Overlay */}
            <div className="absolute top-0 w-full p-6 z-10 flex justify-between items-start pointer-events-none">
                <Link
                    href="/flats"
                    className="pointer-events-auto bg-black/50 backdrop-blur border border-white/10 w-12 h-12 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                    <ArrowLeft size={24} />
                </Link>

                <div className="pointer-events-auto flex items-center gap-2 bg-black/50 backdrop-blur border border-white/10 px-4 py-2 rounded-full text-sm">
                    <Settings2 size={16} className="text-gold-500" />
                    <span>Interactive Customization</span>
                </div>
            </div>

            {/* Editor Panel */}
            <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="absolute right-6 top-24 w-80 bg-black/70 backdrop-blur-xl border border-white/10 rounded-2xl p-6 z-10 hidden md:block"
            >
                <h3 className="font-bold text-lg border-b border-white/10 pb-4 mb-4">Interior Setup</h3>

                <div className="space-y-6">
                    <div>
                        <label className="text-sm text-gray-400 mb-3 block">Wall Paint</label>
                        <div className="flex gap-2">
                            {colors.map((c) => (
                                <button
                                    key={c}
                                    onClick={() => setWallColor(c)}
                                    className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${wallColor === c ? 'border-gold-500' : 'border-transparent'}`}
                                    style={{ backgroundColor: c }}
                                />
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="text-sm text-gray-400 mb-3 block">Sofa Fabric</label>
                        <div className="flex gap-2">
                            {sofaColors.map((c) => (
                                <button
                                    key={c}
                                    onClick={() => setSofaColor(c)}
                                    className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${sofaColor === c ? 'border-gold-500' : 'border-transparent'}`}
                                    style={{ backgroundColor: c }}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="pt-4 border-t border-white/10">
                        <button
                            onClick={() => { setWallColor("#ffffff"); setSofaColor("#2e3440"); }}
                            className="w-full py-2 bg-white/5 hover:bg-white/10 rounded text-sm transition-colors"
                        >
                            Reset to Auto
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* Book Now Bottom Bar */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] md:w-auto z-10">
                <div className="glass px-6 py-4 rounded-full flex flex-col md:flex-row items-center gap-4 shadow-2xl">
                    <div className="text-center md:text-left pr-4 md:border-r border-white/10">
                        <p className="text-sm text-gray-400">Total Price</p>
                        <p className="text-xl font-bold text-gold-500 font-mono">₹ 85,00,000</p>
                    </div>
                    <Link
                        href={`/flats/dummy/book`}
                        className="w-full md:w-48 py-3 bg-gold-500 text-black font-bold text-center rounded-full hover:bg-gold-600 transition-colors"
                    >
                        Continue to Book
                    </Link>
                </div>
            </div>
        </main>
    );
}
