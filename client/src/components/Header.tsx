/*
 * ÓTICA TOPVER — Header Component
 * Design: Glassmorphism navbar, gold accents, dark/light toggle
 * Sticky with backdrop-blur on scroll
 */

import { useTheme } from "@/contexts/ThemeContext";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { trackWhatsAppClick } from "@/lib/tracking";

const WHATSAPP_NUMBER = "5511999999999";
const WHATSAPP_MESSAGE = encodeURIComponent("Olá! Gostaria de falar com um especialista da Ótica TopVer.");

const navLinks = [
  { label: "Início", href: "/" },
  { label: "Óculos de Grau", href: "/categoria/grau" },
  { label: "Óculos de Sol", href: "/categoria/sol" },
  { label: "Infantil", href: "/categoria/infantil" },
  { label: "Lentes Especiais", href: "/categoria/lentes" },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const handleWhatsApp = () => {
    trackWhatsAppClick("header_cta");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`, "_blank");
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass-nav border-b border-[#D4AF37]/20 shadow-lg shadow-black/10"
            : "bg-transparent"
        }`}
        style={{
          backgroundColor: scrolled
            ? theme === "dark"
              ? "rgba(15,15,15,0.85)"
              : "rgba(249,249,249,0.85)"
            : "transparent",
        }}
      >
        <div className="container">
          <div className="flex items-center justify-between h-16 md:h-20">
            
            {/* ESPAÇO DO LOGOTIPO */}
            <Link href="/">
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="relative flex items-center justify-center">
                  <img 
                    src="/public/logo.png" // Certifique-se de colocar a imagem na pasta public raiz ou ajustar o caminho
                    alt="Ótica TopVer Logo" 
                    className="h-10 md:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      // Se a imagem não carregar, esconde o elemento img para não mostrar o ícone de quebrado
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                
                {/* Texto da Marca ao lado da Logo */}
                <div className="flex flex-col leading-none">
                  <span
                    className="font-serif font-bold text-lg tracking-tight"
                    style={{ fontFamily: "'Playfair Display', serif", color: "#D4AF37" }}
                  >
                    Ótica
                  </span>
                  <span
                    className="font-serif font-bold text-lg tracking-widest -mt-1 text-foreground"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    TopVer
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className={`text-sm font-medium tracking-wide transition-colors duration-200 relative group ${
                      location === link.href
                        ? "text-[#D4AF37]"
                        : "text-foreground/70 hover:text-foreground"
                    }`}
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-px transition-all duration-300 ${
                        location === link.href ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                      style={{ background: "#D4AF37" }}
                    />
                  </span>
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                style={{
                  background: theme === "dark" ? "rgba(212,175,55,0.1)" : "rgba(0,0,0,0.06)",
                  border: "1px solid rgba(212,175,55,0.3)",
                }}
                aria-label="Alternar tema"
              >
                {theme === "dark" ? (
                  <Sun size={16} style={{ color: "#D4AF37" }} />
                ) : (
                  <Moon size={16} style={{ color: "#A88A20" }} />
                )}
              </button>

              {/* CTA Button */}
              <button
                onClick={handleWhatsApp}
                className="hidden md:flex btn-gold items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Falar com Especialista
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
                style={{ border: "1px solid rgba(212,175,55,0.3)" }}
                aria-label="Menu"
              >
                {menuOpen ? (
                  <X size={18} style={{ color: "#D4AF37" }} />
                ) : (
                  <Menu size={18} style={{ color: "#D4AF37" }} />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 lg:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{
          background: theme === "dark" ? "rgba(15,15,15,0.97)" : "rgba(249,249,249,0.97)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 pt-20">
          {navLinks.map((link, i) => (
            <Link key={link.href} href={link.href}>
              <span
                className={`text-2xl font-serif font-bold transition-colors duration-200 ${
                  location === link.href ? "text-[#D4AF37]" : "text-foreground/80"
                }`}
                style={{
                  fontFamily: "'Playfair Display', serif",
                  animationDelay: `${i * 60}ms`,
                }}
              >
                {link.label}
              </span>
            </Link>
          ))}
          <div className="gold-line w-32 my-2" />
          <button
            onClick={handleWhatsApp}
            className="btn-gold px-8 py-3 rounded-full text-base font-semibold flex items-center gap-2"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Falar com Especialista
          </button>
        </div>
      </div>
    </>
  );
}