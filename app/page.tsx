'use client';

// DESIGN DECISIONS:
// Layout Energy: editorial
// Depth Treatment: layered
// Divider Style: D-RULE
// Typography Personality: editorial

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Scissors, 
  Layers, 
  Crown, 
  ArrowRight, 
  Phone, 
  Mail, 
  MapPin, 
  ImageOff, 
  CheckCheck, 
  Loader2, 
  Menu, 
  X, 
  Users, 
  Award, 
  CheckCircle2, 
  ChevronRight,
  TrendingUp,
  Sparkles
} from 'lucide-react';

// --- CONFIG & STRUCTURAL DATA ---
const BRAND = {
  name: "Ray's Stitches",
  tagline: "Modern African Elegance. Tailored to Perfection.",
  description: "Abuja's premier fashion house crafting high-end bespoke traditional wears, immaculate senator sets, and structured agbada designs for the modern gentleman.",
  industry: "fashion",
  region: "nigeria",
  currency: "₦"
};

const CONTACT = {
  whatsapp: "+2348104186090",
  instagram: "",
  email: "curator@raysstitches.com",
  address: "Abuja, Nigeria"
};

const PRODUCTS = [
  {
    name: "The Royal Agbada Set",
    description: "Intricately hand-embroidered, multi-piece ceremonial wear designed to command absolute presence.",
    price: "₦350,000",
    url: "https://images.unsplash.com/photo-1734406810011-b3d65bfc5a4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    name: "Signature Senator Suite",
    description: "Sharp, clean lines with custom breast pocket detailing and custom metallic press studs.",
    price: "₦65,000",
    url: "https://images.unsplash.com/photo-1552441835-820a983ce0d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    name: "Modern Structured Two-Piece",
    description: "Sleek contemporary tailoring meeting traditional Nigerian roots for high-profile daily wear.",
    price: "₦55,000",
    url: "https://images.unsplash.com/photo-1680506737757-9797a7e34cbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    name: "Classic Minimalist Kaftan",
    description: "Effortless luxury in breathable premium linen, perfectly custom-fitted.",
    price: "₦45,000",
    url: "https://images.unsplash.com/photo-1591933320290-adfceefb40be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  }
];

const FEATURES = [
  {
    title: "Master Tailoring",
    description: "Every stitch, curve, and line is customized precisely to your anatomical silhouette.",
    icon: Scissors
  },
  {
    title: "Bespoke Fabrics",
    description: "We source the finest luxury wools, breathable cashmeres, and premium polyesters globally.",
    icon: Layers
  },
  {
    title: "Regal Craftsmanship",
    description: "A meticulous integration of rich Nigerian culture with contemporary global fits.",
    icon: Crown
  }
];

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Sartorial Consultation",
    description: "We begin with style architecture, selecting premium fabrics and hand-drawn embroidery patterns tailored to your prestige."
  },
  {
    number: "02",
    title: "The Architectural Cut",
    description: "Precision measurements mapped into physical garments. Our master tailors structure every drape with high-fashion expertise."
  },
  {
    number: "03",
    title: "Fitting & Finishing",
    description: "Handcrafted detailing, structural pressing, and final micro-adjustments ensure absolute comfort and dominance in every setting."
  }
];

const TESTIMONIALS = [
  {
    name: "Hon. Chijioke Aliyu",
    text: "The structure on my Agbada was immaculate. In Abuja, status is clear when you step into a room in a custom Ray's Stitches piece.",
    role: "Public Servant"
  },
  {
    name: "Deji Kolawole",
    text: "Unparalleled senator suits. I wore their clean-cut navy blue piece to a major tech convention and received infinite compliments.",
    role: "Tech Founder"
  },
  {
    name: "Dr. Ibrahim Yerima",
    text: "Usually, getting native wear in Abuja requires endless adjustments. Ray's got my perfect fit on the very first try.",
    role: "Medical Consultant"
  }
];

const STATS = [
  { number: "113k+", label: "Social Followers", icon: Users },
  { number: "5,000+", label: "Custom Fits Delivered", icon: Award },
  { number: "100%", label: "Bespoke Precision", icon: CheckCircle2 }
];

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "Collection", href: "#products" },
  { name: "Our Heritage", href: "#about" },
  { name: "The Process", href: "#process" },
  { name: "Bespoke Fitting", href: "#contact" }
];

// --- CUSTOM HOOKS ---
const useScrollReveal = (threshold = 0.1) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

