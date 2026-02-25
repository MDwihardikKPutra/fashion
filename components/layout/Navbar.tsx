"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Search } from "lucide-react";

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-[100] pad-x py-10 pointer-events-none">
            <div className="max-w-screen-2xl mx-auto flex items-center justify-between pointer-events-auto">
                <Link href="/" className="mix-blend-difference">
                    <h1 className="font-mono text-[11px] text-white tracking-[0.3em]">
                        EARTH STUDIO<span className="opacity-40 ml-1">®</span>
                    </h1>
                </Link>

                <div className="hidden lg:flex items-center gap-16">
                    {["Journal", "Archive", "Stockists", "About"].map((item) => (
                        <Link key={item} href="#" className="font-caps text-white/40 hover:text-white transition-all duration-700 hover:tracking-widest-xl">
                            {item}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-10">
                    <button className="opacity-30 hover:opacity-100 transition-opacity text-white">
                        <Search size={14} strokeWidth={1} />
                    </button>
                    <button className="group flex items-center gap-3 text-white">
                        <span className="font-mono text-[9px] opacity-30 group-hover:opacity-100 transition-opacity">Menu</span>
                        <div className="w-8 h-[1px] bg-white/10 group-hover:bg-white transition-all duration-500" />
                        <span className="font-mono text-[9px] opacity-30 group-hover:opacity-100 transition-opacity">03</span>
                    </button>
                </div>
            </div>
        </nav>
    );
}
