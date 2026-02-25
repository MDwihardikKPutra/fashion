"use client";

import { useState } from "react";
import { products, Product } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { QuickView } from "./QuickView";
import { AnimatePresence, motion } from "framer-motion";

export function ProductGrid() {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    return (
        <section className="bg-white pad-y pad-x">
            <div className="max-w-screen-2xl mx-auto">
                {/* Harmonized Header */}
                <div className="mb-40 flex flex-col md:flex-row justify-between items-end gap-16">
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-4"
                        >
                            <div className="w-10 h-[1px] bg-black/10" />
                            <span className="font-mono text-black/30">Catalogue / Stock</span>
                        </motion.div>
                        <h2 className="text-[10vw] md:text-[6vw] font-serif leading-[0.85] tracking-tightest">Selected <br /> Works</h2>
                    </div>
                    <div className="max-w-[340px] space-y-6 text-right md:text-left">
                        <p className="font-mono text-[9px] text-black/40 leading-relaxed uppercase tracking-widest">
                            A precise inventory of archetypal garments, refined through rigorous materiality. Each piece is numbered and limited.
                        </p>
                        <div className="w-full h-px bg-black/5" />
                    </div>
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-48">
                    {products.map((product, index) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            index={index}
                            onClick={() => setSelectedProduct(product)}
                        />
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedProduct && (
                    <QuickView
                        product={selectedProduct}
                        onClose={() => setSelectedProduct(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
}
