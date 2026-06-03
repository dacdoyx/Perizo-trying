'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Compass, 
  Sliders, 
  Hammer, 
  ChevronRight, 
  ChevronLeft, 
  User, 
  Mail, 
  MapPin, 
  Ruler, 
  Award, 
  Shield, 
  Volume2, 
  VolumeX, 
  X, 
  Check, 
  Sparkles, 
  Layers, 
  Clock, 
  CheckCircle2, 
  Plus 
} from 'lucide-react';

// ==========================================
// LUXURY WEB AUDIO SYNTHESIZER FOR BRANDING
// ==========================================
const playHarmonicChime = (frequency: number = 440, duration: number = 0.6, type: OscillatorType = 'sine', volumeMultiplier: number = 0.05) => {
  if (typeof window === 'undefined') return;
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    // Prevent cumulative delay
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    
    // Deluxe exponential luxury envelope fades out cleanly
    gain.gain.setValueAtTime(volumeMultiplier, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (err) {
    // Fail silently in browsers with aggressive autoplay lockouts
  }
};

const playCinematicSwell = (volumeMultiplier: number = 0.04) => {
  if (typeof window === 'undefined') return;
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc1.frequency.setValueAtTime(110, ctx.currentTime); // Low bass A2
    osc1.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 1.4); // Swoop up to A3
    
    osc2.frequency.setValueAtTime(165, ctx.currentTime); // Perfect fifth E3
    osc2.frequency.exponentialRampToValueAtTime(330, ctx.currentTime + 1.4); // E4
    
    gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(volumeMultiplier, ctx.currentTime + 0.4);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.8);
    
    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc1.start();
    osc2.start();
    
    osc1.stop(ctx.currentTime + 1.8);
    osc2.stop(ctx.currentTime + 1.8);
  } catch (err) {}
};

// ==========================================
// LUXURY PRODUCT & SHOWROOM DATA
// ==========================================
interface MaterialOption {
  name: string;
  colorHex: string;
  desc: string;
}

interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  dimensions: string;
  weight: string;
  imageUrl: string;
  slogan: string;
  description: string;
  materials: MaterialOption[];
  features: string[];
}

const PRODUCTS: Product[] = [
  {
    id: 'elara-sofa',
    name: 'Elara Floating Sofa',
    category: 'Lounge Seatings',
    price: '$8,400',
    dimensions: 'W 260 x D 110 x H 68 cm',
    weight: '72 kg',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1200',
    slogan: 'Floating on architectural tranquility.',
    description: 'An organic silhouette resting on clean chrome understructures. Defined by double-cushioned premium boucle, structural foam layers, and seamless hand-tailored borders for absolute aesthetic weightlessness.',
    materials: [
      { name: 'Oatmeal Bouclé', colorHex: '#EAE5D9', desc: 'Premium Belgian heavy textured weave' },
      { name: 'Warm Sand Chenille', colorHex: '#C5BAA8', desc: 'Slightly reflective, buttery texture soft cotton' },
      { name: 'Charcoal Alpaca Wool', colorHex: '#2C2B2C', desc: 'Rich luxury warmth with ultra-dense charcoal matte' }
    ],
    features: ['High-density smart contour memory foam', 'Reinforced solid birch structural frame', 'Polished obsidian titanium metal chassis']
  },
  {
    id: 'stellar-chair',
    name: 'Stellar Lounge Chair',
    category: 'Accents & Armchairs',
    price: '$4,200',
    dimensions: 'W 92 x D 88 x H 78 cm',
    weight: '28 kg',
    imageUrl: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=1200',
    slogan: 'Curving geometry of cosmic comfort.',
    description: 'An elegant interpretation of 1970s futuristic Italian design. Utilizing double shell leather wraps configured to hug body contours, anchored on structural brushed metals designed for organic fluid mechanics.',
    materials: [
      { name: 'Cognac Aniline Leather', colorHex: '#A05C33', desc: 'Premium grain Italian leather with raw oil patina' },
      { name: 'Imperial Velvet Forest', colorHex: '#1B3F30', desc: 'Rich micro-pile lustrous velvet sourced from Florence' },
      { name: 'Nero Satin Nappa', colorHex: '#111111', desc: 'Flawless velvety smooth tanned calf leather' }
    ],
    features: ['Independently hinged kinetic pivot base', 'Precision double-stitches using silk threads', 'Ergonomically tuned spinal stress relief angle']
  },
  {
    id: 'kinetic-table',
    name: 'Kinetic Dining Table',
    category: 'Slabs & Structurals',
    price: '$14,600',
    dimensions: 'W 280 x D 120 x H 75 cm',
    weight: '340 kg',
    imageUrl: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=1200',
    slogan: 'A monolithic slab carved from antiquity.',
    description: 'A monument of visual structural mass. Sculpted marble pillars interlock via deep precision bevel joins, supporting an expansive rounded edge marble slab showing dramatic deep mineral veins.',
    materials: [
      { name: 'Bianco Carrara Marble', colorHex: '#E2E2E2', desc: 'Pure snowy limestone base with elegant silver veins' },
      { name: 'Nero Marquina Marble', colorHex: '#1C1C1C', desc: 'Jet-black solid metamorphic rock with stark white streaks' },
      { name: 'Patagonia Quartzite', colorHex: '#D1CDBC', desc: 'Crystalline translucent quartz fragments reflecting deep light' }
    ],
    features: ['Diamond-wire engineered organic bevel profiles', 'Treated using protective eco-shield anti-stain glaze', 'Integrated leveling modular base adjustments']
  },
  {
    id: 'aura-lamp',
    name: 'Aura Monolithic Lamp',
    category: 'Architectural Lighting',
    price: '$1,900',
    dimensions: 'H 195 cm x Base Ø 38 cm',
    weight: '16 kg',
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=1200',
    slogan: 'The linear geometry of pure atmospheric glow.',
    description: 'A minimalist sculptured arch sweeping gracefully to cast direct spotlighting on high-luxury interior assets. Handcrafted brushed metal components create seamless architectural integrations.',
    materials: [
      { name: 'Brushed Brass Gold', colorHex: '#D4AF37', desc: 'Classic golden alloy showing high reflection' },
      { name: 'Sandblasted Deep Bronze', colorHex: '#4A3E38', desc: 'Elegant earthy charcoal bronze with frosted tactile base' },
      { name: 'Matte Jet Obsidian', colorHex: '#0F0F10', desc: 'Anodized powder-finished absolute matte zero-glare steel' }
    ],
    features: ['Continuous smart touch-capacitive warm dimmer', 'Museum-spec 98 CRI high fidelity LED integrated strip', 'Polished heavy granite core stability anchor']
  }
];

