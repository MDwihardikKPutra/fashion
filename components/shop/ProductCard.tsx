"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Product } from "@/data/products";

interface ProductCardProps {
    product: Product;
    index: number;
    onClick: () => void;
}

export function ProductCard({ product, index, onClick }: ProductCardProps) {
    const isLarge = index % 4 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
            className={`relative group cursor-pointer ${isLarge ? 'md:col-span-2' : 'md:col-span-1'}`}
            onClick={onClick}
        >
            <div className={`relative overflow-hidden bg-subtle ${isLarge ? 'aspect-[1.6/1]' : 'aspect-[3/4]'}`}>
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[3000ms] ease-out"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-1000" />
            </div>

            <div className="mt-10 space-y-6 px-1">
                <div className="flex justify-between items-start border-b border-black/10 pb-6 transition-colors group-hover:border-black/30">
                    <div className="space-y-2">
                        <p className="font-mono text-[9px] text-black/40 tracking-wider">REF. {product.id.padStart(3, '0')}</p>
                        <h3 className="font-serif text-2xl text-black/90 group-hover:italic transition-all duration-700 tracking-tight">{product.name}</h3>
                    </div>
                    <div className="text-right space-y-2">
                        <p className="text-xs font-semibold text-black/80">${product.price}.00</p>
                        <p className="font-caps text-[8px] text-black/30 tracking-widest">{product.category}</p>
                    </div>
                </div>

                {/* Subtle persistent CTA for visibility */}
                <div className="flex items-center gap-4 text-black/20 group-hover:text-black transition-colors duration-700">
                    <div className="w-8 h-px bg-current" />
                    <span className="font-mono text-[8px] uppercase tracking-[0.2em]">View details</span>
                </div>
            </div>
        </motion.div>
    );
}
