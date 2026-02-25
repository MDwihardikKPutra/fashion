export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    image: string;
    imageAlt: string;
    description: string;
    materials: string[];
    colors: string[];
    sizes: string[];
}

export const products: Product[] = [
    {
        id: "1",
        name: "Pure Wool Oversized Coat",
        category: "Outerwear",
        price: 890,
        image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=1600&auto=format&fit=crop",
        imageAlt: "Pure Wool Oversized Coat",
        description: "An oversized coat crafted from 100% premium wool, featuring a dramatic silhouette.",
        materials: ["100% Virgin Wool", "Silk Lining"],
        colors: ["Moss Green", "Charcoal"],
        sizes: ["XS", "S", "M", "L"],
    },
    {
        id: "2",
        name: "Silk Wrap Blouse",
        category: "Tops",
        price: 340,
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop",
        imageAlt: "Silk Wrap Blouse",
        description: "Elegant wrap blouse made from sand-washed silk.",
        materials: ["100% Silk"],
        colors: ["Cream", "Sage"],
        sizes: ["S", "M", "L"],
    },
    {
        id: "3",
        name: "Linen Tapered Trousers",
        category: "Bottoms",
        price: 245,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1600&auto=format&fit=crop",
        imageAlt: "Linen Tapered Trousers",
        description: "High-waisted trousers with sharp pleats.",
        materials: ["100% Linen"],
        colors: ["Earth Brown"],
        sizes: ["24", "26", "28"],
    },
    {
        id: "4",
        name: "Minimalist Leather Tote",
        category: "Accessories",
        price: 420,
        image: "https://images.unsplash.com/photo-1584917671240-a73033d62282?q=80&w=1600&auto=format&fit=crop",
        imageAlt: "Leather Tote",
        description: "Structured tote bag in vegetable-tanned leather.",
        materials: ["100% Genuine Leather"],
        colors: ["Black", "Cognac"],
        sizes: ["One Size"],
    },
    {
        id: "5",
        name: "Cashmere Oversized Scarf",
        category: "Accessories",
        price: 185,
        image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=1600&auto=format&fit=crop",
        imageAlt: "Cashmere Scarf",
        description: "Soft cashmere scarf.",
        materials: ["100% Cashmere"],
        colors: ["Grey"],
        sizes: ["One Size"],
    },
    {
        id: "6",
        name: "Structured Cotton Shirt",
        category: "Tops",
        price: 195,
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?q=80&w=1600&auto=format&fit=crop",
        imageAlt: "Cotton Shirt",
        description: "Crisp cotton shirt with a structured fit.",
        materials: ["100% Organic Cotton"],
        colors: ["White"],
        sizes: ["S", "M", "L"],
    },
    {
        id: "7",
        name: "Wool Tailored Blazer",
        category: "Outerwear",
        price: 650,
        image: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?q=80&w=1600&auto=format&fit=crop",
        imageAlt: "Tailored Blazer",
        description: "Classic tailored blazer.",
        materials: ["100% Wool"],
        colors: ["Charcoal"],
        sizes: ["38", "40", "42"],
    },
    {
        id: "8",
        name: "Silk Slip Dress",
        category: "Dress",
        price: 480,
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600&auto=format&fit=crop",
        imageAlt: "Silk Slip Dress",
        description: "Minimalist silk slip dress.",
        materials: ["100% Silk"],
        colors: ["Champagne"],
        sizes: ["XS", "S", "M"],
    },
];
