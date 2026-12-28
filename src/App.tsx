import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ChevronRight,
  ChevronLeft,
  ShoppingBag,
  Search,
  X,
  Plus,
  Minus,
  Check,
  Menu,
  ZoomIn,
} from 'lucide-react';
import { ArgonPreloader } from './components/ArgonPreloader';
import { HeroScrollStage } from './components/HeroScrollStage';
import { ScrollFilmSection } from './components/ScrollFilmSection';
import {
  BIKE_MODELS,
  type BikeColorway,
  type BikeModel,
} from './data/bikes';

const CHAPTERS = [
  { id: 'hero', label: '01 HERO' },
  { id: 'bikes', label: '02 SPECS' },
  { id: 'lineup', label: '03 LINEUP' },
  { id: 'aerolab', label: '04 WIND TUNNEL' },
  { id: 'engineering', label: '05 CARBON LAB' },
  { id: 'performance', label: '06 OPEN ROAD' },
];

function sizeForHeight(cm: number): string {
  if (cm < 168) return 'XS';
  if (cm < 175) return 'S';
  if (cm < 182) return 'M';
  if (cm < 189) return 'L';
  return 'XL';
}

gsap.registerPlugin(ScrollTrigger);

interface CartItem {
  bike: BikeModel;
  colorway: BikeColorway;
  size: string;
  qty: number;
}

const FRAME_SIZES = ['XS', 'S', 'M', 'L', 'XL'];

