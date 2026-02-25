"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { Product } from "@/data/products";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface QuickViewProps {
    product: Product;
    onClose: () => void;
}

export function QuickView({ product, onClose }: QuickViewProps) {
    const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

    return (
        <div className="fixed inset-0 z-[200] flex justify-end">
            {/* Dim Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* Immersive Slide-over Panel */}
            <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative bg-white w-full max-w-2xl h-full shadow-2xl flex flex-col"
            >
                <button
                    onClick={onClose}
                    className="absolute top-12 right-12 z-10 opacity-30 hover:opacity-100 transition-opacity"
                >
                    <X size={20} strokeWidth={1} />
                </button>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto custom-scrollbar p-12 md:p-24 space-y-24">

                    {/* Main Visual */}
                    <div className="space-y-6">
                        <div className="relative aspect-[3/4.2] overflow-hidden bg-subtle">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover grayscale-[5%]"
                            />
                        </div>
                        <p className="font-mono text-[8px] text-black/20 tracking-widest uppercase">Campaign ref / Archive {product.id}</p>
                    </div>

                    {/* Technical Details */}
                    <div className="space-y-16">
                        <div className="space-y-6">
                            <span className="font-mono text-[9px] text-emerald-cta">Limited Edition / Stockholm Online</span>
                            <h2 className="text-5xl md:text-6xl font-serif text-black/90 leading-tight">
                                {product.name}
                            </h2>
                            <p className="font-serif text-2xl opacity-30 italic">${product.price}.00</p>
                        </div>

                        <p className="text-sm font-light text-black/60 leading-relaxed max-w-md">
                            {product.description}
                        </p>

                        {/* Selection Grid */}
                        <div className="space-y-10">
                            <div className="space-y-6">
                                <div className="flex justify-between items-end border-b border-black/5 pb-4">
                                    <h4 className="font-mono text-[9px] text-black/40">Select Dimension</h4>
                                    <span className="font-mono text-[8px] opacity-20 underline cursor-pointer hover:opacity-100 transition-opacity">Guide</span>
                                </div>
                                <div className="grid grid-cols-5 gap-3">
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={cn(
                                                "h-12 flex items-center justify-center border transition-all duration-700 font-mono text-[10px]",
                                                selectedSize === size
                                                    ? "bg-black text-white border-black"
                                                    : "border-black/10 text-black/30 hover:border-black/40 hover:text-black"
                                            )}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Composition */}
                            <div className="space-y-6 pt-10 border-t border-black/5">
                                <h4 className="font-mono text-[9px] text-black/40">Composition & Care</h4>
                                <div className="flex flex-wrap gap-x-10 gap-y-4">
                                    {product.materials.map(m => (
                                        <span key={m} className="text-[11px] text-black/50 font-light flex items-center gap-2">
                                            <div className="w-1 h-1 rounded-full bg-black/10" />
                                            {m}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="pt-20">
                            <button className="group relative w-full h-16 bg-black text-white overflow-hidden transition-all duration-700 hover:tracking-[0.6em]">
                                <span className="relative z-10 font-caps">Confirm Selection</span>
                                <div className="absolute inset-0 bg-emerald-cta translate-y-full group-hover:translate-y-0 transition-transform duration-1000 ease-[0.16, 1, 0.3, 1]" />
                            </button>
                            <div className="flex justify-between items-center mt-8">
                                <p className="font-mono text-[8px] opacity-20 uppercase tracking-widest">Carbon Neutral Delivery</p>
                                <p className="font-mono text-[8px] opacity-20 uppercase tracking-widest">Archive ID {product.id}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
