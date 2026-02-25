"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-white pad-y pad-x border-t border-black/10">
            <div className="max-w-screen-2xl mx-auto space-y-48">

                {/* Editorial Links */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-24">
                    <div className="lg:col-span-2 space-y-16">
                        <h2 className="font-serif text-6xl md:text-8xl italic opacity-10 leading-none pointer-events-none text-black">Earth Studio</h2>
                        <form className="max-w-md relative group">
                            <input
                                type="email"
                                placeholder="SUBSCRIBE TO ARCHIVE"
                                className="w-full bg-transparent border-b border-black py-6 font-mono text-[10px] outline-none focus:border-emerald-cta text-black placeholder:text-black/40 transition-colors uppercase tracking-widest"
                            />
                            <button className="absolute right-0 bottom-6 text-black group-hover:text-emerald-cta transition-all group-hover:translate-x-3">
                                <div className="flex items-center gap-4">
                                    <span className="font-mono text-[10px] font-bold">Verify</span>
                                    <div className="w-10 h-[1px] bg-black group-hover:bg-emerald-cta" />
                                </div>
                            </button>
                        </form>
                    </div>

                    <div className="space-y-12">
                        <span className="font-mono text-[10px] text-black font-bold block mb-6 px-4 border-l-2 border-emerald-cta">Communication</span>
                        <div className="flex flex-col gap-6 font-medium text-sm text-black">
                            <Link href="#" className="hover:text-emerald-cta transition-colors">Instagram @earth.studio</Link>
                            <Link href="#" className="hover:text-emerald-cta transition-colors">Pinterest / Editorial Archive</Link>
                            <Link href="#" className="hover:text-emerald-cta transition-colors">Vimeo / Campaigns</Link>
                        </div>
                    </div>

                    <div className="space-y-12">
                        <span className="font-mono text-[10px] text-black font-bold block mb-6 px-4 border-l-2 border-emerald-cta">Information</span>
                        <div className="flex flex-col gap-6 font-medium text-sm text-black">
                            <Link href="#" className="hover:text-emerald-cta transition-colors">Shipping & Logistics</Link>
                            <Link href="#" className="hover:text-emerald-cta transition-colors">Terms of Presence</Link>
                            <Link href="#" className="hover:text-emerald-cta transition-colors">Sustainability Protocol</Link>
                        </div>
                    </div>
                </div>

                {/* Closing Mark */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-12 pt-24 border-t border-black/20 relative">
                    <div className="space-y-4">
                        <p className="font-mono text-[10px] tracking-[0.5em] text-black font-bold">STHLM / INDO STUDIO — 2026</p>
                        <p className="font-mono text-[9px] text-black font-medium">All architectural assets protected under international copyright.</p>
                    </div>

                    <div className="flex items-center gap-12 text-black font-bold">
                        <span className="font-mono text-[9px]">Design / Antigravity</span>
                        <div className="w-px h-10 bg-black/20" />
                        <span className="font-mono text-[9px]">Typeface / Space Mono & Playfair</span>
                    </div>

                    {/* Large background watermarks - slightly more visible but still watermarks */}
                    <h1 className="font-serif text-[12vw] leading-none tracking-tighter absolute -bottom-16 right-0 pointer-events-none opacity-[0.05] text-black italic">STUDIO</h1>
                </div>
            </div>
        </footer>
    );
}
