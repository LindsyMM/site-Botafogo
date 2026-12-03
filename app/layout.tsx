import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Botafogo • Glorioso",
  description: "Aula prática de Next.js",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className="antialiased bg-black">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
} 
