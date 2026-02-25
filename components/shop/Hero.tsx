"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={ref} className="relative h-[110vh] w-full bg-[#0a0a0a] overflow-hidden flex items-center">
            {/* Background with deepened contrast */}
            <motion.div style={{ y, scale, opacity }} className="absolute inset-0 overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2600&auto=format&fit=crop"
                    alt="Campaign Narrative"
                    fill
                    className="object-cover grayscale-[10%]"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/20" />
            </motion.div>

            {/* Hero Content - Standardized Spacing */}
            <div className="relative z-10 w-full max-w-screen-2xl pad-x h-full flex flex-col justify-end pb-32">
                <div className="max-w-4xl space-y-16">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="font-mono text-white/40 block mb-8 tracking-[0.4em]">Vol. 04 / Core Archive</span>
                        <h1 className="text-[13vw] md:text-[9vw] font-serif text-white leading-[0.85] tracking-tightest">
                            Silent <br />
                            <span className="italic font-light text-white/50 lowercase">dialogue</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 2 }}
                        className="flex flex-col md:flex-row md:items-center gap-12 md:gap-24"
                    >
                        <p className="text-white/30 text-[10px] md:text-xs font-light max-w-[320px] leading-relaxed border-l border-white/5 pl-10">
                            A study in architectural reduction. Exploring the delicate tension between organic materiality and structured form.
                        </p>
                        <button className="group flex items-center gap-6 text-white hover:text-white/70 transition-all duration-700">
                            <span className="font-caps group-hover:tracking-widest-xl transition-all">Enter Space</span>
                            <div className="w-20 h-[1px] bg-white/10 group-hover:w-32 group-hover:bg-white transition-all duration-700" />
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Refined Scroll Indicator */}
            <div className="absolute right-12 bottom-0 h-40 flex flex-col items-center gap-8">
                <span className="font-mono text-white/10 text-[9px] vertical-rl">Discovery</span>
                <div className="w-[1px] h-full bg-gradient-to-t from-white/20 to-transparent" />
            </div>
        </section>
    );
}