export default function Home() {
  // Navigation active indicators and animation control states
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(5);
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  // Custom cursor position holding
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [cursorHovering, setCursorHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');
  
  // Showcase active collections config
  const [activeCollectionIdx, setActiveCollectionIdx] = useState(0);
  // Active selected materials map for configured products
  const [selectedMaterials, setSelectedMaterials] = useState<Record<string, number>>({
    'elara-sofa': 0,
    'stellar-chair': 0,
    'kinetic-table': 0,
    'aura-lamp': 0
  });

  // active product detail interactive popup modal
  const [selectedInquiryProduct, setSelectedInquiryProduct] = useState<Product | null>(null);
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMaterial, setInquiryMaterial] = useState('');
  const [selectedSwatches, setSelectedSwatches] = useState<string[]>([]);

  // Craftsmanship Experience interactive milestone state
  const [activeCraftMilestone, setActiveCraftMilestone] = useState(0);

  // References for parallax on offset/scroll triggers
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 600], [0, 150]);
  const bgScaleLimit = useTransform(scrollY, [0, 1000], [1, 1.15]);

  // Handle ambient / touch / hover triggers
  const handleInteractiveHover = (isHovering: boolean, text: string = '') => {
    setCursorHovering(isHovering);
    setCursorText(text);
    if (isHovering && soundEnabled) {
      // Elegant micro chime for precision interactions
      playHarmonicChime(784, 0.15, 'sine', 0.03); // G5 light chime
    }
  };

  const handleInteractiveClickSound = () => {
    if (soundEnabled) {
      playHarmonicChime(220, 0.45, 'sine', 0.08); // A3 deep click
    }
  };

  // Cursor move event handler
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Set loading simulation on load
  useEffect(() => {
    if (!loading) return;
    const interval = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
            if (soundEnabled) {
              playCinematicSwell(0.06);
            }
          }, 600);
          return 100;
        }
        const step = Math.floor(Math.random() * 12) + 4;
        return Math.min(prev + step, 100);
      });
    }, 70);
    return () => clearInterval(interval);
  }, [loading, soundEnabled]);

  // Background slow drift animation triggers
  const [heroParallaxOffset, setHeroParallaxOffset] = useState({ x: 0, y: 0 });
  const handleHeroMouseMove = (e: React.MouseEvent) => {
    if (typeof window === 'undefined') return;
    const { clientX, clientY } = e;
    const moveX = (clientX - window.innerWidth / 2) * 0.02;
    const moveY = (clientY - window.innerHeight / 2) * 0.02;
    setHeroParallaxOffset({ x: moveX, y: moveY });
  };

  const currentProduct = PRODUCTS[activeCollectionIdx];

  // Swatch interaction toggle helper
  const toggleSwatchSelection = (swatchName: string) => {
    setSelectedSwatches(prev => {
      const exists = prev.includes(swatchName);
      if (exists) {
        return prev.filter(x => x !== swatchName);
      } else {
        if (soundEnabled) {
          playHarmonicChime(660, 0.1, 'sine', 0.04);
        }
        return [...prev, swatchName];
      }
    });
  };

  // Inquiry form submit
  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail) {
      alert("Please provide credentials to receive custom materials dossier.");
      return;
    }
    setInquirySuccess(true);
    if (soundEnabled) {
      // Grand celebratory major chord chimes
      playHarmonicChime(523.25, 0.4, 'sine', 0.05); // C5
      setTimeout(() => playHarmonicChime(659.25, 0.4, 'sine', 0.05), 100); // E5
      setTimeout(() => playHarmonicChime(783.99, 0.6, 'sine', 0.05), 200); // G5
    }
    setTimeout(() => {
      setInquirySuccess(false);
      setSelectedInquiryProduct(null);
      setInquiryName('');
      setInquiryEmail('');
    }, 4500);
  };

  return (
    <div ref={containerRef} className="relative min-h-screen w-full bg-black overflow-hidden selection:bg-brand-neon selection:text-black">
      
      {/* ========================================================= */}
      {/* 1. CUSTOM EXQUISITE CURSOR (DESKTOP ONLY) */}
      {/* ========================================================= */}
      <div className="hidden md:block pointer-events-none fixed top-0 left-0 z-50 mix-blend-difference">
        <motion.div
          animate={{
            x: mousePos.x - 12,
            y: mousePos.y - 12,
            scale: cursorHovering ? 2.2 : 1,
            borderColor: cursorHovering ? '#00ff88' : '#ffffff',
            backgroundColor: cursorHovering ? 'rgba(0, 255, 136, 0.2)' : 'rgba(255,255,255,0)',
          }}
          transition={{ type: 'spring', damping: 30, stiffness: 250, mass: 0.6 }}
          className="fixed w-6 h-6 rounded-full border border-white flex items-center justify-center transition-transform"
        >
          {cursorHovering && cursorText && (
            <motion.span 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-[4px] tracking-widest font-black uppercase font-display text-brand-neon whitespace-nowrap"
            >
              {cursorText}
            </motion.span>
          )}
        </motion.div>
        
        {/* Glow point center dot */}
        <motion.div
          animate={{
            x: mousePos.x - 2,
            y: mousePos.y - 2,
            backgroundColor: cursorHovering ? '#00ff88' : '#ffffff',
            scale: cursorHovering ? 0 : 1,
          }}
          transition={{ type: 'spring', damping: 40, stiffness: 400 }}
          className="fixed w-1.5 h-1.5 rounded-full pointer-events-none"
        />
      </div>

      {/* ========================================================= */}
      {/* 2. CINEMATIC INTRO LOADER SECTION */}
      {/* ========================================================= */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="luxury-loader"
            id="perizo-loader-wrapper"
            initial={{ opacity: 1 }}
            exit={{ 
              y: '-100%', 
              opacity: 0,
              transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } 
            }}
            className="fixed inset-0 z-50 bg-black flex flex-col justify-between p-8 md:p-16"
          >
            {/* Top header decoration inside loader */}
            <div className="w-full flex justify-between items-center text-xs tracking-[0.25em] text-neutral-500 font-display">
              <span>DESIGN MILANO</span>
              <span className="text-brand-neon animate-pulse-slow">HÉLAS SHOWROOM 2026</span>
            </div>

            {/* Central cinematic text branding */}
            <div className="flex flex-col items-center justify-center gap-6 select-none">
              <div className="relative overflow-hidden py-4">
                <motion.h1 
                  initial={{ y: 150 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-9xl md:text-[14rem] font-bold tracking-[0.12em] text-white select-none leading-none flex items-center justify-center"
                >
                  P<span className="text-brand-neon text-glow font-serif italic font-light tracking-[0.05em]">-</span>E
                </motion.h1>
              </div>
              
              <div className="h-0.5 w-32 md:w-48 bg-neutral-900 overflow-hidden relative">
                <motion.div 
                  initial={{ left: '-100%' }}
                  animate={{ left: `${loadProgress - 100}%` }}
                  transition={{ ease: 'easeOut' }}
                  className="absolute inset-0 bg-brand-neon"
                />
              </div>

              <div className="overflow-hidden">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="font-serif italic text-base md:text-xl text-neutral-400 font-light tracking-widest text-center"
                >
                  &ldquo;Timeless Design, Modern Soul&rdquo;
                </motion.div>
              </div>
            </div>

            {/* Bottom percentage load details */}
            <div className="w-full flex justify-between items-end">
              <div className="flex flex-col gap-1">
                <div className="text-[10px] uppercase font-display tracking-[0.2em] text-brand-neon block">Crafting Atmosphere</div>
                <div className="text-xs text-neutral-400 font-mono tracking-wider">MARBLE PIECES & ANILINE SHIELDS</div>
              </div>

              <div className="text-right flex items-baseline">
                <span className="font-display text-7xl font-bold tracking-tighter leading-none text-white mr-1">{loadProgress}</span>
                <span className="text-xs text-neutral-500 tracking-widest font-display">%</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================= */}
      {/* 3. FIXED GLASS HEADER NAVIGATION */}
      {/* ========================================================= */}
      <motion.nav 
        id="perizo-nav-container"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.4, duration: 1, ease: 'easeOut' }}
        className="fixed top-0 inset-x-0 z-40 p-4 md:p-6"
      >
        <div id="perizo-navbar" className="max-w-[1400px] mx-auto glass-panel rounded-2xl px-6 md:px-10 py-4 flex items-center justify-between border border-white/5 shadow-2xl">
          
          {/* Logo brand */}
          <a 
            href="#hero" 
            onClick={handleInteractiveClickSound}
            onMouseEnter={() => handleInteractiveHover(true, 'PERIZO')} 
            onMouseLeave={() => handleInteractiveHover(false)}
            className="flex items-center gap-2 group select-none cursor-pointer"
          >
            <span className="font-display text-2xl font-bold tracking-[0.18em] text-white">
              PERI<span className="text-brand-neon group-hover:text-white transition-colors duration-500">ZO</span>
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-brand-neon group-hover:scale-150 transition-transform duration-500" />
          </a>

          {/* Nav desktop links */}
          <div className="hidden md:flex items-center gap-10 text-xs uppercase tracking-[0.22em] font-medium font-display text-neutral-300">
            <a href="#about" onClick={handleInteractiveClickSound} onMouseEnter={() => handleInteractiveHover(true, 'STORY')} onMouseLeave={() => handleInteractiveHover(false)} className="hover:text-brand-neon transition-colors">About</a>
            <a href="#collections" onClick={handleInteractiveClickSound} onMouseEnter={() => handleInteractiveHover(true, 'SLIDES')} onMouseLeave={() => handleInteractiveHover(false)} className="hover:text-brand-neon transition-colors">Collections</a>
            <a href="#craft" onClick={handleInteractiveClickSound} onMouseEnter={() => handleInteractiveHover(true, 'DETAILS')} onMouseLeave={() => handleInteractiveHover(false)} className="hover:text-brand-neon transition-colors">Craftsmanship</a>
            <a href="#signature" onClick={handleInteractiveClickSound} onMouseEnter={() => handleInteractiveHover(true, 'SHOP')} onMouseLeave={() => handleInteractiveHover(false)} className="hover:text-brand-neon transition-colors">Signature</a>
            <a href="#testimonials" onClick={handleInteractiveClickSound} onMouseEnter={() => handleInteractiveHover(true, 'REVIEWS')} onMouseLeave={() => handleInteractiveHover(false)} className="hover:text-brand-neon transition-colors">Accolades</a>
          </div>

          {/* Right utility elements (sound controller, CTA) */}
          <div className="flex items-center gap-4">
            {/* Audio toggle */}
            <button 
              id="audio-mute-toggle"
              type="button"
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                if (!soundEnabled) {
                  playHarmonicChime(523.25, 0.4, 'sine', 0.05); // quick alert chime
                }
              }}
              onMouseEnter={() => handleInteractiveHover(true, soundEnabled ? 'MUTE' : 'UNMUTE')} 
              onMouseLeave={() => handleInteractiveHover(false)}
              className="p-3 bg-brand-gray-800 border border-white/5 rounded-full hover:bg-neutral-900 text-brand-neon transition-all hover:scale-105 cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 size={16} className="text-brand-neon animate-pulse" />
              ) : (
                <VolumeX size={16} className="text-neutral-500" />
              )}
            </button>

            {/* Quick Consultation trigger */}
            <a 
              href="#contact" 
              onClick={handleInteractiveClickSound}
              onMouseEnter={() => handleInteractiveHover(true, 'INQUIRE')} 
              onMouseLeave={() => handleInteractiveHover(false)}
              className="px-6 py-2.5 rounded-xl text-neutral-950 font-display font-semibold uppercase tracking-[0.15em] text-xs transition-all relative overflow-hidden bg-brand-neon hover:scale-103 neon-glow-btn"
            >
              Consultation
            </a>
          </div>
        </div>
      </motion.nav>

      {/* ========================================================= */}
      {/* 4. HEROMYTHIC PARALLAX HERO SECTION */}
      {/* ========================================================= */}
      <section 
        id="hero" 
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-screen w-full flex flex-col justify-center items-center px-4 md:px-12 overflow-hidden py-24"
      >
        {/* Dark vignette cinematic ambient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black z-10 pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black to-transparent z-10 pointer-events-none" />
        
        {/* Deep cinematic background with parallax spring and scale zoom */}
        <motion.div 
          style={{ 
            scale: bgScaleLimit,
            opacity: heroOpacity,
            y: heroY,
            x: heroParallaxOffset.x,
          }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=2000"
            alt="PERIZO Luxury Living Room Backdrop"
            fill
            priority
            referrerPolicy="no-referrer"
            className="object-cover object-center filter brightness-[0.25] saturate-[0.8]"
          />
        </motion.div>

        {/* Small neon structural geometric details */}
        <div className="absolute top-[35%] left-[10%] w-[1px] h-32 bg-gradient-to-b from-brand-neon via-transparent to-transparent opacity-30 hidden md:block" />
        <div className="absolute top-[25%] right-[12%] text-right opacity-15 hidden md:block select-none">
          <div className="font-mono text-[9px] tracking-[0.4em] text-brand-neon">COORDINATES // 45.4642° N, 9.1900° E</div>
          <div className="font-mono text-[9px] tracking-[0.4em] text-white">MILAN EXHIBIT 2026</div>
        </div>

        {/* Central storytelling message */}
        <div className="relative z-20 max-w-[1200px] w-full text-center flex flex-col items-center gap-8 mt-12">
          
          {/* Slogan pill tag */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="glass-panel px-5 py-2 rounded-full border border-brand-neon/20 flex items-center gap-2 "
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-neon animate-ping" />
            <span className="text-[10px] md:text-xs font-display uppercase tracking-[0.25em] text-brand-neon">Showroom Milano 2026 // OPEN</span>
          </motion.div>

          {/* Gigantic premium core title */}
          <div className="overflow-visible select-none py-1.5 relative">
            <motion.h1
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[15vw] md:text-[11rem] leading-none font-bold tracking-[0.16em] uppercase text-white"
            >
              PERIZO
            </motion.h1>
            {/* Soft decorative blur spot */}
            <div className="absolute -inset-10 bg-brand-neon/5 blur-[120px] rounded-full pointer-events-none" />
          </div>

          {/* Slogan */}
          <div className="max-w-[700px] overflow-hidden">
            <motion.p
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 2, duration: 1, ease: 'easeOut' }}
              className="font-serif italic font-light text-2xl md:text-4xl text-neutral-300 tracking-wide"
            >
              &ldquo;Timeless Design, Modern Soul&rdquo;
            </motion.p>
          </div>

          <div className="max-w-[500px]">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 2.2, duration: 1 }}
              className="text-xs md:text-sm text-neutral-400 font-sans tracking-wide leading-relaxed"
            >
              Bridging the boundary of classical hand-tooled mastery and cosmic structural geometry. Elegant bespoke masterpieces built for modern architectural icons.
            </motion.p>
          </div>

          {/* CTA actions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-5 items-center justify-center mt-6 z-30"
          >
            <a
              href="#collections"
              onClick={handleInteractiveClickSound}
              onMouseEnter={() => handleInteractiveHover(true, 'GALLERY')}
              onMouseLeave={() => handleInteractiveHover(false)}
              className="px-10 py-5 bg-brand-neon hover:bg-white text-black font-display font-bold uppercase tracking-[0.2em] text-xs rounded-xl shadow-2xl transition-all duration-300 neon-glow-btn flex items-center gap-2"
            >
              <span>Explore Collection</span>
              <ArrowRight size={14} className="stroke-[3]" />
            </a>

            <a
              href="#contact"
              onClick={handleInteractiveClickSound}
              onMouseEnter={() => handleInteractiveHover(true, 'CONSULT')}
              onMouseLeave={() => handleInteractiveHover(false)}
              className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white font-display uppercase tracking-[0.2em] text-xs rounded-xl border border-white/10 hover:border-brand-neon/40 transition-all duration-300 backdrop-blur"
            >
              Book Dossier
            </a>
          </motion.div>
        </div>

        {/* Scroll down mouse kinetic indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer select-none opacity-40 hover:opacity-100 transition-opacity"
          onClick={() => {
            handleInteractiveClickSound();
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-neutral-400">Scroll Beyond</span>
          <div className="w-5 h-8 rounded-full border border-neutral-600 p-1 flex justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-neon animate-bounce" />
          </div>
        </motion.div>
      </section>

      {/* ========================================================= */}
      {/* 5. ABOUT BRAND STORY SECTION */}
      {/* ========================================================= */}
      <section 
        id="about" 
        className="w-full min-h-screen bg-black py-28 md:py-36 px-4 md:px-12 flex items-center justify-center relative border-y border-neutral-900"
      >
        <div className="absolute top-[10%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-neon/15 to-transparent pointer-events-none" />
        
        <div className="max-w-[1300px] w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Text Segment */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex items-center gap-3">
              <span className="w-12 h-[1px] bg-brand-neon" />
              <span className="text-xs font-display uppercase tracking-[0.3em] font-semibold text-brand-neon block">
                Heritage & Philosophy
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white leading-[1.12]">
              Handcrafted in <span className="font-serif italic font-normal text-brand-neon block md:inline">Viterbo.</span> Realized in Infinite Form.
            </h2>

            <div className="flex flex-col gap-6 text-neutral-400 text-sm md:text-base leading-relaxed font-light font-sans max-w-[680px]">
              <p>
                Founded under the Tuscan hills by generational joinery carvers and futuristic architectural sculptors, PERIZO marries raw, noble natural elements with sleek mathematical compositions. Every chair, table, and lounge piece is a structural statement of functional art.
              </p>
              <p className="border-l-2 border-brand-neon pl-4 italic text-neutral-300 font-serif">
                &ldquo;Our designs reject temporary visual trends. We seek timelessness. We mold solid stone, sand-veined alloy, and bouclé linen into silent masterpieces designed to absorb generations of modern life.&rdquo;
              </p>
              <p>
                By sourcing strictly conflict-free Italian marble, verified sustainable forest core pines, and heavy-gauge aerospace alloy, we build for longevity. Our microcheck tolerances of 0.01mm ensure that each piece interlocks seamlessly for durable modular configurations.
              </p>
            </div>

            {/* Quick specifications grid */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/5">
              <div>
                <div className="text-white font-display text-2xl md:text-3xl font-bold">100%</div>
                <div className="text-[10px] md:text-xs text-neutral-500 font-display uppercase tracking-widest mt-1">Italian Origin</div>
              </div>
              <div>
                <div className="text-white font-display text-2xl md:text-3xl font-bold">0.01mm</div>
                <div className="text-[10px] md:text-xs text-neutral-500 font-display uppercase tracking-widest mt-1">Joinery Tolerance</div>
              </div>
              <div>
                <div className="text-white font-display text-2xl md:text-3xl font-bold">25 Yr</div>
                <div className="text-[10px] md:text-xs text-neutral-500 font-display uppercase tracking-widest mt-1">Structural Warranty</div>
              </div>
            </div>
          </div>

          {/* Right Image/Aesthetic Segment with glowing specifications */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl group border border-white/5">
              <Image 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200" 
                alt="PERIZO Craftsmanship Accent armchair"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                referrerPolicy="no-referrer"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-[1.8s] ease-out brightness-90 filter"
              />
              
              {/* Blur gradient cover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent pointer-events-none" />

              {/* Float metadata details mapping */}
              <div className="absolute top-4 right-4 glass-panel px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-1.5 z-20">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-neon animate-pulse" />
                <span className="font-mono text-[9px] uppercase tracking-wider text-white">CHAIR CONFIGURATION SF-01</span>
              </div>

              {/* Floating detail tag on bottom offset */}
              <div className="absolute bottom-6 left-6 right-6 glass-panel-neon p-4 rounded-xl border border-brand-neon/30 backdrop-blur-2xl z-20 flex flex-col gap-1.5">
                <span className="text-[10px] font-display uppercase tracking-[0.2em] text-brand-neon">Material Detail Specimen</span>
                <p className="text-xs text-neutral-300 font-light font-sans">
                  Stitched using heavy premium French Bouclé configured to high abrasion rating scales, coupled to a carved solid organic black walnut frame.
                </p>
              </div>
            </div>

            {/* Glowing neon background orb halo */}
            <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-brand-neon/5 blur-[100px] -z-10 rounded-full" />
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. FEATURED COLLECTIONS (INTERACTIVE CUSTOM CONFIGURATION CARDS) */}
      {/* ========================================================= */}
      <section 
        id="collections" 
        className="w-full bg-brand-gray-900 py-28 md:py-36 px-4 md:px-12 relative overflow-hidden"
      >
        <div className="max-w-[1300px] mx-auto w-full">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-[1px] bg-brand-neon" />
                <span className="text-xs font-display uppercase tracking-[0.3em] font-semibold text-brand-neon block">
                  Interactive Showroom
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                Modern <span className="font-serif italic font-normal text-brand-neon">Specimens</span>
              </h2>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  handleInteractiveClickSound();
                  setActiveCollectionIdx(prev => (prev === 0 ? PRODUCTS.length - 1 : prev - 1));
                }}
                onMouseEnter={() => handleInteractiveHover(true, 'PREVIOUS')}
                onMouseLeave={() => handleInteractiveHover(false)}
                className="w-12 h-12 rounded-full border border-white/10 hover:border-brand-neon bg-brand-gray-800 flex items-center justify-center text-white hover:text-brand-neon transition-all"
              >
                <ChevronLeft size={20} />
              </button>

              <div id="slide-indicators" className="flex gap-2 mx-2">
                {PRODUCTS.map((_, idx) => (
                  <button
                    key={`indicator-${idx}`}
                    type="button"
                    onClick={() => {
                      handleInteractiveClickSound();
                      setActiveCollectionIdx(idx);
                    }}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                      idx === activeCollectionIdx ? 'bg-brand-neon w-6' : 'bg-neutral-700'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  handleInteractiveClickSound();
                  setActiveCollectionIdx(prev => (prev === PRODUCTS.length - 1 ? 0 : prev + 1));
                }}
                onMouseEnter={() => handleInteractiveHover(true, 'NEXT')}
                onMouseLeave={() => handleInteractiveHover(false)}
                className="w-12 h-12 rounded-full border border-white/10 hover:border-brand-neon bg-brand-gray-800 flex items-center justify-center text-white hover:text-brand-neon transition-all"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Interactive Card Canvas Grid */}
          <div className="relative glass-panel rounded-3xl p-6 md:p-12 border border-white/5 shadow-2xl">
            
            {/* Visual background spot */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-brand-neon/5 blur-[150px] pointer-events-none rounded-full" />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              
              {/* Product interactive render showcase window */}
              <div className="lg:col-span-7 flex flex-col gap-6 relative">
                
                {/* Active category pill */}
                <span className="absolute top-4 left-4 z-20 bg-black/70 backdrop-blur px-4 py-1.5 rounded-lg text-[10px] font-display uppercase tracking-widest text-brand-neon border border-white/5">
                  {currentProduct.category}
                </span>

                <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden glass-panel border border-white/10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`img-${activeCollectionIdx}`}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="absolute inset-0"
                    >
                      <Image 
                        src={currentProduct.imageUrl} 
                        alt={currentProduct.name} 
                        fill
                        referrerPolicy="no-referrer"
                        className="object-cover object-center filter saturate-[0.9] hover:scale-110 transition-transform duration-[4s]"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Micro spec indicators row */}
                <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-4">
                  <div className="flex items-center gap-2">
                    <Ruler size={16} className="text-brand-neon" />
                    <div className="flex flex-col">
                      <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-display">Envelope Size</span>
                      <span className="text-[11px] font-mono text-white mt-0.5">{currentProduct.dimensions}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles size={16} className="text-brand-neon" />
                    <div className="flex flex-col">
                      <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-display">Cooled Weight</span>
                      <span className="text-[11px] font-mono text-white mt-0.5">{currentProduct.weight}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield size={16} className="text-brand-neon" />
                    <div className="flex flex-col">
                      <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-display">Testing Standard</span>
                      <span className="text-[11px] font-mono text-white mt-0.5">CATAS Level 3</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Configuration panel on right side */}
              <div className="lg:col-span-5 flex flex-col gap-6 justify-between h-full relative z-10 bg-black/30 p-6 md:p-8 rounded-2xl border border-white/5">
                
                {/* Header detail */}
                <div className="flex flex-col gap-2">
                  <span className="text-brand-neon font-display tracking-[0.25em] text-xs uppercase block">PERIZO CUSTOM CONFIGURATOR</span>
                  <h3 className="font-display text-2xl md:text-3.5xl font-bold text-white">{currentProduct.name}</h3>
                  <span className="text-2xl font-mono text-brand-neon font-semibold mt-1">{currentProduct.price}</span>
                  <p className="font-serif italic text-neutral-400 text-sm mt-1">{currentProduct.slogan}</p>
                </div>

                {/* Description paragraphs */}
                <p className="text-xs md:text-sm text-neutral-400 font-sans leading-relaxed">
                  {currentProduct.description}
                </p>

                {/* INTERACTIVE MATERIAL CHOOSER */}
                <div className="flex flex-col gap-3 py-3 border-y border-white/5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-display uppercase tracking-widest text-neutral-400">Selected Material:</span>
                    <span className="text-brand-neon font-medium font-mono">{currentProduct.materials[selectedMaterials[currentProduct.id]].name}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    {currentProduct.materials.map((mat, mIdx) => (
                      <button
                        key={`${currentProduct.id}-mat-${mIdx}`}
                        type="button"
                        onClick={() => {
                          handleInteractiveClickSound();
                          setSelectedMaterials(prev => ({
                            ...prev,
                            [currentProduct.id]: mIdx
                          }));
                        }}
                        className={`group relative p-0.5 rounded-full border-2 transition-all cursor-pointer ${
                          mIdx === selectedMaterials[currentProduct.id] 
                            ? 'border-brand-neon scale-110' 
                            : 'border-transparent hover:border-neutral-500'
                        }`}
                      >
                        <div 
                          className="w-8 h-8 rounded-full border border-black/30 flex items-center justify-center relative"
                          style={{ backgroundColor: mat.colorHex }}
                        >
                          {mIdx === selectedMaterials[currentProduct.id] && (
                            <Check size={12} className={mat.colorHex === '#EAE5D9' ? 'text-black' : 'text-white'} />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Dynamic Material Info bubble */}
                  <div className="bg-white/5 px-4 py-2.5 rounded-xl border border-white/5">
                    <p className="text-[11px] text-neutral-400 leading-relaxed font-sans font-light">
                      <strong className="text-neutral-200">Specification:</strong> {currentProduct.materials[selectedMaterials[currentProduct.id]].desc}
                    </p>
                  </div>
                </div>

                {/* Call to Actions - Active Product Inquiry */}
                <div className="flex items-center gap-3 mt-2">
                  <button
                    type="button"
                    onClick={() => {
                      handleInteractiveClickSound();
                      setSelectedInquiryProduct(currentProduct);
                    }}
                    onMouseEnter={() => handleInteractiveHover(true, 'ORDER DATA')}
                    onMouseLeave={() => handleInteractiveHover(false)}
                    className="flex-1 py-4 bg-white hover:bg-brand-neon hover:text-black text-black font-display text-xs font-bold uppercase tracking-[0.2em] rounded-xl transition-all duration-300"
                  >
                    Inquire Specification
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => {
                      handleInteractiveClickSound();
                      alert(`Materials spec list: ${currentProduct.features.join(', ')}`);
                    }}
                    className="p-4 bg-brand-gray-800 hover:bg-neutral-900 border border-white/10 rounded-xl hover:border-brand-neon/40 text-neutral-400 hover:text-brand-neon transition-all"
                  >
                    <Sliders size={16} />
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 7. CRAFTSMANSHIP EXPERIENCE (PINNED / CHRONOLOGICAL SCROLL TIMELINE) */}
      {/* ========================================================= */}
      <section 
        id="craft" 
        className="w-full bg-black py-28 md:py-36 px-4 md:px-12 relative overflow-hidden border-y border-neutral-900"
      >
        <div className="max-w-[1300px] mx-auto w-full">
          
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-brand-neon" />
            <span className="text-xs font-display uppercase tracking-[0.3em] font-semibold text-brand-neon block">
              Behind the Blueprint
            </span>
          </div>

          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mb-16 leading-tight">
            The Philosophy of <span className="font-serif italic font-normal text-brand-neon block md:inline">Micrometer Craft.</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            
            {/* Interactive workflow indicators list on Left */}
            <div className="lg:col-span-5 flex flex-col gap-6 justify-center">
              {[
                {
                  title: 'Computational Topology',
                  desc: 'Our blueprints are designed using continuous generative equations. We mathematically compute load distribution arcs, ensuring structural frames exhibit floating curves with minimal material volume.',
                  icon: Compass,
                  metric: '0.00mm stress point overlap',
                  img: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=600'
                },
                {
                  title: 'Bespoke Block Carving',
                  desc: 'Every Italian marble support pillar is sculpted directly from pristine slabs sourced from Tuscany. Generational sculptors refine profiles using diamond wires according to micrometric templates.',
                  icon: Hammer,
                  metric: 'Selected 1-grade massive metamorphic stone',
                  img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600'
                },
                {
                  title: 'Sartorial Tailoring',
                  desc: 'Craftsmen utilize thick pure linen and heavy alpaca wool blends. Each border line is hand-puckered and sewn using double lock-stitches configured to guarantee everlasting seams.',
                  icon: Layers,
                  metric: 'Anti-abrasion certified seams',
                  img: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=600'
                }
              ].map((step, sIdx) => {
                const StepIcon = step.icon;
                return (
                  <button
                    key={`step-btn-${sIdx}`}
                    type="button"
                    onClick={() => {
                      handleInteractiveClickSound();
                      setActiveCraftMilestone(sIdx);
                    }}
                    className={`w-full text-left p-6 rounded-2xl border transition-all relative overflow-hidden flex items-start gap-4 cursor-pointer ${
                      sIdx === activeCraftMilestone 
                        ? 'bg-neutral-900 border-brand-neon/30 scale-[1.02]' 
                        : 'bg-transparent border-white/5 hover:bg-neutral-950 hover:border-neutral-800'
                    }`}
                  >
                    {/* Glowing highlight point on active */}
                    {sIdx === activeCraftMilestone && (
                      <span className="absolute top-0 right-0 w-3 h-3 bg-brand-neon rounded-bl-xl" />
                    )}

                    <div className={`p-3 rounded-xl border ${
                      sIdx === activeCraftMilestone ? 'bg-brand-neon text-black border-brand-neon' : 'bg-brand-gray-800 text-neutral-400 border-neutral-700'
                    }`}>
                      <StepIcon size={20} />
                    </div>

                    <div className="flex-1 flex flex-col gap-1.5">
                      <div className="flex justify-between items-baseline">
                        <span className="font-mono text-[10px] text-brand-neon uppercase tracking-widest">{`0${sIdx + 1} // MILESTONE`}</span>
                        {sIdx === activeCraftMilestone && (
                          <span className="text-[10px] bg-brand-neon/10 text-brand-neon px-2 py-0.5 rounded-full font-mono">active</span>
                        )}
                      </div>
                      <h4 className="font-display font-bold text-lg md:text-xl text-white">{step.title}</h4>
                      <p className="text-xs md:text-sm text-neutral-400 leading-relaxed font-sans">{step.desc}</p>
                      
                      <div className="mt-2 text-[10px] font-mono text-neutral-500 uppercase tracking-wider flex items-center gap-1.5 border-t border-white/5 pt-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 block" />
                        <span>{step.metric}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Cinematic visual display representing active Milestone on the Right */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden glass-panel border border-white/10 shadow-2xl">
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`craft-img-${activeCraftMilestone}`}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={
                        activeCraftMilestone === 0 
                          ? 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=1200'
                          : activeCraftMilestone === 1
                            ? 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200'
                            : 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=1200'
                      }
                      alt="Milestone view"
                      fill
                      referrerPolicy="no-referrer"
                      className="object-cover object-center filter saturate-50 brightness-75"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none" />

                {/* Absolute overlay details of precision values */}
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end z-20">
                  <div className="flex flex-col gap-1 text-white">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-brand-neon">Spec Status</span>
                    <span className="text-xs uppercase font-display tracking-widest font-semibold">Tension Calibration Lock</span>
                  </div>

                  <div className="flex flex-col text-right font-mono text-[10px] text-neutral-400 gap-1">
                    <span>SEAM SPAN: 145/145</span>
                    <span>TOLERANCE: &lt;0.012MM</span>
                  </div>
                </div>
              </div>

              {/* Story summary details box */}
              <div className="bg-brand-gray-900 border border-white/5 p-6 rounded-2xl mt-6 flex gap-4 items-center">
                <Clock size={24} className="text-brand-neon flex-shrink-0" />
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-display uppercase tracking-widest text-[#00ff88]">AVERAGE MASTERPIECE CADENCE</span>
                  <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                    A single PERIZO chair requires over 48 hours of pure active manual sculpting, stitching, assembly, and microcheck certification before receiving the custom-engraved lead signet of warranty.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 8. SIGNATURE PRODUCTS GRID (FLAGSHIPS WITH QUICK PREVIEWS) */}
      {/* ========================================================= */}
      <section 
        id="signature" 
        className="w-full bg-brand-gray-900 py-28 md:py-36 px-4 md:px-12 relative"
      >
        <div id="grid-header" className="max-w-[1300px] mx-auto w-full">
          
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-brand-neon" />
            <span className="text-xs font-display uppercase tracking-[0.3em] font-semibold text-brand-neon block">
              Flagship Curated Showcase
            </span>
          </div>

          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-16 leading-tight">
            The <span className="font-serif italic font-normal text-brand-neon block md:inline">Signature Series</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((prod, pIdx) => (
              <div
                key={`sig-prod-${pIdx}`}
                id={`sig-${prod.id}`}
                className="group relative flex flex-col justify-between glass-panel rounded-2xl p-5 border border-white/5 transition-all duration-500 hover:border-brand-neon/30 hover:scale-[1.01] hover:shadow-2xl"
              >
                <div>
                  {/* Category description label overlay */}
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">{prod.category}</span>
                    <span className="text-xs font-mono text-brand-neon font-medium">{prod.price}</span>
                  </div>

                  {/* Image container with scale-up hover */}
                  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden glass-panel border border-white/5 mb-4">
                    <Image 
                      src={prod.imageUrl} 
                      alt={prod.name} 
                      fill
                      referrerPolicy="no-referrer"
                      className="object-cover object-center filter saturate-[0.85] group-hover:scale-110 group-hover:rotate-1 transition-all duration-[1.5s] ease-out"
                    />
                    
                    {/* Dark gradient blur highlight card */}
                    <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                  </div>

                  {/* Descriptions */}
                  <h3 className="font-display font-semibold text-lg text-white mb-1">{prod.name}</h3>
                  <p className="text-xs text-neutral-400 font-sans line-clamp-3 leading-relaxed mb-4">
                    {prod.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-4">
                  <span className="text-[10px] text-neutral-500 font-mono italic">ENGRAVED SIGNET APPROVED</span>
                  <button
                    type="button"
                    onClick={() => {
                      handleInteractiveClickSound();
                      setSelectedInquiryProduct(prod);
                    }}
                    onMouseEnter={() => handleInteractiveHover(true, 'INQUIRE PIECE')}
                    onMouseLeave={() => handleInteractiveHover(false)}
                    className="flex items-center gap-1.5 text-xs text-brand-neon group-hover:translate-x-1.5 transition-transform duration-300 font-display font-semibold uppercase tracking-wider bg-transparent border-none cursor-pointer"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight size={14} className="stroke-[2.5]" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Slogan highlight footer banner within the grid section */}
          <div className="glass-panel rounded-3xl mt-20 p-8 md:p-12 border border-white/5 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-neon/5 via-transparent to-transparent pointer-events-none" />
            <div className="flex flex-col gap-2 relative z-10">
              <span className="text-xs font-mono text-brand-neon uppercase tracking-widest block">EXCLUSIVE COLLABORATION PACK</span>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight">Looking for personalized material specimens?</h3>
              <p className="text-xs md:text-sm text-neutral-400 font-sans tracking-wide max-w-[650px] mt-1">
                Order a tactile material swatch kit showcasing premium heavy bouclés, oiled aniline leather specimens, and custom quartzite slab segments before locking your design layouts.
              </p>
            </div>

            <a
              href="#contact"
              onClick={handleInteractiveClickSound}
              onMouseEnter={() => handleInteractiveHover(true, 'SAMPLE KIT')}
              onMouseLeave={() => handleInteractiveHover(false)}
              className="px-8 py-4 bg-brand-neon hover:bg-white text-black font-display font-bold uppercase tracking-[0.2em] text-xs rounded-xl shadow-2xl transition-all relative z-10 whitespace-nowrap neon-glow-btn flex items-center gap-2"
            >
              <span>Order Swatch Kit</span>
              <Plus size={14} className="stroke-[3]" />
            </a>
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 9. CUSTOMER ACCOLADES & TESTIMONIALS */}
      {/* ========================================================= */}
      <section 
        id="testimonials" 
        className="w-full bg-black py-28 md:py-36 px-4 md:px-12 relative overflow-hidden border-y border-neutral-900"
      >
        <div className="max-w-[1300px] mx-auto w-full">
          
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-brand-neon" />
            <span className="text-xs font-display uppercase tracking-[0.3em] font-semibold text-brand-neon block">
              Architectural Trust
            </span>
          </div>

          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-16 leading-tight">
            Client & Designer <span className="font-serif italic font-normal text-brand-neon">Accolades</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                quote: 'PERIZO is not simple upholstery furniture. It is sculpture. The Stellar armchair anchors my penthouse lounge in Oslo with absolute geometry and beautiful organic mass.',
                author: 'Alessia Vanni',
                role: 'Principal Architect, Studio Vanni',
                location: 'Milan'
              },
              {
                quote: 'The joinery tolerance they achieve on their marble and dining structures is stellar. To find 0.01mm precise metamorphic alignments with zero structural flaws is rare in modern luxury design.',
                author: 'Marcus Lindqvist',
                role: 'Senior Interior Sculptor, Nordic Living',
                location: 'Stockholm'
              },
              {
                quote: 'The Belgian heavy bouclé we selected is incredibly dense and responds dramatically to floor-to-ceiling lighting shadows. PERIZO combines ancient heritage with a futuristic soul.',
                author: 'Julian Mercer',
                role: 'Luxury Property Developer, Mercer Estates',
                location: 'London'
              }
            ].map((test, tIdx) => (
              <div
                key={`test-card-${tIdx}`}
                className="group p-8 rounded-2xl glass-panel relative border border-white/5 hover:border-brand-neon/20 transition-all duration-300"
              >
                {/* Visual quote accent mark */}
                <span className="font-serif text-brand-neon text-6xl leading-none absolute top-4 left-6 opacity-20 block select-none">“</span>
                
                <div className="flex flex-col justify-between h-full relative z-10 pt-4">
                  <p className="text-sm text-neutral-300 leading-relaxed font-sans font-light italic mb-8">
                    {test.quote}
                  </p>
                  
                  <div className="flex items-center gap-4 border-t border-white/5 pt-4">
                    <div className="w-10 h-10 rounded-full bg-brand-gray-800 border border-brand-neon/30 flex items-center justify-center font-display text-sm font-semibold text-brand-neon">
                      {test.author[0]}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-display font-bold text-sm text-white">{test.author}</span>
                      <span className="text-[10px] text-neutral-400 tracking-wider font-mono uppercase mt-0.5">{test.role}</span>
                      <span className="text-[9px] text-brand-neon font-mono tracking-widest uppercase mt-0.5">{test.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Awards display bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-white/5 mt-16 items-center">
            <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
              <Award size={20} className="text-brand-neon mb-1" />
              <span className="font-display font-medium text-xs text-white uppercase tracking-wider">Compasso d&apos;Oro Nominee</span>
              <span className="text-[10px] text-neutral-500 font-mono mt-0.5">MILANO DESIGN AWARD 2025</span>
            </div>
            <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
              <Award size={20} className="text-brand-neon mb-1" />
              <span className="font-display font-medium text-xs text-white uppercase tracking-wider">Red Dot Premium design</span>
              <span className="text-[10px] text-neutral-500 font-mono mt-0.5">BEST OF THE BEST STRUCTURALS</span>
            </div>
            <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
              <Award size={20} className="text-brand-neon mb-1" />
              <span className="font-display font-medium text-xs text-white uppercase tracking-wider">Architizer A+ Award</span>
              <span className="text-[10px] text-neutral-500 font-mono mt-0.5">RESIDENTIAL FURNITURE CODES</span>
            </div>
            <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
              <Award size={20} className="text-brand-neon mb-1" />
              <span className="font-display font-medium text-xs text-white uppercase tracking-wider">Architectural Digest AD100</span>
              <span className="text-[10px] text-neutral-500 font-mono mt-0.5">CURATED EXCELLENCE SHOWCASE</span>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 10. CONTACT COMPREHENSIVE DOSSIER INQUIRY & FOOTER */}
      {/* ========================================================= */}
      <section 
        id="contact" 
        className="w-full bg-brand-gray-900 py-28 md:py-36 px-4 md:px-12 relative"
      >
        <div className="max-w-[1300px] mx-auto w-full">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left informational footer columns */}
            <div className="lg:col-span-5 flex flex-col gap-8 justify-between h-full">
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-brand-neon" />
                  <span className="text-xs font-display uppercase tracking-[0.3em] font-semibold text-brand-neon block">
                    Contact & Inquiries
                  </span>
                </div>

                <h2 className="font-display text-4xl md:text-5.5xl font-bold tracking-tight text-white leading-none">
                  Arrange a <span className="font-serif italic font-normal text-brand-neon block md:inline">Bespoke Blueprint</span> Consultation.
                </h2>

                <p className="text-xs md:text-sm text-neutral-400 font-sans leading-relaxed max-w-[450px]">
                  Whether you are an interior architect, premium property designer, or lifestyle enthusiast, we invite you to secure custom marble or heavy fabric swatch kits. Connect today to design spaces that stand outside time.
                </p>
              </div>

              {/* Direct Office Specifications */}
              <div className="flex flex-col gap-6 pt-6 border-t border-white/5">
                <div className="flex gap-4 items-start">
                  <MapPin size={18} className="text-brand-neon flex-shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] tracking-widest uppercase font-display text-neutral-500">Showroom Milano</span>
                    <p className="text-xs text-white leading-relaxed font-medium">Via della Spiga 14, Quadrilatero della Moda, 20121 Milano, Italy</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <Hammer size={18} className="text-brand-neon flex-shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] tracking-widest uppercase font-display text-neutral-500">Bespoke Atelier</span>
                    <p className="text-xs text-white leading-relaxed font-medium">Strada Statale Cassia Nord 14b, 01100 Viterbo, Tuscany Region, Italy</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <Mail size={18} className="text-brand-neon flex-shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] tracking-widest uppercase font-display text-neutral-500">Global Concierge</span>
                    <a href="mailto:concierge@perizo.design" className="text-xs hover:text-brand-neon text-white leading-relaxed font-mono font-medium transition-colors">concierge@perizo.design</a>
                  </div>
                </div>
              </div>

              {/* Subtle certification tag */}
              <div className="text-[10px] text-neutral-500 font-mono mt-8 flex items-center gap-1.5 uppercase hover:text-brand-neon transition-colors select-none">
                <span className="w-1.5 h-1.5 bg-brand-neon rounded-full" />
                <span>SECURED AES-256 DIGITAL CONCIERGE LINK</span>
              </div>
            </div>

            {/* Right side contact form with physical swatch selection */}
            <div className="lg:col-span-7 bg-black p-6 md:p-12 rounded-3xl border border-white/10 relative shadow-2xl">
              <div className="absolute top-0 right-10 w-24 h-[1px] bg-gradient-to-r from-transparent via-brand-neon/30 to-transparent pointer-events-none" />
              
              <h3 className="font-display font-bold text-2xl text-white mb-2">Request Swatches & Dossier</h3>
              <p className="text-xs text-neutral-400 mb-8 font-sans leading-relaxed">
                Confirm your parameters below to receive our 2026 furniture collections catalogue and selected physical material samples direct from our Italian warehouse.
              </p>

              <form onSubmit={handleInquirySubmit} className="flex flex-col gap-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] text-neutral-400 font-display uppercase tracking-widest">Your Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-600" size={16} />
                      <input
                        type="text"
                        required
                        placeholder="Johnathan Doe"
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-brand-gray-900 border border-white/5 rounded-xl text-xs md:text-sm text-white focus:outline-none focus:border-brand-neon/60 focus:ring-1 focus:ring-brand-neon/20 transition-all font-sans"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] text-neutral-400 font-display uppercase tracking-widest">Your Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-600" size={16} />
                      <input
                        type="email"
                        required
                        placeholder="john@studio-design.com"
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-brand-gray-900 border border-white/5 rounded-xl text-xs md:text-sm text-white focus:outline-none focus:border-brand-neon/60 focus:ring-1 focus:ring-brand-neon/20 transition-all font-sans"
                      />
                    </div>
                  </div>
                </div>

                {/* PROJECT LEVEL OR INTENT FIELD */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] text-neutral-400 font-display uppercase tracking-widest">Scope / Professional Type</label>
                  <select 
                    className="w-full px-4 py-4 bg-brand-gray-900 border border-white/5 rounded-xl text-xs md:text-sm text-white focus:outline-none focus:border-brand-neon/60 transition-all font-sans"
                    defaultValue="architect"
                  >
                    <option value="architect">Licensed Architect / Developer</option>
                    <option value="designer">Private Interior Designer</option>
                    <option value="homeowner">Private Luxury Homeowner</option>
                    <option value="hotelier">Commercial Hospitality Coordinator</option>
                  </select>
                </div>

                {/* PHYSICAL TOUCH SWATCH SELECTION CHIPS */}
                <div className="flex flex-col gap-3 py-2">
                  <label className="text-[10px] text-[#00ff88] font-display uppercase tracking-widest font-semibold block">Select Your Swatch Specimen Box (Optional)</label>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { name: 'S1-Oatmeal Heavy Bouclé Swatch', weight: 'Organic heavy hand-knit Belgian yarn' },
                      { name: 'L2-Cognac Italian Aniline Leather', weight: 'Generational slow vegetable oiled specimen' },
                      { name: 'M1-Bianco White Marble Chunk', weight: 'Polished authentic Tuscan limestone slab' },
                      { name: 'M2-Patagonia crystalline Quartzite', weight: 'Frosted natural stone light conduit fragment' }
                    ].map((swatch, swIdx) => {
                      const isSelected = selectedSwatches.includes(swatch.name);
                      return (
                        <button
                          key={`swatch-select-${swIdx}`}
                          type="button"
                          onClick={() => toggleSwatchSelection(swatch.name)}
                          className={`p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-brand-neon/10 border-brand-neon ring-1 ring-brand-neon/20' 
                              : 'bg-brand-gray-900 border-white/5 hover:border-neutral-700'
                          }`}
                        >
                          <div className={`p-1 rounded-md border flex items-center justify-center mt-0.5 ${
                            isSelected ? 'bg-brand-neon text-black border-brand-neon' : 'bg-transparent text-neutral-500 border-neutral-700'
                          }`}>
                            <Check size={10} className="stroke-[3]" />
                          </div>
                          <div className="flex flex-col gap-0.5">
                            <span className="text-xs font-display font-medium text-white">{swatch.name}</span>
                            <span className="text-[9px] text-neutral-500 font-mono">{swatch.weight}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] text-neutral-400 font-display uppercase tracking-widest">Additional Notes & Context (Optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Describe your residential or commercial interior scope so we can curate tailored CAD design drawings..."
                    className="w-full p-4 bg-brand-gray-900 border border-white/5 rounded-xl text-xs md:text-sm text-white focus:outline-none focus:border-brand-neon/60 focus:ring-1 focus:ring-brand-neon/20 transition-all font-sans"
                  />
                </div>

                {/* Submissions button */}
                <button
                  type="submit"
                  onMouseEnter={() => handleInteractiveHover(true, 'POST DATA')}
                  onMouseLeave={() => handleInteractiveHover(false)}
                  className="w-full py-5 bg-brand-neon hover:bg-white text-black font-display font-bold uppercase tracking-[0.25em] text-xs rounded-xl shadow-2xl transition-all duration-300 neon-glow-btn cursor-pointer mt-2"
                >
                  Confirm Registered Order
                </button>

              </form>

              {/* SUCCESS MODAL OVERLAY IN CONTAINER */}
              <AnimatePresence>
                {inquirySuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-x-4 inset-y-4 md:inset-x-8 md:inset-y-8 glass-panel-neon rounded-2xl z-20 flex flex-col items-center justify-center text-center p-8 border border-brand-neon"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-neon/25 border border-brand-neon flex items-center justify-center text-brand-neon mb-6">
                      <CheckCircle2 size={36} />
                    </div>
                    
                    <span className="text-[9px] tracking-[0.3em] font-mono text-brand-neon block uppercase animate-pulse mb-1">DATA TRANSMITTED SECURELY</span>
                    <h4 className="text-2xl md:text-3.5xl font-display font-bold text-white tracking-tight">Order Confirmed, {inquiryName}!</h4>
                    
                    <p className="text-xs text-neutral-300 font-sans max-w-[420px] leading-relaxed mt-3">
                      Your registered email <strong className="text-brand-neon font-mono">{inquiryEmail}</strong> has been logged to our Viterbo Atelier database. A custom digital dossier and dispatch details for the scheduled specimens will reach you within 24 hours.
                    </p>

                    <div className="h-[1px] w-32 bg-white/10 my-6" />

                    <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-[0.1em]">CONCIERGE COORDINATOR // GIOVANNA B.</span>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

          {/* Luxury footer design block */}
          <div className="border-t border-white/5 py-16 mt-28 flex flex-col md:flex-row justify-between items-center gap-10">
            
            {/* Left brand signoff */}
            <div className="flex flex-col items-center md:items-start gap-3">
              <div className="flex items-center gap-2 select-none">
                <span className="font-display text-3xl font-extrabold tracking-[0.2em] text-white">PERIZO</span>
                <span className="w-2 h-2 rounded-full bg-brand-neon" />
              </div>
              <span className="text-xs uppercase font-mono tracking-[0.25em] text-neutral-500">
                “Timeless Design, Modern Soul”
              </span>
            </div>

            {/* Middle coordinates */}
            <div className="hidden lg:flex flex-col text-center text-xs tracking-widest uppercase font-display text-neutral-400 gap-1 select-none">
              <span>ESTABLISHED 2012</span>
              <span className="text-neutral-600 font-mono">MILANO // REGD NO-VTB 428-A</span>
            </div>

            {/* Right legal details */}
            <div className="flex flex-col items-center md:items-end text-neutral-500 text-[10px] font-mono gap-1.5 uppercase">
              <span>© {new Date().getFullYear()} PERIZO DESIGN SRL. ALL RIGHTS RESERVED.</span>
              <span className="text-neutral-700 tracking-wider">PRIVACY PORTAL // ATELIER CODES // MONOLITH LOGISTIC</span>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 11. DETAIL WORK SPECIFICATION DRAWERS / INQUIRY MODALS */}
      {/* ========================================================= */}
      <AnimatePresence>
        {selectedInquiryProduct && (
          <div key="modal-overlay-bg" className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop glass screen cover to close */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                handleInteractiveClickSound();
                setSelectedInquiryProduct(null);
              }}
              className="absolute inset-0 bg-black/90 cursor-pointer"
            />

            {/* Interactive product detailing drawer card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-[850px] glass-panel-neon rounded-3xl overflow-hidden border border-brand-neon/40 shadow-2xl z-10 grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto no-scrollbar"
            >
              
              {/* Image side */}
              <div className="md:col-span-5 relative min-h-[220px] md:min-h-full">
                <Image 
                  src={selectedInquiryProduct.imageUrl} 
                  alt={selectedInquiryProduct.name}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover object-center filter saturate-75 brightness-75"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/80 via-transparent to-transparent pointer-events-none" />

                {/* Overlaid parameters details on image */}
                <div className="absolute bottom-6 left-6 text-white flex flex-col gap-1 z-20">
                  <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-brand-neon">Spec ID</span>
                  <span className="font-display font-bold uppercase tracking-widest text-sm text-[#00ff88]">
                    {selectedInquiryProduct.id.replace('-', ' // ')}
                  </span>
                </div>
              </div>

              {/* Form side */}
              <div className="md:col-span-7 p-6 md:p-10 flex flex-col justify-between">
                
                {/* Cancel trigger */}
                <button
                  type="button"
                  onClick={() => {
                    handleInteractiveClickSound();
                    setSelectedInquiryProduct(null);
                  }}
                  className="absolute top-6 right-6 p-2 rounded-full bg-brand-gray-800 text-neutral-400 hover:text-white border border-white/5 hover:border-brand-neon"
                >
                  <X size={16} />
                </button>

                <div className="flex flex-col gap-1.5 mb-6">
                  <span className="text-[10px] tracking-[0.2em] font-display text-brand-neon uppercase font-semibold">Flagship Specimen Docket</span>
                  <h3 className="text-2xl font-display font-extrabold text-white">{selectedInquiryProduct.name}</h3>
                  <span className="text-lg font-mono text-brand-neon">{selectedInquiryProduct.price}</span>
                  <p className="text-xs text-neutral-400 font-sans mt-2 leading-relaxed">
                    A limited serial run product. Custom configured marble pillars or Bouclé coatings are tailored manually by master craftsmen when ordered.
                  </p>
                </div>

                {/* SPECIFICATION PARAMETERS TABLE LIST */}
                <div className="flex flex-col gap-3 py-4 border-y border-white/10 mb-6 font-mono text-xs text-neutral-300">
                  <div className="flex justify-between items-center py-1">
                    <span className="text-neutral-500 uppercase tracking-widest">Envelope Size</span>
                    <span className="text-white text-right">{selectedInquiryProduct.dimensions}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-neutral-500 uppercase tracking-widest">Weight Mass</span>
                    <span className="text-white text-right">{selectedInquiryProduct.weight}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-neutral-500 uppercase tracking-widest">Structural frame</span>
                    <span className="text-[#00ff88] text-right font-sans font-medium">French Pine & Steel</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-neutral-500 uppercase tracking-widest">Atelier dispatch</span>
                    <span className="text-white text-right">4-6 Weeks</span>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="p-4 bg-brand-neon/5 border border-brand-neon/20 rounded-xl">
                    <p className="text-xs text-brand-neon font-sans leading-relaxed flex items-center gap-2">
                      <Sparkles size={14} className="stroke-[2.5]" />
                      <span>Material specimen selected is locked to <strong>{selectedInquiryProduct.materials[selectedMaterials[selectedInquiryProduct.id]].name}</strong>.</span>
                    </p>
                  </div>

                  <a 
                    href="#contact" 
                    onClick={() => {
                      handleInteractiveClickSound();
                      setSelectedInquiryProduct(null);
                    }}
                    className="py-4 bg-brand-neon hover:bg-white text-black font-display font-bold uppercase tracking-[0.2em] text-xs rounded-xl shadow-2xl transition-all duration-300 text-center neon-glow-btn flex items-center justify-center gap-2"
                  >
                    <span>Proceed to Swatch lock</span>
                    <ArrowRight size={14} className="stroke-[3]" />
                  </a>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
