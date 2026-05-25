/*
 * ÓTICA TOPVER — 404 Not Found Page
 * Design: "Noir Couture" — minimal, elegant error page
 */

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center py-32">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          >
            <div
              className="text-[10rem] font-bold leading-none mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                background: "linear-gradient(135deg, #D4AF37 0%, #E8CC6A 50%, #A88A20 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              404
            </div>
            <h1 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Página não encontrada
            </h1>
            <p className="text-foreground/50 mb-10 max-w-md mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
              A página que você procura não existe ou foi movida. Explore nossas coleções ou volte ao início.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <button className="btn-gold px-8 py-3.5 rounded-full text-sm font-semibold">
                  Voltar ao Início
                </button>
              </Link>
              <Link href="/categoria/grau">
                <button className="btn-gold-outline px-8 py-3.5 rounded-full text-sm font-semibold">
                  Ver Catálogo
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
