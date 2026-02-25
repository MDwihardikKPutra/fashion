"use client";

import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, ChevronDown, Check } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface FilterSidebarProps {
    activeCategory: string;
    onCategoryChange: (category: string) => void;
    activeSort: string;
    onSortChange: (sort: string) => void;
}

export function FilterSidebar({
    activeCategory,
    onCategoryChange,
    activeSort,
    onSortChange
}: FilterSidebarProps) {
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);

    const filters = [
        {
            name: "Category",
            options: ["All", "Outerwear", "Tops", "Bottoms", "Accessories", "Women"],
            active: activeCategory,
            onChange: onCategoryChange
        },
        {
            name: "Sort By",
            options: ["Featured", "Price: Low to High", "Price: High to Low"],
            active: activeSort,
            onChange: onSortChange
        },
    ];

    return (
        <div className="bg-white px-8 md:px-12 border-b border-forest-green/5">
            <div className="max-w-screen-2xl mx-auto flex items-center justify-between py-8">
                <div className="flex items-center gap-12">
                    <div className="flex items-center gap-3">
                        <SlidersHorizontal size={14} strokeWidth={1.5} className="text-forest-green/40" />
                        <span className="font-caps text-forest-green">Refine Selection</span>
                    </div>

                    <div className="hidden lg:flex gap-10">
                        {filters.map((filter) => (
                            <div
                                key={filter.name}
                                className="relative"
                                onMouseEnter={() => setOpenDropdown(filter.name)}
                                onMouseLeave={() => setOpenDropdown(null)}
                            >
                                <button
                                    className={cn(
                                        "flex items-center gap-2 font-caps transition-all duration-300 py-2",
                                        openDropdown === filter.name ? "text-forest-green" : "text-forest-green/30 hover:text-forest-green"
                                    )}
                                >
                                    {filter.name}: <span className="text-emerald-cta opacity-100 font-bold ml-1">{filter.active}</span>
                                </button>

                                <AnimatePresence>
                                    {openDropdown === filter.name && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 5 }}
                                            className="absolute top-full left-0 bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-forest-green/5 min-w-[220px] py-6 z-50"
                                        >
                                            {filter.options.map((option) => (
                                                <button
                                                    key={option}
                                                    onClick={() => {
                                                        filter.onChange(option);
                                                        setOpenDropdown(null);
                                                    }}
                                                    className="w-full flex items-center justify-between px-8 py-3 font-caps text-left hover:bg-off-white transition-colors"
                                                >
                                                    <span className={filter.active === option ? "text-forest-green" : "text-forest-green/40"}>
                                                        {option}
                                                    </span>
                                                    {filter.active === option && <Check size={10} className="text-emerald-cta" />}
                                                </button>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="font-caps text-forest-green/20">
                    Showing 12 Results
                </div>
            </div>
        </div>
    );
}