// --- SAFE IMAGE COMPONENT ---
function SafeImage({ src, alt, fill, width, height, className, priority }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-[#0F0F10] to-[#C5A880]/15 ${className ?? ''}`}>
        <ImageOff size={28} className="text-[#FAF9F6]/20" />
      </div>
    );
  }
  return (
    <Image 
      src={src} 
      alt={alt} 
      fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} 
      priority={priority}
      onError={() => setError(true)} 
    />
  );
}

// --- MAIN PAGE ---
export default function Page() {
  // Navigation states
  const [scrolled, setScrolled] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Form states
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  // Scroll header effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { 
      setLoading(false); 
      setSent(true); 
    }, 1500);
  };

  // Section Refs
  const heroReveal = useScrollReveal(0.05);
  const featuresReveal = useScrollReveal(0.1);
  const productsReveal = useScrollReveal(0.1);
  const aboutReveal = useScrollReveal(0.1);
  const processReveal = useScrollReveal(0.1);
  const testimonialsReveal = useScrollReveal(0.1);
  const contactReveal = useScrollReveal(0.1);

  return (
    <div className="relative min-h-screen selection:bg-[#C5A880] selection:text-black">
      
      {/* HEADER / NAVIGATION */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        scrolled 
          ? 'bg-[#0F0F10]/95 backdrop-blur-xl border-[#FAF9F6]/10 py-4 shadow-2xl' 
          : 'bg-transparent border-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo Mark (L1 Initial Box style) */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 border-2 border-[#C5A880] flex items-center justify-center font-heading font-black text-lg text-[#C5A880] tracking-tighter group-hover:bg-[#C5A880] group-hover:text-black transition-all duration-300">
              R'S
            </div>
            <span className="font-heading font-black text-xl tracking-wider text-[#FAF9F6] hidden sm:inline-block">
              RAY'S STITCHES
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="font-sans text-sm tracking-widest uppercase text-[#FAF9F6]/75 hover:text-[#C5A880] transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Nav CTA */}
          <div className="hidden sm:flex items-center gap-4">
            <a 
              href="#contact" 
              className="px-6 py-2.5 border border-[#C5A880] text-[#C5A880] font-sans text-xs tracking-widest uppercase font-semibold hover:bg-[#C5A880] hover:text-black transition-all duration-300 rounded-none"
            >
              Order Now
            </a>
          </div>

          {/* Mobile Hamburguer */}
          <button 
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 text-[#FAF9F6]/80 hover:text-[#C5A880] transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* MOBILE SIDEBAR (Solid Background mandated) */}
      <div className={`fixed inset-0 z-50 lg:hidden transition-all duration-500 ${
        sidebarOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}>
        {/* Backdrop overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
        
        {/* Sidebar Panel - strictly solid deep charcoal */}
        <div className={`absolute right-0 top-0 bottom-0 h-full w-[80%] max-w-sm bg-[#0F0F10] border-l border-[#FAF9F6]/10 p-8 flex flex-col justify-between transition-transform duration-500 ease-out ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div>
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border-2 border-[#C5A880] flex items-center justify-center font-heading font-black text-lg text-[#C5A880]">
                  R'S
                </div>
                <span className="font-heading font-black text-lg tracking-wider text-[#FAF9F6]">
                  RAY'S STITCHES
                </span>
              </div>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="p-2 text-[#FAF9F6]/70 hover:text-[#C5A880] transition-colors"
                aria-label="Close navigation menu"
              >
                <X size={24} />
              </button>
            </div>

            <nav className="flex flex-col gap-6">
              {NAV_LINKS.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setSidebarOpen(false)}
                  className="font-sans text-lg font-medium tracking-wide text-[#FAF9F6]/80 hover:text-[#C5A880] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          <div className="border-t border-[#FAF9F6]/10 pt-8">
            <a 
              href="#contact"
              onClick={() => setSidebarOpen(false)}
              className="w-full block text-center py-4 bg-[#C5A880] text-black font-semibold text-sm uppercase tracking-wider"
            >
              Secure Measurement Session
            </a>
          </div>
        </div>
      </div>


      {/* HERO SECTION (HR-A Pattern) */}
      <section 
        id="home" 
        ref={heroReveal.ref}
        className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-[#0F0F10] via-[#0F0F10]/95 to-[#C5A880]/15 px-6 pt-24 overflow-hidden"
      >
        {/* Layered Decorative Elements for Depth */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#C5A880]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#C5A880]/8 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10 py-16 md:py-24">
          
          {/* Hero Left Content - Reveal V1 (Fade + Slide Up) */}
          <div className={`lg:col-span-7 space-y-8 text-left transition-all duration-1000 ${
            heroReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}>
            <span className="font-sans text-xs tracking-[0.4em] uppercase text-[#C5A880]/80 block font-bold">
              {BRAND.tagline}
            </span>
            
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black text-white leading-[1.05] tracking-tight">
              Crafting the Wardrobe of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FAF9F6] via-[#C5A880] to-[#FAF9F6]">Abuja's Elite</span> Leaders.
            </h1>
            
            <p className="text-[#FAF9F6]/60 font-sans text-base sm:text-lg max-w-2xl leading-relaxed">
              Sartorial masterpiece custom tailoring that respects tradition while dominating modern spaces. Bespoke native wear engineered with surgical precision.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a 
                href="#contact" 
                className="bg-[#C5A880] text-[#0F0F10] px-8 py-4 font-bold text-sm tracking-wider uppercase text-center hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_4px_20px_rgba(197,168,128,0.15)]"
              >
                Secure Your Measurement Session
              </a>
              <a 
                href="#products" 
                className="border border-[#FAF9F6]/20 text-[#FAF9F6] px-8 py-4 font-semibold text-sm tracking-wider uppercase text-center hover:bg-[#FAF9F6]/10 transition-colors duration-300"
              >
                Explore Collection
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="pt-8 border-t border-[#FAF9F6]/10 grid grid-cols-3 gap-6">
              <div>
                <p className="font-heading text-2xl font-bold text-white">100%</p>
                <p className="text-[#FAF9F6]/40 text-xs uppercase tracking-widest mt-1">Bespoke Fit</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-white">Abuja</p>
                <p className="text-[#FAF9F6]/40 text-xs uppercase tracking-widest mt-1">Sartorial Base</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-[#C5A880]">Regal</p>
                <p className="text-[#FAF9F6]/40 text-xs uppercase tracking-widest mt-1">Finishing</p>
              </div>
            </div>
          </div>

          {/* Hero Right Media - Reveal V6 (Clip Wipe / Lifted Image) */}
          <div className={`lg:col-span-5 relative flex justify-center transition-all duration-1000 delay-300 ${
            heroReveal.isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}>
            <div className="relative w-full aspect-[4/5] sm:max-w-md lg:max-w-full rounded-3xl overflow-hidden border border-[#FAF9F6]/15 group">
              {/* Soft gold backdrop glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
              <SafeImage 
                src="https://images.unsplash.com/photo-1614023342667-6f060e9d1e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Bespoke tailored luxury traditional wear Abuja"
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 bg-black/60 backdrop-blur-md border border-[#FAF9F6]/10 p-5 rounded-2xl">
                <p className="text-[#C5A880] font-mono text-xs tracking-widest uppercase mb-1">Featured Silhouette</p>
                <p className="font-heading font-bold text-white text-base">The Midnight Senator Cut</p>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* DIVIDER 1: D-RULE Style */}
      <div className="bg-[#0F0F10]">
        <div className="py-8 flex items-center gap-8 px-6 max-w-7xl mx-auto">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#C5A880]/30 to-transparent" />
          <span className="text-[#C5A880] font-mono text-xs tracking-[0.4em] uppercase whitespace-nowrap opacity-60">
            Fitting sorted, nationwide.
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#C5A880]/30 to-transparent" />
        </div>
      </div>


      {/* FEATURES: Stark Ivory/Noir high-contrast section (F-BENTO Variant) */}
      <section 
        id="features" 
        ref={featuresReveal.ref}
        className="py-24 px-6 md:px-12 bg-[#FAF9F6] text-[#0F0F10] relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          
          <div className="text-left mb-16 space-y-4">
            <span className="font-mono text-xs tracking-[0.4em] uppercase text-[#C5A880] font-bold block">
              The Stitches Standard
            </span>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#0F0F10]">
              Uncompromising Quality in Every Cut
            </h2>
            <div className="w-20 h-1 bg-[#C5A880] mt-4" />
          </div>

          {/* Bento Grid layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Feature 1 - Main Bento Block */}
            <div className={`lg:col-span-2 bg-[#0F0F10] text-[#FAF9F6] rounded-3xl p-8 md:p-12 border border-[#FAF9F6]/10 flex flex-col justify-between group min-h-[360px] transition-all duration-700 ${
              featuresReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <div className="flex items-start justify-between">
                <div className="w-16 h-16 rounded-2xl bg-[#C5A880]/10 flex items-center justify-center text-[#C5A880] group-hover:bg-[#C5A880] group-hover:text-black transition-all duration-300">
                  <Scissors size={28} />
                </div>
                <span className="text-[#C5A880] font-mono text-sm tracking-widest uppercase font-bold">Priority Fitting</span>
              </div>
              <div className="mt-8 space-y-4">
                <h3 className="font-heading text-3xl md:text-4xl font-black text-white">
                  Master Tailoring Architecture
                </h3>
                <p className="text-[#FAF9F6]/60 font-sans max-w-xl leading-relaxed">
                  Every single stitch, curve, and seam line is custom structured directly to your exact anatomical silhouette. We respect local posture, stride length, and ceremonial carriage.
                </p>
              </div>
            </div>

            {/* Feature 2 - Small Block */}
            <div className={`bg-white rounded-3xl p-8 border border-black/10 flex flex-col justify-between min-h-[360px] transition-all duration-700 delay-200 ${
              featuresReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <div className="w-14 h-14 rounded-2xl bg-black/5 flex items-center justify-center text-[#C5A880]">
                <Layers size={24} />
              </div>
              <div className="space-y-3">
                <h3 className="font-heading text-2xl font-black text-[#0F0F10]">
                  Bespoke Hand-Picked Fabrics
                </h3>
                <p className="text-black/60 text-sm leading-relaxed">
                  Sourced from the premier wool mills globally, blending soft Italian cashmere, breathable linens, and lightweight polyesters perfect for Nigerian climate.
                </p>
              </div>
            </div>

            {/* Feature 3 - Small Block */}
            <div className={`bg-white rounded-3xl p-8 border border-black/10 flex flex-col justify-between min-h-[360px] transition-all duration-700 delay-300 ${
              featuresReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <div className="w-14 h-14 rounded-2xl bg-black/5 flex items-center justify-center text-[#C5A880]">
                <Crown size={24} />
              </div>
              <div className="space-y-3">
                <h3 className="font-heading text-2xl font-black text-[#0F0F10]">
                  Regal Cultural Heritage
                </h3>
                <p className="text-black/60 text-sm leading-relaxed">
                  A perfect integration of timeless traditional cuts like agbada shapes with structured, immaculate modern lines fit for the global boardrooms.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* PRODUCTS / SERVICES SECTION (P-STAGGER Alternate Rows Pattern) */}
      <section 
        id="products" 
        ref={productsReveal.ref}
        className="py-24 px-6 md:px-12 bg-[#0F0F10] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto space-y-32">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="font-mono text-xs tracking-[0.4em] uppercase text-[#C5A880] font-bold block">
              The Signature Collection
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight">
              Curated Masterpieces
            </h2>
            <p className="text-[#FAF9F6]/55 font-sans">
              Impeccable fits designed for power, influence, and elegance in Abuja and beyond.
            </p>
            <div className="w-16 h-0.5 bg-[#C5A880] mx-auto mt-6" />
          </div>

          {/* Staggered Products layout */}
          <div className="space-y-28">
            {PRODUCTS.map((p, i) => (
              <div 
                key={p.name}
                className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-20`}
              >
                {/* Image panel with reveal V6 effect */}
                <div className="w-full lg:w-1/2 relative">
                  <div className="aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl border border-[#FAF9F6]/10 group">
                    <SafeImage 
                      src={p.url} 
                      alt={p.name} 
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  </div>
                  {/* Decorative background accent behind image container */}
                  <div className={`absolute -bottom-6 ${i % 2 === 0 ? '-right-6' : '-left-6'} w-1/2 h-1/2 bg-[#C5A880]/10 rounded-3xl -z-10 blur-2xl`} />
                </div>

                {/* Text Content with side fade V3 split */}
                <div className="w-full lg:w-1/2 text-left space-y-6">
                  <span className="font-mono text-[#C5A880] text-xs font-bold tracking-widest uppercase block">
                    Collection Silhouette 0{i + 1}
                  </span>
                  <h3 className="font-heading text-4xl md:text-5xl font-black text-white leading-tight">
                    {p.name}
                  </h3>
                  <p className="text-[#FAF9F6]/60 text-base md:text-lg leading-relaxed">
                    {p.description}
                  </p>
                  
                  <div className="pt-4 flex items-center justify-between border-t border-[#FAF9F6]/10 max-w-md">
                    <div>
                      <span className="text-[#FAF9F6]/40 text-xs tracking-wider uppercase block">Bespoke Est. Price</span>
                      <span className="text-3xl font-black text-[#C5A880]">{p.price}</span>
                    </div>
                    <a 
                      href="#contact" 
                      className="bg-[#C5A880] hover:bg-white text-[#0F0F10] px-6 py-3 font-bold text-xs tracking-wider uppercase transition-colors duration-300"
                    >
                      Enquire Design
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ABOUT: HERITAGE SECTION (V3 Horizontal Split + Stats Reveal) */}
      <section 
        id="about" 
        ref={aboutReveal.ref}
        className="py-24 px-6 md:px-12 bg-[#FAF9F6] text-[#0F0F10]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left panel - text details */}
          <div className="space-y-8 text-left">
            <span className="font-mono text-xs tracking-[0.4em] uppercase text-[#C5A880] font-bold block">
              Our Heritage
            </span>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-[#0F0F10]">
              A Legacy of Distinctive African Couture
            </h2>
            <div className="w-16 h-1 bg-[#C5A880]" />
            
            <p className="text-black/70 font-sans text-lg leading-relaxed">
              Located in the heart of Abuja, Ray's Stitches has spent years transforming the finest globally-sourced textiles into structured frameworks of absolute prestige. Our brand represents authority, heritage, and modern styling perfection.
            </p>
            <p className="text-black/60 font-sans text-base leading-relaxed">
              We don't just dress bodies; we elevate identities. By bridging traditional styles with contemporary cuts, each design we execute carries a mark of refined cultural luxury that commands absolute respect.
            </p>

            <div className="pt-6">
              <a 
                href="#contact" 
                className="inline-flex items-center gap-3 text-black font-sans text-sm tracking-wider uppercase font-black hover:text-[#C5A880] transition-colors"
              >
                Book An In-House consultation <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Right panel - stats block styled as structural cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {STATS.map((stat, i) => {
              const StatIcon = stat.icon;
              return (
                <div 
                  key={stat.label}
                  className={`bg-[#0F0F10] text-[#FAF9F6] p-8 rounded-3xl border border-[#FAF9F6]/10 flex flex-col justify-between h-52 transition-all duration-700`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 rounded-xl bg-[#C5A880]/15 flex items-center justify-center text-[#C5A880]">
                      <StatIcon size={24} />
                    </div>
                    <span className="text-white/20 font-mono text-sm">0{i+1}</span>
                  </div>
                  <div>
                    <p className="font-heading text-4xl font-black text-white tracking-tight">{stat.number}</p>
                    <p className="text-[#FAF9F6]/40 text-xs uppercase tracking-widest mt-1 font-semibold">{stat.label}</p>
                  </div>
                </div>
              );
            })}

            {/* Aesthetic Card filling space */}
            <div className="bg-[#C5A880] text-[#0F0F10] p-8 rounded-3xl flex flex-col justify-between h-52">
              <div className="w-12 h-12 rounded-xl bg-black/10 flex items-center justify-center">
                <Sparkles size={24} className="text-black" />
              </div>
              <div>
                <p className="font-heading text-xl font-bold tracking-tight">Luxury Finished</p>
                <p className="text-black/60 text-xs uppercase tracking-widest mt-1">Premium materials only</p>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* PROCESS SECTION (Bonus Process steps) */}
      <section 
        id="process" 
        ref={processReveal.ref}
        className="py-24 px-6 md:px-12 bg-[#0F0F10] border-t border-[#FAF9F6]/10"
      >
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-20 space-y-4">
            <span className="font-mono text-xs tracking-[0.4em] uppercase text-[#C5A880] font-bold block">
              The Journey of Elegance
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-black text-white">
              Sartorial Architecture
            </h2>
            <p className="text-[#FAF9F6]/50 max-w-xl mx-auto">
              How we curate your personal traditional masterpiece from bare threads to Abuja's high tables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {PROCESS_STEPS.map((step, i) => (
              <div 
                key={step.title}
                className={`bg-white/5 border border-white/8 rounded-3xl p-8 relative transition-all duration-700 hover:border-[#C5A880]/30`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="absolute top-6 right-8 text-5xl font-heading font-black text-[#C5A880]/15 select-none">
                  {step.number}
                </div>
                <div className="w-12 h-12 rounded-xl bg-[#C5A880]/10 flex items-center justify-center text-[#C5A880] mb-8 font-mono font-black">
                  {step.number}
                </div>
                <h3 className="font-heading text-2xl font-bold text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-[#FAF9F6]/60 leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Quick regional slang placement (Nigeria style - spared limit of 15% intensity in footer or divider) */}
          <div className="text-center mt-16">
            <p className="text-[#C5A880] font-mono text-sm uppercase tracking-widest italic">
              "Fitting sorted, Abuja-wide & sharp delivery, nationwide."
            </p>
          </div>

        </div>
      </section>


      {/* TESTIMONIALS SECTION (T-MASONRY Layout Variant) */}
      <section 
        ref={testimonialsReveal.ref}
        className="py-24 px-6 md:px-12 bg-[#FAF9F6] text-[#0F0F10]"
      >
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="font-mono text-xs tracking-[0.4em] uppercase text-[#C5A880] font-bold block">
              Testimonials
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-black text-[#0F0F10] tracking-tight">
              Endorsed by Men of Influence
            </h2>
            <div className="w-16 h-0.5 bg-[#C5A880] mx-auto mt-4" />
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {TESTIMONIALS.map((t, i) => (
              <div 
                key={t.name}
                className="break-inside-avoid bg-[#0F0F10] text-[#FAF9F6] p-8 rounded-3xl border border-[#FAF9F6]/10 relative overflow-hidden group hover:border-[#C5A880]/40 transition-all duration-500"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#C5A880]/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Visual quote indicator */}
                <div className="text-[#C5A880] font-heading text-5xl leading-none font-bold select-none mb-4">
                  &ldquo;
                </div>

                <p className="text-[#FAF9F6]/85 text-base leading-relaxed italic relative z-10">
                  {t.text}
                </p>

                <div className="flex items-center gap-4 border-t border-white/10 pt-6 mt-8 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-[#C5A880]/20 flex items-center justify-center text-[#C5A880] font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-heading font-bold text-white text-sm">{t.name}</p>
                    <p className="text-[#FAF9F6]/40 text-xs mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* CONTACT SECTION (C3 Minimal Centered Variant) */}
      <section 
        id="contact" 
        ref={contactReveal.ref}
        className="py-24 px-6 md:px-12 bg-[#0F0F10] relative overflow-hidden"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A880]/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <span className="text-[#C5A880] font-mono text-xs tracking-[0.4em] uppercase mb-4 block font-bold">
            Bespoke Fitting
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight">
            Step Into Your New Dimension of Style
          </h2>
          <p className="text-[#FAF9F6]/50 mb-12 max-w-xl mx-auto font-sans">
            Connect with Abuja's master weavers. Set up a physical measure appointment or request material sample booklets directly to your residence.
          </p>

          {/* Form Implementation */}
          <div className="text-left mt-12">
            {sent ? (
              <div className="flex flex-col items-center justify-center p-12 text-center animate-scaleIn bg-[#0d0d0d] rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#C5A880]/10 to-transparent opacity-50" />
                <div className="w-20 h-20 rounded-full bg-[#C5A880]/20 flex items-center justify-center mb-6 border border-[#C5A880]/40 relative z-10 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                  <CheckCircle2 size={32} className="text-[#C5A880]" />
                </div>
                <h3 className="font-heading text-3xl font-black text-white mb-3 relative z-10">Inquiry Received</h3>
                <p className="text-[#FAF9F6]/60 max-w-sm text-lg relative z-10">
                  Our sartorial manager will call or message you shortly to finalize your custom fitting date. Welcome to prestige.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 bg-[#0F0F10]/40 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-[#FAF9F6]/10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A880]/5 blur-[80px] rounded-full pointer-events-none" />
                
                <div className="relative z-10">
                  <h3 className="font-heading text-2xl font-bold text-white mb-8">Send an Inquiry</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="relative group">
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={form.name}
                        onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                        required
                        className="w-full bg-[#FAF9F6]/5 border border-[#FAF9F6]/10 rounded-none px-5 py-4 text-white placeholder-[#FAF9F6]/40 text-sm outline-none transition-all duration-300 focus:bg-[#FAF9F6]/10 focus:border-[#C5A880] group-hover:border-[#FAF9F6]/20"
                      />
                    </div>
                    <div className="relative group">
                      <input
                        type="email"
                        placeholder="Your Email Address"
                        value={form.email}
                        onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
                        required
                        className="w-full bg-[#FAF9F6]/5 border border-[#FAF9F6]/10 rounded-none px-5 py-4 text-white placeholder-[#FAF9F6]/40 text-sm outline-none transition-all duration-300 focus:bg-[#FAF9F6]/10 focus:border-[#C5A880] group-hover:border-[#FAF9F6]/20"
                      />
                    </div>
                  </div>

                  <div className="relative group mt-4">
                    <input
                      type="tel"
                      placeholder="Phone Number (WhatsApp Preferred)"
                      value={form.phone}
                      onChange={e => setForm(prev => ({ ...prev, phone: e.target.value }))}
                      required
                      className="w-full bg-[#FAF9F6]/5 border border-[#FAF9F6]/10 rounded-none px-5 py-4 text-white placeholder-[#FAF9F6]/40 text-sm outline-none transition-all duration-300 focus:bg-[#FAF9F6]/10 focus:border-[#C5A880] group-hover:border-[#FAF9F6]/20"
                    />
                  </div>

                  <div className="relative group mt-4">
                    <textarea 
                      rows={4} 
                      placeholder="Describe your design (Senator, Agbada, Kaftan or Custom fit request...)"
                      value={form.message}
                      onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                      required
                      className="w-full bg-[#FAF9F6]/5 border border-[#FAF9F6]/10 rounded-none px-5 py-4 text-white placeholder-[#FAF9F6]/40 text-sm outline-none resize-none transition-all duration-300 focus:bg-[#FAF9F6]/10 focus:border-[#C5A880] group-hover:border-[#FAF9F6]/20"
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full mt-8 bg-[#C5A880] text-black py-4 rounded-none font-bold text-sm tracking-widest uppercase hover:brightness-110 hover:shadow-[0_0_20px_rgba(197,168,128,0.2)] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex justify-center items-center gap-3"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="animate-spin" size={18} /> Scheduling Fitting...
                      </span>
                    ) : (
                      <>
                        Book Fitting Session <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Quick Contacts details inside block */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 pt-10 border-t border-[#FAF9F6]/15 text-left text-sm text-[#FAF9F6]/60">
            {CONTACT.whatsapp && (
              <a href={`https://wa.me/${CONTACT.whatsapp}`} className="flex items-center gap-3 hover:text-[#C5A880] transition-colors">
                <Phone size={18} className="text-[#C5A880]" />
                <span>{CONTACT.whatsapp}</span>
              </a>
            )}
            {CONTACT.email && (
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 hover:text-[#C5A880] transition-colors">
                <Mail size={18} className="text-[#C5A880]" />
                <span>{CONTACT.email}</span>
              </a>
            )}
            {CONTACT.address && (
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-[#C5A880]" />
                <span>{CONTACT.address}</span>
              </div>
            )}
          </div>

        </div>
      </section>


      {/* FOOTER (F2 Elegant Pattern with custom alignment) */}
      <footer className="bg-black text-[#FAF9F6] border-t border-[#FAF9F6]/10 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-[#C5A880] flex items-center justify-center font-heading font-black text-lg text-[#C5A880]">
                R'S
              </div>
              <span className="font-heading font-black text-xl tracking-wider text-white">
                RAY'S STITCHES
              </span>
            </div>
            <p className="text-[#FAF9F6]/50 text-sm max-w-sm leading-relaxed">
              Elevating traditional Nigerian sartorial identity. Impeccable Agbada, Senator Sets, and Custom fits curated for Abuja's elite.
            </p>
          </div>

          {/* Quick Links Col */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white text-base tracking-wider">Navigation</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-[#FAF9F6]/60 hover:text-[#C5A880] transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Region / Logistics Col */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white text-base tracking-wider">Abuja HQ</h4>
            <p className="text-sm text-[#FAF9F6]/50">
              {CONTACT.address}<br />
              Federal Capital Territory, Nigeria
            </p>
            <p className="text-xs text-[#C5A880] font-mono font-bold uppercase tracking-widest pt-2">
              Bespoke Fitting Sorted.
            </p>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#FAF9F6]/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF9F6]/40">
          <p>© {new Date().getFullYear()} Ray's Stitches. Crafted with absolute precision. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#about" className="hover:text-white transition-colors">Heritage Rules</a>
            <a href="#contact" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </footer>

    </div>
  );
}