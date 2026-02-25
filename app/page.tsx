"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/shop/Hero";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
    return (
        <main className="min-h-screen bg-white selection:bg-black selection:text-white">
            {/* Subtle Grain Overlay */}
            <div className="grain" />

            <Navbar />
            <Hero />
            <div id="shop" className="relative z-10">
                <ProductGrid />
            </div>
            <Footer />
        </main>
    );
}