export default function App() {
  const [showcaseIdx, setShowcaseIdx] = useState(0);
  const [activeColor, setActiveColor] = useState<BikeColorway>(BIKE_MODELS[0].defaultColor);
  const [selectedSize, setSelectedSize] = useState('M');
  const [riderHeightCm, setRiderHeightCm] = useState(178);
  const [zoomed, setZoomed] = useState(false);

  const [pageProgress, setPageProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState('hero');
  const [newsletterJoined, setNewsletterJoined] = useState(false);

  const [filterCat, setFilterCat] = useState<'ALL' | 'TRI' | 'AERO' | 'ROAD'>('ALL');

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const [contactOpen, setContactOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState('');

  const showcaseRef = useRef<HTMLElement>(null);
  const lineupRef = useRef<HTMLElement>(null);

  const currentBike = BIKE_MODELS[showcaseIdx];
  const filteredLineup =
    filterCat === 'ALL'
      ? BIKE_MODELS
      : BIKE_MODELS.filter((b) => b.category === filterCat);

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.bike.price * i.qty, 0);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 2400);
  };

  const selectModel = (index: number) => {
    const safeIdx = (index + BIKE_MODELS.length) % BIKE_MODELS.length;
    setShowcaseIdx(safeIdx);
    setActiveColor(BIKE_MODELS[safeIdx].defaultColor);
    setZoomed(false);
  };

  const addToCart = (bike: BikeModel, color?: BikeColorway, size = selectedSize) => {
    const chosenColor = color || bike.defaultColor;
    setOrderConfirmed(false);
    setCart((prev) => {
      const existing = prev.find(
        (i) => i.bike.id === bike.id && i.colorway.name === chosenColor.name && i.size === size
      );
      if (existing) {
        return prev.map((i) => (i === existing ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { bike, colorway: chosenColor, size, qty: 1 }];
    });
    showToast(`Added ${bike.name} (${size}) to bag`);
  };

  const updateCartQty = (idx: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, i) => (i === idx ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Lenis Smooth Scroll + GSAP ScrollTrigger Choreography
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onWindowScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setPageProgress(Math.min(1, Math.max(0, window.scrollY / max)));

      const mid = window.scrollY + window.innerHeight * 0.4;
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.offsetTop <= mid) {
          setActiveChapter(CHAPTERS[i].id);
          break;
        }
      }
    };
    onWindowScroll();
    window.addEventListener('scroll', onWindowScroll, { passive: true });

    const ctx = gsap.context(() => {
      // 1. Spec Showcase Entrance
      if (showcaseRef.current) {
        gsap.from('.spec-reveal', {
          y: 26,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: showcaseRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      }

      // 2. Product Lineup Staggered Cards
      if (lineupRef.current) {
        gsap.from('.lineup-card', {
          y: 30,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: lineupRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      }
    });

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', onWindowScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#1C1C1E] text-[#F5F5F7]">
      {/* CINEMATIC OPENING CARBON CURTAIN PRELOADER */}
      <ArgonPreloader />

      {/* FLOATING RIGHT-EDGE CHAPTER NAVIGATION (DESKTOP) */}
      <aside
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
        aria-label="Page chapters"
      >
        {CHAPTERS.map((ch) => {
          const active = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollTo(ch.id)}
              className="group flex items-center gap-2.5"
            >
              <span
                className={`font-mono-tech text-[9px] tracking-[0.18em] transition ${
                  active
                    ? 'text-[#E84C2B] opacity-100'
                    : 'text-zinc-400 opacity-0 group-hover:opacity-100'
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  active
                    ? 'h-2.5 w-2.5 bg-[#E84C2B] shadow-[0_0_10px_#E84C2B]'
                    : 'h-1.5 w-1.5 bg-zinc-500/60 group-hover:bg-white'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* ================= STICKY CARBON NAVBAR (TRANSPARENT OVER HERO) ================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
          activeChapter === 'hero' && !mobileMenuOpen
            ? 'border-transparent bg-transparent'
            : 'border-white/10 bg-[#18181A]/90 backdrop-blur-md'
        }`}
      >
        {/* Global Racing-Orange Page Scroll Progress Bar */}
        <div className="absolute bottom-0 left-0 h-[2px] w-full bg-white/5">
          <div
            className="h-full bg-[#E84C2B] transition-[width] duration-75"
            style={{ width: `${Math.round(pageProgress * 100)}%` }}
          />
        </div>
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-4 sm:px-8">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="grid h-8 w-8 place-items-center bg-[#E84C2B] text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M12 3L3 20h4.2l4.8-9.4L16.8 20H21L12 3z" />
              </svg>
            </span>
            <span className="font-display text-2xl font-extrabold tracking-[0.14em] text-white">
              ARGON 18
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 text-xs font-semibold tracking-[0.18em] text-zinc-300 md:flex">
            <button type="button" onClick={() => scrollTo('hero')} className="hover:text-white transition">
              ABOUT
            </button>
            <button type="button" onClick={() => scrollTo('bikes')} className="hover:text-white transition">
              BIKES
            </button>
            <button type="button" onClick={() => scrollTo('lineup')} className="hover:text-white transition">
              LINEUP
            </button>
            <button type="button" onClick={() => scrollTo('aerolab')} className="hover:text-white transition">
              AERO LAB
            </button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative flex h-9 items-center gap-1.5 rounded-sm border border-white/15 bg-white/5 px-3 text-xs font-semibold text-white hover:border-[#E84C2B] transition"
              aria-label="Open bike bag"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{totalItems}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setContactSent(false);
                setContactOpen(true);
              }}
              className="hidden bg-[#E84C2B] px-4 py-2 text-xs font-bold tracking-[0.14em] text-white hover:bg-[#F25C3B] transition sm:inline-block"
            >
              CONTACT US
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center border border-white/15 text-white md:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#161618] px-6 py-5 md:hidden">
            <div className="flex flex-col gap-4 text-sm font-semibold tracking-[0.16em] text-zinc-200">
              <button type="button" onClick={() => scrollTo('hero')} className="text-left">
                ABOUT
              </button>
              <button type="button" onClick={() => scrollTo('bikes')} className="text-left">
                BIKES &amp; SPECS
              </button>
              <button type="button" onClick={() => scrollTo('lineup')} className="text-left">
                PRODUCT LINEUP
              </button>
              <button type="button" onClick={() => scrollTo('aerolab')} className="text-left">
                AERO LAB
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setContactOpen(true);
                }}
                className="mt-2 bg-[#E84C2B] py-2.5 text-center text-xs font-bold tracking-[0.16em] text-white"
              >
                BOOK A TEST RIDE
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ================= 1. 340VH PINNED 3-ACT SCROLL-DRIVEN HERO ================= */}
        <HeroScrollStage onExploreClick={() => scrollTo('bikes')} />

        {/* ================= 2. LIGHT STUDIO SPEC SHOWCASE ================= */}
        <section
          ref={showcaseRef}
          id="bikes"
          className="relative bg-[#E6E6E8] py-20 text-[#1A1A1C] sm:py-28"
        >
          <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-5 sm:px-10 lg:grid-cols-12">
            {/* Left Technical Column */}
            <div className="spec-reveal lg:col-span-5">
              <span className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-[#E84C2B] uppercase">
                {currentBike.series}
              </span>
              <h2 className="font-display mt-2 text-5xl font-extrabold tracking-tight text-[#141416] sm:text-6xl">
                ARGON 18
              </h2>
              <p className="font-display text-2xl font-bold tracking-wide text-zinc-600">
                {currentBike.name} · ${currentBike.price.toLocaleString()}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                {currentBike.description}
              </p>

              {/* Structured Technical Spec Table */}
              <div className="mt-7 divide-y divide-zinc-300/80 border-y border-zinc-300/80 text-xs">
                {currentBike.specs.map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between py-2.5">
                    <span className="font-mono-tech text-zinc-500 uppercase">{spec.label}</span>
                    <span className="font-semibold text-[#18181B]">{spec.value}</span>
                  </div>
                ))}
              </div>

              {/* Colorway + Size Selector */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono-tech block text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                    FINISH: {activeColor.name}
                  </span>
                  <div className="mt-2 flex items-center gap-2.5">
                    {currentBike.colorways.map((cw) => {
                      const active = cw.name === activeColor.name;
                      return (
                        <button
                          key={cw.name}
                          type="button"
                          onClick={() => setActiveColor(cw)}
                          className={`h-7 w-7 rounded-full border-2 transition ${
                            active ? 'scale-110 border-[#E84C2B]' : 'border-zinc-400/60'
                          }`}
                          style={{
                            background: `linear-gradient(135deg, ${cw.primary} 55%, ${cw.accent} 45%)`,
                          }}
                          aria-label={`Select ${cw.name}`}
                        />
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="font-mono-tech block text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                    FRAME SIZE · RECOMMENDED: <strong className="text-[#E84C2B]">{selectedSize}</strong>
                  </span>
                  <div className="mt-2 flex items-center gap-1.5">
                    {FRAME_SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`h-7 w-8 text-[11px] font-bold transition ${
                          selectedSize === sz
                            ? 'bg-[#18181B] text-white'
                            : 'bg-white text-zinc-700 hover:bg-zinc-200'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Rider Height -> Live Frame Fit Calculator */}
              <div className="mt-4 rounded-sm border border-zinc-300/80 bg-white/65 px-4 py-3">
                <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] text-zinc-600">
                  <span>RIDER HEIGHT FIT CALCULATOR</span>
                  <span className="font-bold text-[#141416]">
                    {riderHeightCm} CM → SIZE {selectedSize}
                  </span>
                </div>
                <input
                  type="range"
                  min={160}
                  max={196}
                  value={riderHeightCm}
                  onChange={(e) => {
                    const cm = Number(e.target.value);
                    setRiderHeightCm(cm);
                    setSelectedSize(sizeForHeight(cm));
                  }}
                  className="mt-2 h-1.5 w-full cursor-pointer accent-[#E84C2B]"
                  aria-label="Rider height in centimeters"
                />
              </div>

              {/* ORDER NOW CTA */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(currentBike, activeColor, selectedSize)}
                  className="bg-[#E84C2B] px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-white shadow-lg shadow-[#E84C2B]/25 hover:bg-[#F25C3B] transition"
                >
                  ORDER NOW · ${currentBike.price.toLocaleString()}
                </button>
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="flex items-center gap-2 border border-zinc-400 bg-white/70 px-4 py-3.5 text-xs font-semibold text-zinc-800 hover:bg-white transition"
                >
                  <ZoomIn className="h-4 w-4" />
                  {zoomed ? 'RESET ZOOM' : 'INSPECT FRAME'}
                </button>
              </div>
            </div>

            {/* Right Interactive Photorealistic Bike Stage */}
            <div className="spec-reveal relative flex flex-col items-center lg:col-span-7">
              <div
                className={`relative flex w-full items-center justify-center overflow-hidden rounded-sm p-3 sm:p-6 ${
                  currentBike.isDarkPhoto ? 'bg-[#121316]' : 'bg-[#D6D7DA]'
                }`}
              >
                {/* Left / Right Switcher Arrows */}
                <button
                  type="button"
                  onClick={() => selectModel(showcaseIdx - 1)}
                  className="absolute left-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-white/85 text-zinc-900 shadow hover:bg-white transition"
                  aria-label="Previous model"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div
                  className={`w-full overflow-hidden transition-transform duration-500 ${
                    zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                  }`}
                  onClick={() => setZoomed((z) => !z)}
                >
                  <img
                    src={currentBike.image}
                    alt={currentBike.name}
                    className="w-full select-none object-contain transition-all duration-300"
                    style={{ filter: activeColor.filter }}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => selectModel(showcaseIdx + 1)}
                  className="absolute right-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-white/85 text-zinc-900 shadow hover:bg-white transition"
                  aria-label="Next model"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Model Indicator Dots */}
              <div className="mt-5 flex items-center gap-2.5">
                {BIKE_MODELS.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => selectModel(idx)}
                    className={`h-1.5 transition-all ${
                      idx === showcaseIdx ? 'w-10 bg-[#E84C2B]' : 'w-4 bg-zinc-400 hover:bg-zinc-600'
                    }`}
                    aria-label={`View ${m.name}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= 3. PRODUCT LINEUP CATALOG ================= */}
        <section
          ref={lineupRef}
          id="lineup"
          className="bg-[#F3F3F5] py-20 text-[#18181B] sm:py-24"
        >
          <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-zinc-500 uppercase">
                  2026 CARBON COLLECTION
                </span>
                <h2 className="font-display mt-1 text-4xl font-extrabold tracking-tight text-[#141416] sm:text-5xl">
                  PRODUCT LINEUP
                </h2>
              </div>

              {/* Category Filters */}
              <div className="flex flex-wrap items-center gap-2">
                {(['ALL', 'TRI', 'AERO', 'ROAD'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilterCat(cat)}
                    className={`px-4 py-2 text-xs font-bold tracking-[0.14em] transition ${
                      filterCat === cat
                        ? 'bg-[#18181B] text-white'
                        : 'bg-white text-zinc-600 hover:bg-zinc-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* White Studio Product Cards */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredLineup.map((bike) => {
                const origIdx = BIKE_MODELS.findIndex((b) => b.id === bike.id);
                return (
                  <article
                    key={bike.id}
                    className="lineup-card group flex flex-col justify-between bg-white p-5 shadow-sm ring-1 ring-zinc-200/80 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech bg-[#18181B] px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-[#D4B895]">
                          {bike.badge}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            selectModel(origIdx);
                            scrollTo('bikes');
                          }}
                          className="grid h-8 w-8 place-items-center rounded-full bg-zinc-100 text-zinc-700 hover:bg-[#E84C2B] hover:text-white transition"
                          aria-label={`Inspect ${bike.name}`}
                        >
                          <Search className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div
                        className={`my-4 cursor-pointer overflow-hidden rounded-sm transition duration-500 group-hover:scale-[1.03] ${
                          bike.isDarkPhoto ? 'bg-[#121316]' : 'bg-[#D8D9DC]'
                        }`}
                        onClick={() => {
                          selectModel(origIdx);
                          scrollTo('bikes');
                        }}
                      >
                        <img
                          src={bike.image}
                          alt={bike.name}
                          className="aspect-[16/10] w-full object-cover"
                          style={{ filter: bike.defaultColor.filter }}
                        />
                      </div>

                      <h3 className="font-display text-2xl font-extrabold tracking-wide text-[#141416]">
                        {bike.name}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-500">{bike.tagline}</p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4">
                      <span className="font-display text-2xl font-bold text-[#141416]">
                        ${bike.price.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => addToCart(bike, bike.defaultColor, 'M')}
                        className="bg-[#E84C2B] px-3.5 py-2 text-[11px] font-bold tracking-[0.14em] text-white hover:bg-[#F25C3B] transition"
                      >
                        ADD TO BAG
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= 4. PINNED 60FPS WIND-TUNNEL & MACRO CARBON FILM ================= */}
        <ScrollFilmSection
          id="aerolab"
          folder="/frames/aero"
          frameCount={72}
          eyebrow="02 / WIND TUNNEL & CARBON ENGINEERING"
          title="SCULPTED BY AIR."
          subtitle="Every millimeter of unidirectional T1100G carbon is tuned in the Montreal wind tunnel — internal cockpit routing, 80mm deep rims, and electronic Di2 precision."
          stats={[
            { value: '-18.4W', label: 'AERO DRAG' },
            { value: '790G', label: 'CARBON LAYUP' },
            { value: '0.04S', label: 'DI2 SHIFT' },
          ]}
        />

        {/* ================= 4.5 EDITORIAL ENGINEERING BREAK BETWEEN FILMS ================= */}
        <section id="engineering" className="bg-[#ECECEF] text-[#141416]">
          {/* Kinetic Carbon Marquee Strip */}
          <div className="overflow-hidden border-y border-white/10 bg-[#141416] py-3.5 text-[#D4B895]">
            <div className="argon-marquee-track font-mono-tech text-xs font-semibold tracking-[0.22em] uppercase">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex shrink-0 items-center gap-8 pr-8">
                  <span>T1100G AEROSPACE CARBON</span>
                  <span className="text-[#E84C2B]">✦</span>
                  <span>MONTREAL WIND TUNNEL</span>
                  <span className="text-[#E84C2B]">✦</span>
                  <span>-18.4W DRAG REDUCTION</span>
                  <span className="text-[#E84C2B]">✦</span>
                  <span>UCI WORLDTOUR PROVEN</span>
                  <span className="text-[#E84C2B]">✦</span>
                  <span>12-SPEED DURA-ACE DI2</span>
                  <span className="text-[#E84C2B]">✦</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-10 sm:py-24">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-zinc-300 pb-10">
              <div>
                <span className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-[#E84C2B] uppercase">
                  ENGINEERING PILLARS
                </span>
                <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-[#141416] sm:text-6xl">
                  PRECISION IN EVERY WATT.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-zinc-600">
                Before a single frame hits the asphalt, it survives 400+ hours of CFD wind-tunnel
                modeling and finite-element carbon stress testing in Montreal.
              </p>
            </div>

            {/* 3 Architectural Engineering Cards */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  num: '01',
                  metric: '790G',
                  title: 'MONOCOQUE T1100G LAYUP',
                  desc: 'Over 340 laser-cut unidirectional carbon plies hand-laid for ruthless bottom-bracket stiffness and featherweight climbing.',
                },
                {
                  num: '02',
                  metric: '3D FIT',
                  title: 'PRESS-FIT HEADTUBE SYSTEM',
                  desc: 'Three structural headtube heights increase front-end stiffness by up to 11% over conventional spacer stacks.',
                },
                {
                  num: '03',
                  metric: '-4.8W',
                  title: 'ZERO-CABLE AERO COCKPIT',
                  desc: 'Fully internal hydraulic routing and truncated Kamm-tail fork blades slice cleanly through 15° crosswinds.',
                },
              ].map((pillar) => (
                <div
                  key={pillar.num}
                  className="flex flex-col justify-between bg-white p-7 shadow-sm ring-1 ring-zinc-200/80"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-bold tracking-[0.2em] text-zinc-400">
                        {pillar.num} / ARCHITECTURE
                      </span>
                      <span className="font-display text-3xl font-extrabold text-[#E84C2B]">
                        {pillar.metric}
                      </span>
                    </div>
                    <h3 className="font-display mt-5 text-2xl font-extrabold tracking-wide text-[#141416]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                      {pillar.desc}
                    </p>
                  </div>
                  <div className="mt-6 h-1 w-14 bg-[#141416]" />
                </div>
              ))}
            </div>

            {/* Pro Rider Endorsement Strip */}
            <div className="mt-10 flex flex-col items-start justify-between gap-6 bg-[#18181B] p-8 text-white sm:flex-row sm:items-center sm:p-10">
              <div className="max-w-2xl">
                <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#D4B895] uppercase">
                  WORLDTOUR FEEDBACK
                </span>
                <p className="font-display mt-2 text-2xl font-bold tracking-wide text-white sm:text-3xl">
                  &ldquo;AT 55 KM/H IN CROSSWINDS, THE E-119 FEELS LOCKED ON RAILS. PURE,
                  UNFILTERED SPEED.&rdquo;
                </p>
                <span className="font-mono-tech mt-2 block text-xs text-zinc-400">
                  — MARC-ANTOINE LAURENT · PRO PELOTON TEST RIDER
                </span>
              </div>
              <button
                type="button"
                onClick={() => scrollTo('bikes')}
                className="shrink-0 bg-[#E84C2B] px-6 py-3.5 text-xs font-bold tracking-[0.18em] text-white hover:bg-[#F25C3B] transition"
              >
                CONFIGURE YOURS
              </button>
            </div>
          </div>
        </section>

        {/* ================= 5. PINNED 60FPS ROAD SPEED & PERFORMANCE FILM ================= */}
        <ScrollFilmSection
          id="performance"
          folder="/frames/road"
          frameCount={72}
          eyebrow="03 / REAL-WORLD VELOCITY"
          title="BORN FOR THE OPEN ROAD."
          subtitle="From alpine descents to coastal breakaways — experience effortless stability and race-winning power transfer at 60+ km/h."
          stats={[
            { value: '62 KM/H', label: 'TUNNEL TESTED' },
            { value: '142 N/MM', label: 'BB STIFFNESS' },
            { value: 'UCI PRO', label: 'RACE CERTIFIED' },
          ]}
          ctaLabel="BOOK A PRIVATE TEST RIDE"
          onCtaClick={() => {
            setContactSent(false);
            setContactOpen(true);
          }}
        />
      </main>

      {/* ================= EDITORIAL DARK FOOTER ================= */}
      <footer className="border-t border-white/10 bg-[#101012] py-16 text-zinc-400">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="font-display text-4xl font-extrabold tracking-[0.14em] text-[#D4B895]">
                ARGON 18
              </div>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-zinc-400">
                Engineered in Montreal for WorldTour speed, wind-tunnel aerodynamics, and
                uncompromising carbon craft.
              </p>
              <div className="font-mono-tech mt-4 text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                MONTREAL · ZURICH · MILAN · TOKYO
              </div>
            </div>

            <div className="md:col-span-3">
              <div className="font-mono-tech text-[10px] font-bold tracking-[0.22em] text-[#E84C2B] uppercase">
                NAVIGATION
              </div>
              <div className="mt-4 flex flex-col items-start gap-2.5 text-xs font-semibold tracking-[0.14em]">
                {CHAPTERS.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => scrollTo(ch.id)}
                    className="hover:text-white transition"
                  >
                    {ch.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="font-mono-tech text-[10px] font-bold tracking-[0.22em] text-[#D4B895] uppercase">
                2026 CARBON DROP ALERTS
              </div>
              <p className="mt-3 text-xs text-zinc-400">
                Get early access to limited WorldTour team framesets and private wind-tunnel fits.
              </p>
              {newsletterJoined ? (
                <div className="mt-4 flex items-center gap-2 border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-300">
                  <Check className="h-4 w-4" /> You&apos;re on the VIP Carbon Drop list.
                </div>
              ) : (
                <form
                  className="mt-4 flex"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setNewsletterJoined(true);
                  }}
                >
                  <input
                    required
                    type="email"
                    placeholder="you@domain.com"
                    className="w-full border border-white/15 bg-[#18181B] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#E84C2B]"
                  />
                  <button
                    type="submit"
                    className="shrink-0 bg-[#E84C2B] px-5 py-2.5 text-[11px] font-bold tracking-[0.16em] text-white hover:bg-[#F25C3B] transition"
                  >
                    JOIN
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[10px] tracking-[0.18em] text-zinc-500">
            <span>© 2026 ARGON 18 PERFORMANCE CYCLES · ALL RIGHTS RESERVED</span>
            <span>BUILT FOR SPEED · STYLE · ADVENTURE</span>
          </div>
        </div>
      </footer>

      {/* ================= SLIDE-OVER BIKE BAG DRAWER ================= */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="flex h-full w-full max-w-md flex-col bg-[#1A1A1D] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#E84C2B]">
                  YOUR BUILD GARAGE
                </span>
                <h3 className="font-display text-2xl font-extrabold tracking-wide">
                  BIKE BAG ({totalItems})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="grid h-9 w-9 place-items-center border border-white/15 hover:border-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="py-16 text-center text-sm text-zinc-400">
                  Your garage is empty. Select a carbon build to begin.
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={`${item.bike.id}-${item.colorway.name}-${item.size}`}
                    className="flex items-center justify-between gap-4 border border-white/10 bg-[#222226] p-4"
                  >
                    <div>
                      <div className="font-display text-xl font-bold">{item.bike.name}</div>
                      <div className="font-mono-tech text-[11px] text-zinc-400">
                        {item.colorway.name} · Size {item.size}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[#D4B895]">
                        ${item.bike.price.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border border-white/15 px-2 py-1">
                      <button type="button" onClick={() => updateCartQty(idx, -1)}>
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold">{item.qty}</span>
                      <button type="button" onClick={() => updateCartQty(idx, 1)}>
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-white/10 p-6">
                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Estimated Total</span>
                  <span className="font-display text-3xl font-extrabold text-[#D4B895]">
                    ${subtotal.toLocaleString()}
                  </span>
                </div>
                {orderConfirmed ? (
                  <div className="flex items-center gap-2 border border-emerald-500/40 bg-emerald-500/15 p-3.5 text-xs font-semibold text-emerald-300">
                    <Check className="h-4 w-4 shrink-0" />
                    Build reserved! Our Argon 18 specialist will confirm your frame fit.
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setOrderConfirmed(true)}
                    className="w-full bg-[#E84C2B] py-3.5 text-xs font-bold tracking-[0.18em] text-white hover:bg-[#F25C3B] transition"
                  >
                    RESERVE CARBON BUILD
                  </button>
                )}
              </div>
            )}
          </aside>
        </div>
      )}

      {/* ================= TEST RIDE / CONTACT MODAL ================= */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="w-full max-w-lg border border-white/15 bg-[#1B1B1E] p-7 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#E84C2B]">
                  ARGON 18 PERFORMANCE STUDIO
                </span>
                <h3 className="font-display mt-1 text-3xl font-extrabold">
                  BOOK YOUR TEST RIDE
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                className="grid h-8 w-8 place-items-center border border-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {contactSent ? (
              <div className="py-10 text-center">
                <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#E84C2B] text-white">
                  <Check className="h-6 w-6" />
                </div>
                <p className="font-display text-2xl font-bold">TEST RIDE REQUESTED</p>
                <p className="mt-1 text-xs text-zinc-400">
                  Our bike-fit team will reach out within 24 hours.
                </p>
              </div>
            ) : (
              <form
                className="mt-5 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSent(true);
                }}
              >
                <input
                  required
                  type="text"
                  placeholder="Your Name"
                  className="w-full border border-white/15 bg-[#131315] px-4 py-3 text-sm text-white outline-none focus:border-[#E84C2B]"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-white/15 bg-[#131315] px-4 py-3 text-sm text-white outline-none focus:border-[#E84C2B]"
                />
                <select className="w-full border border-white/15 bg-[#131315] px-4 py-3 text-sm text-white outline-none focus:border-[#E84C2B]">
                  {BIKE_MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} (${m.price.toLocaleString()})
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="w-full bg-[#E84C2B] py-3.5 text-xs font-bold tracking-[0.18em] text-white hover:bg-[#F25C3B] transition"
                >
                  CONFIRM TEST RIDE
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ================= TOAST ================= */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 border border-[#E84C2B]/50 bg-[#18181B] px-5 py-3 text-xs font-semibold text-white shadow-2xl">
          <Check className="h-4 w-4 text-[#E84C2B]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
