/*
 * ÓTICA TOPVER — Home Page
 * Design: "Noir Couture" — Art Deco Noir + Boutique de Alta Costura
 * Sections: Hero (split-screen), Diferenciais (Bento Grid), Catálogo, Prova Social, Localização
 */

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trackWhatsAppClick, trackCategoryView } from "@/lib/tracking";
import { useTheme } from "@/contexts/ThemeContext";
import {
  Award,
  Clock,
  Eye,
  Heart,
  MapPin,
  Phone,
  Shield,
  Sparkles,
  Star,
  Truck,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";

const WHATSAPP_NUMBER = "5511999999999";
const WHATSAPP_MESSAGE = encodeURIComponent("Olá! Gostaria de falar com um especialista da Ótica TopVer.");

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663687822829/D7Mjjo2zDev7kgF4f6EkMZ/hero-woman-glasses-89tEjMVdCNdhDP9Aa27gRS.webp";

const categories = [
  {
    slug: "grau",
    label: "Óculos de Grau",
    description: "Precisão e elegância para sua visão",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663687822829/D7Mjjo2zDev7kgF4f6EkMZ/grau-lookbook-mkN8Y9pYC4Hw4xd99rWxh4.webp",
    count: "120+ modelos",
  },
  {
    slug: "sol",
    label: "Óculos de Sol",
    description: "Proteção UV com estilo premium",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663687822829/D7Mjjo2zDev7kgF4f6EkMZ/sol-lookbook-ELxpyWmvyHEQtxU8ecx3Fw.webp",
    count: "80+ modelos",
  },
  {
    slug: "infantil",
    label: "Infantil",
    description: "Conforto e segurança para os pequenos",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663687822829/D7Mjjo2zDev7kgF4f6EkMZ/infantil-lookbook-DmD6skY4VEyheLXdsTTYF8.webp",
    count: "50+ modelos",
  },
  {
    slug: "lentes",
    label: "Lentes Especiais",
    description: "Tecnologia de ponta para sua visão",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663687822829/D7Mjjo2zDev7kgF4f6EkMZ/lentes-lookbook-6Ezg2TnoUwAw8LABzLTWCX.webp",
    count: "Sob medida",
  },
];

const diferenciais = [
  {
    icon: Eye,
    title: "Exame de Vista Gratuito",
    description: "Consulta completa com optometristas certificados sem custo adicional.",
    size: "large",
  },
  {
    icon: Award,
    title: "Marcas Premium",
    description: "Ray-Ban, Oakley, Versace e muito mais.",
    size: "small",
  },
  {
    icon: Clock,
    title: "Entrega em 24h",
    description: "Lentes prontas no mesmo dia para casos urgentes.",
    size: "small",
  },
  {
    icon: Shield,
    title: "Garantia Total",
    description: "1 ano de garantia em todos os produtos com assistência técnica especializada.",
    size: "medium",
  },
  {
    icon: Sparkles,
    title: "Lentes Antirreflexo",
    description: "Tecnologia avançada para máximo conforto visual.",
    size: "small",
  },
  {
    icon: Heart,
    title: "Atendimento Personalizado",
    description: "Especialistas dedicados a encontrar o óculos perfeito para o seu rosto e estilo de vida.",
    size: "large",
  },
  {
    icon: Users,
    title: "+5.000 Clientes",
    description: "Satisfeitos e com visão transformada.",
    size: "small",
  },
  {
    icon: Zap,
    title: "Ajuste Imediato",
    description: "Regulagem e ajustes na hora.",
    size: "small",
  },
];

const reviews = [
  {
    name: "Ana Carolina M.",
    rating: 5,
    text: "Atendimento impecável! Me ajudaram a escolher o óculos perfeito para o meu rosto. A qualidade das lentes é excepcional.",
    date: "há 2 semanas",
    isLocalGuide: true,
    avatar: "AC",
  },
  {
    name: "Roberto Silva",
    rating: 5,
    text: "Exame de vista gratuito e muito preciso. Fui atendido com atenção e saí com meu óculos no mesmo dia. Recomendo muito!",
    date: "há 1 mês",
    isLocalGuide: false,
    avatar: "RS",
  },
  {
    name: "Fernanda Oliveira",
    rating: 5,
    text: "Lugar incrível! Variedade enorme de armações, preços justos e equipe super atenciosa. Minha família toda compra aqui.",
    date: "há 3 semanas",
    isLocalGuide: true,
    avatar: "FO",
  },
  {
    name: "Marcos Pereira",
    rating: 5,
    text: "Profissionalismo de alto nível. As lentes especiais que fizeram para mim são perfeitas. Visão transformada!",
    date: "há 2 meses",
    isLocalGuide: false,
    avatar: "MP",
  },
  {
    name: "Juliana Costa",
    rating: 5,
    text: "Comprei óculos de sol e de grau. Qualidade premium, atendimento personalizado e entrega super rápida. Nota 10!",
    date: "há 1 semana",
    isLocalGuide: true,
    avatar: "JC",
  },
];

function AnimatedSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.65, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const { theme } = useTheme();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleWhatsApp = (source: string) => {
    trackWhatsAppClick(source);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`, "_blank");
  };

  const handleCategoryClick = (slug: string) => {
    trackCategoryView(slug);
  };

  return (
    <div className="min-h-screen">
      <Header />

      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="Mulher elegante usando óculos modernos"
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
          <div
            className="absolute inset-0"
            style={{
              background: theme === "dark"
                ? "linear-gradient(105deg, rgba(15,15,15,0.92) 0%, rgba(15,15,15,0.75) 50%, rgba(15,15,15,0.2) 100%)"
                : "linear-gradient(105deg, rgba(249,249,249,0.92) 0%, rgba(249,249,249,0.72) 50%, rgba(249,249,249,0.1) 100%)",
            }}
          />
        </div>

        {/* Content */}
        <div className="container relative z-10 pt-28 pb-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase mb-6 px-4 py-2 rounded-full"
                style={{
                  color: "#D4AF37",
                  border: "1px solid rgba(212,175,55,0.35)",
                  background: "rgba(212,175,55,0.08)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <Sparkles size={12} />
                Excelência em Óptica
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Visão que{" "}
              <span className="text-gold-gradient italic">Transforma</span>
              <br />
              <span className="text-foreground/80">sua Vida</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-lg text-foreground/65 leading-relaxed mb-10 max-w-lg"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Óculos de grau, sol, infantil e lentes especiais com atendimento personalizado e qualidade premium. Seu estilo, sua visão.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={() => handleWhatsApp("hero_primary")}
                className="btn-gold btn-whatsapp px-8 py-4 rounded-full text-base font-semibold flex items-center justify-center gap-3"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Falar com Especialista
              </button>
              <Link href="/categoria/grau">
                <button className="btn-gold-outline px-8 py-4 rounded-full text-base font-semibold">
                  Ver Catálogo
                </button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-8 mt-12 pt-8"
              style={{ borderTop: "1px solid rgba(212,175,55,0.2)" }}
            >
              {[
                { value: "5.000+", label: "Clientes" },
                { value: "15 anos", label: "Experiência" },
                { value: "4.9★", label: "Google" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-xl font-bold text-gold-gradient" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-foreground/50 mt-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-widest uppercase text-foreground/30" style={{ fontFamily: "'Inter', sans-serif" }}>
            Scroll
          </span>
          <div className="w-px h-12 relative overflow-hidden" style={{ background: "rgba(212,175,55,0.2)" }}>
            <motion.div
              className="absolute top-0 left-0 w-full"
              style={{ height: "40%", background: "#D4AF37" }}
              animate={{ y: ["-100%", "300%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </section>

      {/* ===== DIFERENCIAIS BENTO GRID ===== */}
      <section className="py-24" style={{ background: theme === "dark" ? "#0a0a0a" : "#f4f4f4" }}>
        <div className="container">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-xs font-semibold tracking-widest uppercase mb-3 block" style={{ color: "#D4AF37", fontFamily: "'Inter', sans-serif" }}>
                Por que nos escolher
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Nossos <span className="text-gold-gradient italic">Diferenciais</span>
              </h2>
              <div className="gold-line w-24 mx-auto mt-4" />
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px]">
            {/* Large card 1 */}
            <AnimatedSection delay={0.05}>
              <div
                className="col-span-2 row-span-2 rounded-2xl p-8 flex flex-col justify-end card-hover h-full"
                style={{
                  background: theme === "dark"
                    ? "linear-gradient(135deg, #1a1a0a 0%, #0f0f0f 100%)"
                    : "linear-gradient(135deg, #fffbf0 0%, #f9f9f9 100%)",
                  border: "1px solid rgba(212,175,55,0.2)",
                }}
              >
                <Eye size={36} style={{ color: "#D4AF37", marginBottom: "1rem" }} />
                <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Exame de Vista Gratuito
                </h3>
                <p className="text-foreground/60 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Consulta completa com optometristas certificados sem custo adicional. Sua saúde visual em boas mãos.
                </p>
              </div>
            </AnimatedSection>

            {/* Small cards */}
            {[
              { icon: Award, title: "Marcas Premium", desc: "Ray-Ban, Oakley, Versace e mais" },
              { icon: Clock, title: "Entrega em 24h", desc: "Lentes prontas no mesmo dia" },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={0.1 + i * 0.05}>
                <div
                  className="rounded-2xl p-6 flex flex-col justify-between card-hover h-full"
                  style={{
                    background: theme === "dark" ? "#141414" : "#ffffff",
                    border: "1px solid rgba(212,175,55,0.15)",
                  }}
                >
                  <item.icon size={24} style={{ color: "#D4AF37" }} />
                  <div>
                    <h3 className="text-base font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {item.title}
                    </h3>
                    <p className="text-xs text-foreground/50" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}

            {/* Medium card */}
            <AnimatedSection delay={0.2}>
              <div
                className="col-span-2 rounded-2xl p-6 flex items-center gap-6 card-hover h-full"
                style={{
                  background: "linear-gradient(135deg, rgba(212,175,55,0.15) 0%, rgba(212,175,55,0.05) 100%)",
                  border: "1px solid rgba(212,175,55,0.3)",
                }}
              >
                <Shield size={40} style={{ color: "#D4AF37", flexShrink: 0 }} />
                <div>
                  <h3 className="text-xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Garantia Total
                  </h3>
                  <p className="text-sm text-foreground/60" style={{ fontFamily: "'Inter', sans-serif" }}>
                    1 ano de garantia em todos os produtos com assistência técnica especializada.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Small cards row 2 */}
            {[
              { icon: Sparkles, title: "Antirreflexo", desc: "Tecnologia avançada" },
              { icon: Truck, title: "Frete Grátis", desc: "Para toda a cidade" },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={0.25 + i * 0.05}>
                <div
                  className="rounded-2xl p-6 flex flex-col justify-between card-hover h-full"
                  style={{
                    background: theme === "dark" ? "#141414" : "#ffffff",
                    border: "1px solid rgba(212,175,55,0.15)",
                  }}
                >
                  <item.icon size={24} style={{ color: "#D4AF37" }} />
                  <div>
                    <h3 className="text-base font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {item.title}
                    </h3>
                    <p className="text-xs text-foreground/50" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}

            {/* Large card 2 */}
            <AnimatedSection delay={0.3}>
              <div
                className="col-span-2 row-span-2 rounded-2xl p-8 flex flex-col justify-end card-hover h-full"
                style={{
                  background: theme === "dark"
                    ? "linear-gradient(135deg, #0f0f1a 0%, #0f0f0f 100%)"
                    : "linear-gradient(135deg, #f0f4ff 0%, #f9f9f9 100%)",
                  border: "1px solid rgba(212,175,55,0.2)",
                }}
              >
                <Heart size={36} style={{ color: "#D4AF37", marginBottom: "1rem" }} />
                <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Atendimento Personalizado
                </h3>
                <p className="text-foreground/60 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Especialistas dedicados a encontrar o óculos perfeito para o seu rosto e estilo de vida.
                </p>
              </div>
            </AnimatedSection>

            {/* Stats cards */}
            {[
              { icon: Users, title: "+5.000", desc: "Clientes satisfeitos" },
              { icon: Zap, title: "Ajuste Imediato", desc: "Regulagem na hora" },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={0.35 + i * 0.05}>
                <div
                  className="rounded-2xl p-6 flex flex-col justify-between card-hover h-full"
                  style={{
                    background: theme === "dark" ? "#141414" : "#ffffff",
                    border: "1px solid rgba(212,175,55,0.15)",
                  }}
                >
                  <item.icon size={24} style={{ color: "#D4AF37" }} />
                  <div>
                    <h3 className="text-base font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {item.title}
                    </h3>
                    <p className="text-xs text-foreground/50" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATÁLOGO PREMIUM ===== */}
      <section className="py-24">
        <div className="container">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-xs font-semibold tracking-widest uppercase mb-3 block" style={{ color: "#D4AF37", fontFamily: "'Inter', sans-serif" }}>
                Explore nossas coleções
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Catálogo <span className="text-gold-gradient italic">Premium</span>
              </h2>
              <p className="text-foreground/60 max-w-lg mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
                Selecione uma categoria para explorar nosso portfólio completo com as melhores marcas e modelos.
              </p>
              <div className="gold-line w-24 mx-auto mt-4" />
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <AnimatedSection key={cat.slug} delay={i * 0.08}>
                <Link href={`/categoria/${cat.slug}`}>
                  <div
                    className="group relative rounded-2xl overflow-hidden cursor-pointer"
                    style={{ aspectRatio: "3/4" }}
                    onClick={() => handleCategoryClick(cat.slug)}
                    onMouseEnter={() => setActiveCategory(cat.slug)}
                    onMouseLeave={() => setActiveCategory(null)}
                  >
                    <img
                      src={cat.image}
                      alt={cat.label}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Overlay */}
                    <div
                      className="absolute inset-0 transition-all duration-300"
                      style={{
                        background: activeCategory === cat.slug
                          ? "linear-gradient(0deg, rgba(15,15,15,0.9) 0%, rgba(15,15,15,0.3) 60%, transparent 100%)"
                          : "linear-gradient(0deg, rgba(15,15,15,0.75) 0%, rgba(15,15,15,0.1) 60%, transparent 100%)",
                      }}
                    />
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="text-xs font-semibold tracking-widest uppercase block mb-1" style={{ color: "#D4AF37", fontFamily: "'Inter', sans-serif" }}>
                        {cat.count}
                      </span>
                      <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {cat.label}
                      </h3>
                      <p className="text-sm text-white/60 mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
                        {cat.description}
                      </p>
                      <span
                        className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase px-4 py-2 rounded-full transition-all duration-300"
                        style={{
                          background: "rgba(212,175,55,0.15)",
                          border: "1px solid rgba(212,175,55,0.4)",
                          color: "#D4AF37",
                          transform: activeCategory === cat.slug ? "translateY(0)" : "translateY(4px)",
                        }}
                      >
                        Ver Coleção →
                      </span>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROVA SOCIAL ===== */}
      <section className="py-24" style={{ background: theme === "dark" ? "#0a0a0a" : "#f4f4f4" }}>
        <div className="container">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-xs font-semibold tracking-widest uppercase mb-3 block" style={{ color: "#D4AF37", fontFamily: "'Inter', sans-serif" }}>
                O que dizem nossos clientes
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                Avaliações <span className="text-gold-gradient italic">Google</span>
              </h2>
              <div className="flex items-center justify-center gap-1 mt-3 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="#D4AF37" style={{ color: "#D4AF37" }} />
                ))}
                <span className="ml-2 text-lg font-bold text-gold-gradient" style={{ fontFamily: "'Playfair Display', serif" }}>4.9</span>
                <span className="text-foreground/50 text-sm ml-1" style={{ fontFamily: "'Inter', sans-serif" }}>(+200 avaliações)</span>
              </div>
              <div className="gold-line w-24 mx-auto mt-4" />
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((review, i) => (
              <AnimatedSection key={review.name} delay={i * 0.07}>
                <div
                  className="rounded-2xl p-6 card-hover h-full"
                  style={{
                    background: theme === "dark" ? "#141414" : "#ffffff",
                    border: "1px solid rgba(212,175,55,0.15)",
                  }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                        style={{ background: "linear-gradient(135deg, #D4AF37, #A88A20)", color: "#0f0f0f" }}
                      >
                        {review.avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                          {review.name}
                        </div>
                        {review.isLocalGuide && (
                          <span
                            className="text-xs flex items-center gap-1"
                            style={{ color: "#D4AF37", fontFamily: "'Inter', sans-serif" }}
                          >
                            <MapPin size={10} />
                            Local Guide
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(review.rating)].map((_, j) => (
                        <Star key={j} size={12} fill="#D4AF37" style={{ color: "#D4AF37" }} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-foreground/70 leading-relaxed mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
                    "{review.text}"
                  </p>
                  <span className="text-xs text-foreground/40" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {review.date}
                  </span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LOCALIZAÇÃO & CONTATO ===== */}
      <section className="py-24">
        <div className="container">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-xs font-semibold tracking-widest uppercase mb-3 block" style={{ color: "#D4AF37", fontFamily: "'Inter', sans-serif" }}>
                Venha nos visitar
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Nossa <span className="text-gold-gradient italic">Localização</span>
              </h2>
              <div className="gold-line w-24 mx-auto mt-4" />
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
            {/* Info */}
            <AnimatedSection delay={0.1}>
              <div
                className="lg:col-span-2 rounded-2xl p-8 flex flex-col justify-between h-full"
                style={{
                  background: theme === "dark" ? "#141414" : "#ffffff",
                  border: "1px solid rgba(212,175,55,0.2)",
                }}
              >
                <div>
                  <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Ótica TopVer
                  </h3>
                  <div className="space-y-5">
                    {[
                      { icon: MapPin, label: "Endereço", value: "Rua das Flores, 123\nSão Paulo — SP, 01310-100" },
                      { icon: Clock, label: "Horário", value: "Seg–Sex: 9h às 19h\nSáb: 9h às 17h" },
                      { icon: Phone, label: "Telefone", value: "(11) 99999-9999" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-start gap-4">
                        <div
                          className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                          style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)" }}
                        >
                          <item.icon size={15} style={{ color: "#D4AF37" }} />
                        </div>
                        <div>
                          <div className="text-xs font-semibold tracking-wide uppercase text-foreground/40 mb-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>
                            {item.label}
                          </div>
                          <div className="text-sm text-foreground/80 whitespace-pre-line" style={{ fontFamily: "'Inter', sans-serif" }}>
                            {item.value}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <div className="gold-line mb-6" />
                  <button
                    onClick={() => handleWhatsApp("location_section")}
                    className="btn-gold w-full py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Agendar Visita
                  </button>
                </div>
              </div>
            </AnimatedSection>

            {/* Map */}
            <AnimatedSection delay={0.2}>
              <div
                className="lg:col-span-3 rounded-2xl overflow-hidden"
                style={{
                  border: "1px solid rgba(212,175,55,0.2)",
                  minHeight: "400px",
                }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975!2d-46.6540!3d-23.5505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAxLjgiUyA0NsKwMzknMTQuNCJX!5e0!3m2!1spt-BR!2sbr!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "400px", filter: theme === "dark" ? "invert(90%) hue-rotate(180deg)" : "none" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização Ótica TopVer"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section
        className="py-20"
        style={{
          background: "linear-gradient(135deg, #0f0f0f 0%, #1a1500 50%, #0f0f0f 100%)",
        }}
      >
        <div className="container text-center">
          <AnimatedSection>
            <span className="text-xs font-semibold tracking-widest uppercase mb-4 block" style={{ color: "#D4AF37", fontFamily: "'Inter', sans-serif" }}>
              Pronto para transformar sua visão?
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Agende sua Consulta <span className="text-gold-gradient italic">Gratuita</span>
            </h2>
            <p className="text-white/50 max-w-lg mx-auto mb-10" style={{ fontFamily: "'Inter', sans-serif" }}>
              Exame de vista completo sem custo. Nossos especialistas estão prontos para atendê-lo com excelência.
            </p>
            <button
              onClick={() => handleWhatsApp("final_cta")}
              className="btn-gold btn-whatsapp px-10 py-4 rounded-full text-base font-semibold inline-flex items-center gap-3"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Falar com Especialista Agora
            </button>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
