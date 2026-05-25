/*
 * ÓTICA TOPVER — Category Page
 * Design: "Noir Couture" — Lookbook / Instagram-style portfolio grid
 * Each category: dedicated route /categoria/:slug with 5+ product cards
 */

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trackWhatsAppClick, trackProductClick, trackCategoryView } from "@/lib/tracking";
import { useTheme } from "@/contexts/ThemeContext";
import { ArrowLeft, ShoppingBag, Star } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link, useParams } from "wouter";
import { motion, useInView } from "framer-motion";

const WHATSAPP_NUMBER = "5511999999999";

function whatsappUrl(product: string, category: string) {
  const msg = encodeURIComponent(`Olá! Tenho interesse no produto "${product}" da categoria ${category}. Poderia me dar mais informações?`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

// ─── Category data ───────────────────────────────────────────────────────────

const categoryData: Record<string, {
  label: string;
  tagline: string;
  description: string;
  heroImage: string;
  products: {
    id: string;
    name: string;
    brand: string;
    price: string;
    tag?: string;
    image: string;
    rating: number;
  }[];
}> = {
  grau: {
    label: "Óculos de Grau",
    tagline: "Precisão que define seu estilo",
    description: "Nossa coleção de óculos de grau reúne as melhores armações do mercado, combinando tecnologia óptica de ponta com design sofisticado. Cada peça é selecionada por especialistas para garantir conforto, durabilidade e elegância.",
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663687822829/D7Mjjo2zDev7kgF4f6EkMZ/grau-lookbook-mkN8Y9pYC4Hw4xd99rWxh4.webp",
    products: [
      { id: "g1", name: "Titanium Slim Gold", brand: "Ray-Ban", price: "R$ 890", tag: "Mais Vendido", image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&q=80", rating: 5 },
      { id: "g2", name: "Classic Round Acetate", brand: "Oakley", price: "R$ 650", image: "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&q=80", rating: 5 },
      { id: "g3", name: "Executive Square", brand: "Versace", price: "R$ 1.200", tag: "Premium", image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=600&q=80", rating: 5 },
      { id: "g4", name: "Minimal Wire Frame", brand: "Prada", price: "R$ 980", image: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80", rating: 4 },
      { id: "g5", name: "Retro Aviator Gold", brand: "Carrera", price: "R$ 720", tag: "Novo", image: "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=600&q=80", rating: 5 },
      { id: "g6", name: "Cat Eye Elegance", brand: "Gucci", price: "R$ 1.450", tag: "Exclusivo", image: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80", rating: 5 },
    ],
  },
  sol: {
    label: "Óculos de Sol",
    tagline: "Proteção UV com glamour absoluto",
    description: "Proteja seus olhos com estilo. Nossa coleção de óculos de sol oferece proteção UV400 certificada em armações das marcas mais desejadas do mundo. Do clássico ao contemporâneo, encontre o modelo que expressa sua personalidade.",
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663687822829/D7Mjjo2zDev7kgF4f6EkMZ/sol-lookbook-ELxpyWmvyHEQtxU8ecx3Fw.webp",
    products: [
      { id: "s1", name: "Aviator Classic Gold", brand: "Ray-Ban", price: "R$ 780", tag: "Ícone", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80", rating: 5 },
      { id: "s2", name: "Wayfarer Black", brand: "Ray-Ban", price: "R$ 680", tag: "Clássico", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80", rating: 5 },
      { id: "s3", name: "Oversized Glamour", brand: "Versace", price: "R$ 1.350", tag: "Luxo", image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&q=80", rating: 5 },
      { id: "s4", name: "Sport Performance", brand: "Oakley", price: "R$ 920", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80", rating: 4 },
      { id: "s5", name: "Retro Round Tortoise", brand: "Persol", price: "R$ 1.100", tag: "Novo", image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=600&q=80", rating: 5 },
      { id: "s6", name: "Cat Eye Sunset", brand: "Prada", price: "R$ 1.600", tag: "Premium", image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&q=80", rating: 5 },
    ],
  },
  infantil: {
    label: "Óculos Infantil",
    tagline: "Cuidado e alegria para os pequenos",
    description: "Desenvolvidos especialmente para crianças, nossos óculos infantis combinam segurança, durabilidade e design divertido. Armações flexíveis, lentes com proteção UV e modelos que as crianças vão adorar usar.",
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663687822829/D7Mjjo2zDev7kgF4f6EkMZ/infantil-lookbook-DmD6skY4VEyheLXdsTTYF8.webp",
    products: [
      { id: "i1", name: "Fun Round Blue", brand: "Miraflex", price: "R$ 380", tag: "Mais Vendido", image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&q=80", rating: 5 },
      { id: "i2", name: "Flex Kids Pink", brand: "Silhouette", price: "R$ 420", image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=600&q=80", rating: 5 },
      { id: "i3", name: "Adventure Green", brand: "Nano Vista", price: "R$ 350", tag: "Resistente", image: "https://images.unsplash.com/photo-1502781252888-9143ba7f074e?w=600&q=80", rating: 4 },
      { id: "i4", name: "Classic Junior", brand: "Ray-Ban Junior", price: "R$ 480", tag: "Premium", image: "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=600&q=80", rating: 5 },
      { id: "i5", name: "Superhero Red", brand: "Miraflex", price: "R$ 320", tag: "Novo", image: "https://images.unsplash.com/photo-1555009393-f20bdb245c4d?w=600&q=80", rating: 5 },
      { id: "i6", name: "Princess Purple", brand: "Nano Vista", price: "R$ 360", image: "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=600&q=80", rating: 5 },
    ],
  },
  lentes: {
    label: "Lentes Especiais",
    tagline: "Tecnologia de ponta para sua visão",
    description: "Nossas lentes especiais são desenvolvidas com a mais avançada tecnologia óptica. Lentes progressivas, fotossensíveis, antirreflexo e de contato — cada solução é personalizada para as necessidades únicas da sua visão.",
    heroImage: "https://d2xsxph8kpxj0f.cloudfront.net/310519663687822829/D7Mjjo2zDev7kgF4f6EkMZ/lentes-lookbook-6Ezg2TnoUwAw8LABzLTWCX.webp",
    products: [
      { id: "l1", name: "Progressiva Digital", brand: "Zeiss", price: "A partir de R$ 1.200", tag: "Premium", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80", rating: 5 },
      { id: "l2", name: "Fotossensível Transitions", brand: "Essilor", price: "A partir de R$ 850", tag: "Mais Vendido", image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=600&q=80", rating: 5 },
      { id: "l3", name: "Antirreflexo Crizal", brand: "Essilor", price: "A partir de R$ 650", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80", rating: 5 },
      { id: "l4", name: "Lente de Contato Mensal", brand: "Acuvue", price: "R$ 180/caixa", tag: "Conforto", image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&q=80", rating: 4 },
      { id: "l5", name: "Blue Light Filter", brand: "Zeiss", price: "A partir de R$ 720", tag: "Proteção Digital", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80", rating: 5 },
      { id: "l6", name: "Lente Bifocal", brand: "Hoya", price: "A partir de R$ 580", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80", rating: 5 },
    ],
  },
};

function AnimatedCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.55, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { theme } = useTheme();
  const data = categoryData[slug ?? ""];

  useEffect(() => {
    if (slug) trackCategoryView(slug);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <Header />
        <h1 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
          Categoria não encontrada
        </h1>
        <Link href="/">
          <button className="btn-gold px-6 py-3 rounded-full text-sm font-semibold">
            Voltar ao Início
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />

      {/* ===== HERO BANNER ===== */}
      <section className="relative h-[55vh] min-h-[400px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={data.heroImage}
            alt={data.label}
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(0deg, rgba(15,15,15,0.95) 0%, rgba(15,15,15,0.5) 50%, rgba(15,15,15,0.2) 100%)",
            }}
          />
        </div>

        <div className="container relative z-10 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/">
              <button className="flex items-center gap-2 text-white/50 hover:text-[#D4AF37] transition-colors mb-6 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                <ArrowLeft size={16} />
                Voltar ao início
              </button>
            </Link>
            <span className="text-xs font-semibold tracking-widest uppercase block mb-2" style={{ color: "#D4AF37", fontFamily: "'Inter', sans-serif" }}>
              Coleção
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              {data.label}
            </h1>
            <p className="text-xl text-[#D4AF37] italic" style={{ fontFamily: "'Playfair Display', serif" }}>
              {data.tagline}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== DESCRIPTION ===== */}
      <section className="py-12" style={{ background: theme === "dark" ? "#0a0a0a" : "#f4f4f4" }}>
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-foreground/65 leading-relaxed text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>
              {data.description}
            </p>
            <div className="gold-line w-24 mx-auto mt-8" />
          </div>
        </div>
      </section>

      {/* ===== LOOKBOOK GRID ===== */}
      <section className="py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                Lookbook <span className="text-gold-gradient italic">{data.label}</span>
              </h2>
              <p className="text-foreground/50 text-sm mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                {data.products.length} modelos disponíveis
              </p>
            </div>
            <button
              onClick={() => {
                trackWhatsAppClick(`category_${slug}_top`);
                window.open(whatsappUrl("catálogo completo", data.label), "_blank");
              }}
              className="btn-gold-outline px-5 py-2.5 rounded-full text-sm font-semibold hidden md:flex items-center gap-2"
            >
              <ShoppingBag size={15} />
              Ver Todos
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.products.map((product, i) => (
              <AnimatedCard key={product.id} delay={i * 0.07}>
                <div
                  className="group rounded-2xl overflow-hidden card-hover"
                  style={{
                    background: theme === "dark" ? "#141414" : "#ffffff",
                    border: "1px solid rgba(212,175,55,0.15)",
                  }}
                >
                  {/* Image */}
                  <div className="lookbook-img relative" style={{ aspectRatio: "4/3" }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = data.heroImage;
                      }}
                    />
                    {product.tag && (
                      <span
                        className="absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full"
                        style={{
                          background: "linear-gradient(135deg, #D4AF37, #A88A20)",
                          color: "#0f0f0f",
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        {product.tag}
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <span className="text-xs font-semibold tracking-wide uppercase" style={{ color: "#D4AF37", fontFamily: "'Inter', sans-serif" }}>
                          {product.brand}
                        </span>
                        <h3 className="text-base font-bold mt-0.5" style={{ fontFamily: "'Playfair Display', serif" }}>
                          {product.name}
                        </h3>
                      </div>
                      <div className="flex items-center gap-0.5 mt-1">
                        {[...Array(product.rating)].map((_, j) => (
                          <Star key={j} size={11} fill="#D4AF37" style={{ color: "#D4AF37" }} />
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <span className="text-sm font-semibold text-gold-gradient" style={{ fontFamily: "'Inter', sans-serif" }}>
                        {product.price}
                      </span>
                      <button
                        onClick={() => {
                          trackProductClick(product.name, data.label);
                          trackWhatsAppClick(`product_${product.id}`);
                          window.open(whatsappUrl(product.name, data.label), "_blank");
                        }}
                        className="btn-gold px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5"
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                        </svg>
                        Pedir no WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <div className="gold-line w-32 mx-auto mb-8" />
            <p className="text-foreground/50 mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
              Não encontrou o que procura? Fale com nossos especialistas.
            </p>
            <button
              onClick={() => {
                trackWhatsAppClick(`category_${slug}_bottom`);
                window.open(whatsappUrl("modelo personalizado", data.label), "_blank");
              }}
              className="btn-gold px-10 py-4 rounded-full text-base font-semibold inline-flex items-center gap-3"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Consultar Especialista
            </button>
          </div>
        </div>
      </section>

      {/* ===== OTHER CATEGORIES ===== */}
      <section className="py-16" style={{ background: theme === "dark" ? "#0a0a0a" : "#f4f4f4" }}>
        <div className="container">
          <h3 className="text-2xl font-bold mb-8 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            Explore outras <span className="text-gold-gradient italic">categorias</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(categoryData)
              .filter(([key]) => key !== slug)
              .map(([key, cat]) => (
                <Link key={key} href={`/categoria/${key}`}>
                  <div className="group relative rounded-xl overflow-hidden card-hover" style={{ aspectRatio: "1/1" }}>
                    <img
                      src={cat.heroImage}
                      alt={cat.label}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(15,15,15,0.8) 0%, transparent 60%)" }} />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h4 className="text-sm font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {cat.label}
                      </h4>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
