"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Box, Shield, Star } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamic import for 3D component to avoid SSR issues
const HeroModel = dynamic(() => import("@/components/3d/HeroModel"), { ssr: false });

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center pt-24">
      {/* HERO SECTION */}
      <section className="w-full max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center min-h-[80vh]">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6 relative z-10"
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 w-fit text-sm font-semibold tracking-wider">
            PREMIUM LIVING REIMAGINED
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900">
            The Future of <br />
            <span className="text-gold-600">Real Estate</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-lg">
            Experience Harika Constructions' luxury flats through our immersive 3D smart platform. Customize, explore, and book your dream home entirely online.
          </p>
          <div className="flex gap-4 mt-4">
            <Link href="/flats" className="px-8 py-4 bg-gold-500 text-white font-semibold rounded-md shadow-sm hover:bg-gold-600 transition-all flex items-center gap-2 group">
              Explore Flats
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link href="/#about" className="px-8 py-4 glass text-slate-800 font-semibold rounded-md hover:bg-slate-100 transition-all">
              Learn More
            </Link>
          </div>
        </motion.div>

        {/* 3D Model Placeholder Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="h-[500px] w-full relative rounded-2xl overflow-hidden glass flex items-center justify-center cursor-grab active:cursor-grabbing border-slate-200 shadow-xl"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-slate-100/80 to-transparent z-10 pointer-events-none" />
          <HeroModel />
        </motion.div>
      </section>

      {/* AMENITIES SECTION */}
      <section id="amenities" className="w-full bg-white py-24 px-6 border-t border-slate-200 mt-12 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-slate-900">World-Class Amenities</h2>
            <p className="text-slate-600">Everything you need for a luxurious lifestyle, right at your doorstep.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Star, title: "Premium Finishes", desc: "Italian marble and smart home integrations standard in every flat." },
              { icon: Box, title: "Interactive 3D", desc: "Customize furniture and wall colors before you even book." },
              { icon: Shield, title: "Secure Booking", desc: "100% transparent and safe online booking with Aadhaar verification." },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-slate-50 border border-slate-200 p-8 rounded-xl hover:border-gold-500/50 hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-gold-500/10 flex items-center justify-center text-gold-600 mb-6 group-hover:bg-gold-500/20 transition-colors">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-900">{feature.title}</h3>
                <p className="text-slate-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-slate-900 border-t border-slate-800 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-bold tracking-tighter text-white">
            HARIKA<span className="text-gold-500">.</span>
          </div>
          <p className="text-slate-400 text-sm">© 2026 Harika Constructions. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
