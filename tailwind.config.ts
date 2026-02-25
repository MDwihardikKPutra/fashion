import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                "forest-green": "#14241D",
                "sage-green": "#9CA38F",
                "off-white": "#FAFAED",
                "emerald-cta": "#065F46",
                "emerald-dark": "#022C22",
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                serif: ["Playfair Display", "serif"],
            },
        },
    },
    plugins: [],
};
export default config;
