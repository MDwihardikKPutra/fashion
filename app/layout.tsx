import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Earth Fashion | Sustainable Style",
    description: "Modern, high-end fashion e-commerce featuring dynamic collections.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased selection:bg-sage-green/30">
                {children}
            </body>
        </html>
    );
}
