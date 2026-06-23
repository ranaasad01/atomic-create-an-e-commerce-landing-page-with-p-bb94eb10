"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ShoppingBag, Star, ArrowRight, Check, Heart, Truck, RefreshCw, Shield, ChevronRight, Sparkles } from 'lucide-react';
import { APP_NAME, APP_TAGLINE, CATEGORIES } from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";

// ─── Inline Data ────────────────────────────────────────────────────────────

const PRODUCTS = [
  {
    id: "p1",
    name: "Linen Throw Pillow Set",
    category: "Home & Living",
    price: 68,
    originalPrice: 95,
    rating: 4.8,
    reviewCount: 214,
    image: "https://m.media-amazon.com/images/I/81Ez4LqQS2L.jpg",
    badge: "Sale",
    description: "Stonewashed Belgian linen in four muted earth tones. Removable covers, sustainably sourced.",
    isSale: true,
  },
  {
    id: "p2",
    name: "Ceramic Pour-Over Set",
    category: "Home & Living",
    price: 112,
    rating: 4.9,
    reviewCount: 87,
    image: "https://m.media-amazon.com/images/I/7159+ELcEOL._AC_UF894,1000_QL80_.jpg",
    badge: "New",
    description: "Hand-thrown stoneware dripper and carafe. Each piece is one-of-a-kind, food-safe glazed.",
    isNew: true,
  },
  {
    id: "p3",
    name: "Merino Wool Scarf",
    category: "Accessories",
    price: 89,
    rating: 4.7,
    reviewCount: 156,
    image: "https://arancrafts.com/wp-content/uploads/2016/06/1011-TRADITIONAL-MERINO-WOOL-HONEYCOMB-SCARF.jpg",
    description: "Extra-fine 18.5 micron merino. Naturally temperature-regulating, machine washable.",
  },
  {
    id: "p4",
    name: "Hinoki Wood Diffuser",
    category: "Wellness",
    price: 145,
    rating: 4.9,
    reviewCount: 63,
    image: "https://shop.tortoisegeneralstore.com/cdn/shop/products/hinoki-wood-diffuser-945473.jpg?v=1629510066&width=2000",
    badge: "Best Seller",
    description: "Cold-mist ultrasonic diffuser carved from Japanese cypress. Whisper-quiet, 12-hour run time.",
  },
  {
    id: "p5",
    name: "Leather Field Notes Cover",
    category: "Stationery",
    price: 54,
    originalPrice: 72,
    rating: 4.6,
    reviewCount: 198,
    image: "https://www.popovleather.com/cdn/shop/files/leather-field-notes-cover-black-popov-leather-41414951960799.jpg?v=1737495476",
    badge: "Sale",
    description: "Full-grain vegetable-tanned leather. Fits standard Field Notes booklets, ages beautifully.",
    isSale: true,
  },
  {
    id: "p6",
    name: "Organic Cotton Tote",
    category: "Apparel",
    price: 38,
    rating: 4.5,
    reviewCount: 312,
    image: "https://www.ecobags.com/cdn/shop/files/canr-203-1500x2000-a_1.jpg?v=1757960813",
    badge: "New",
    description: "GOTS-certified 12oz canvas. Reinforced handles, interior zip pocket, natural undyed.",
    isNew: true,
  },
  {
    id: "p7",
    name: "Beeswax Candle Trio",
    category: "Wellness",
    price: 76,
    rating: 4.8,
    reviewCount: 141,
    image: "https://i.etsystatic.com/32445476/r/il/beb03a/7504137952/il_570xN.7504137952_668j.jpg",
    description: "100% pure beeswax with cotton wicks. Honey-warm glow, naturally air-purifying.",
  },
  {
    id: "p8",
    name: "Brass Desk Organizer",
    category: "Stationery",
    price: 98,
    rating: 4.7,
    reviewCount: 79,
    image: "https://i.etsystatic.com/30878422/r/il/567d17/6063089082/il_fullxfull.6063089082_5stl.jpg",
    badge: "New",
    description: "Solid brushed brass with a satin finish. Three compartments, weighted base, no-scratch feet.",
    isNew: true,
  },
];

const TESTIMONIALS = [
  {
    id: "t1",
    name: "Margot L.",
    location: "Paris, France",
    avatar: "https://m.media-amazon.com/images/I/912lIKSQigL._AC_UF1000,1000_QL80_.jpg",
    rating: 5,
    text: "Every piece I've ordered from Lumière has exceeded my expectations. The linen pillows are exactly the kind of quiet luxury I was looking for.",
  },
  {
    id: "t2",
    name: "James K.",
    location: "London, UK",
    avatar: "https://www.cultclassicmag.com/_next/image?url=https%3A%2F%2Fimages.prismic.io%2Fcultclassic%2FZtsdkxoQrfVKlzDS_0025_22.jpg%3Fauto%3Dformat%2Ccompress&w=3840&q=75",
    rating: 5,
    text: "The ceramic pour-over set is genuinely beautiful. It makes my morning ritual feel intentional. Packaging was impeccable too.",
  },
  {
    id: "t3",
    name: "Soo-Yeon P.",
    location: "Seoul, South Korea",
    avatar: "https://i.namu.wiki/i/KusdglxPNyy6hipn_3A9I_erbDizS6-1yf-s0fjE8Rmlfa5wQ-Tpc4fVqCmD-bPTbLxEQ4Nps2diET80tx8UjQ.webp",
    rating: 5,
    text: "I've been searching for a diffuser that doesn't look like a gadget. The Hinoki one is a piece of art. Shipping was faster than expected.",
  },
];

const VALUE_PROPS = [
  {
    icon: Truck,
    title: "Free Worldwide Shipping",
    description: "Complimentary shipping on all orders over $75. Tracked, insured, and handled with care.",
  },
  {
    icon: RefreshCw,
    title: "30-Day Returns",
    description: "Not in love with it? Return any item within 30 days, no questions asked.",
  },
  {
    icon: Shield,
    title: "Authenticity Guaranteed",
    description: "Every product is vetted by our curation team. We stand behind every item we carry.",
  },
  {
    icon: Sparkles,
    title: "Thoughtfully Curated",
    description: "We work directly with independent makers and small-batch producers worldwide.",
  },
];

const COLLECTIONS = [
  {
    id: "c1",
    title: "The Morning Ritual",
    subtitle: "Start with intention",
    count: 24,
    image: "https://s3-media0.fl.yelpcdn.com/bphoto/REqtOIPMYC-M1bjj0pZeRQ/348s.jpg",
    accent: "bg-amber-50",
  },
  {
    id: "c2",
    title: "Quiet Interiors",
    subtitle: "Spaces that breathe",
    count: 38,
    image: "https://cdn.sanity.io/images/ruord509/production/a270bb6acf40cc4b121fd220b4274aa798ce2660-800x800.jpg?w=3840&q=75&fit=clip&auto=format",
    accent: "bg-slate-50",
  },
  {
    id: "c3",
    title: "The Well-Dressed Desk",
    subtitle: "Work with beauty",
    count: 17,
    image: "https://media.houseandgarden.co.uk/photos/618939c4121e8bcd243399f0/4:3/w_1280,h_960,c_limit/aj_772_271-copy-house-5mar18-alexander-james_b.jpg",
    accent: "bg-stone-50",
  },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={12}
            className={
              i <= Math.round(rating)
                ? "fill-amber-400 text-amber-400"
                : "fill-slate-200 text-slate-200"
            }
          />
        ))}
      </div>
      <span className="text-xs text-slate-500">
        {rating.toFixed(1)} ({count})
      </span>
    </div>
  );
}

function ProductCard({ product, index }: { product: (typeof PRODUCTS)[0]; index: number }) {
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative bg-white rounded-2xl overflow-hidden border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide ${
              product.isSale
                ? "bg-rose-500 text-white"
                : product.isNew
                ? "bg-indigo-600 text-white"
                : "bg-amber-500 text-white"
            }`}
          >
            {product.badge}
          </span>
        )}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setWished((w) => !w)}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-sm border border-black/5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          aria-label="Wishlist"
        >
          <Heart
            size={15}
            className={wished ? "fill-rose-500 text-rose-500" : "text-slate-400"}
          />
        </motion.button>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <span className="text-xs font-medium text-indigo-600 uppercase tracking-widest">
          {product.category}
        </span>
        <h3 className="font-playfair text-base font-semibold text-slate-900 leading-snug">
          {product.name}
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 flex-1">
          {product.description}
        </p>
        <StarRating rating={product.rating} count={product.reviewCount} />
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-slate-900">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-slate-400 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleAdd}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              added
                ? "bg-emerald-500 text-white"
                : "bg-indigo-600 hover:bg-indigo-500 text-white"
            }`}
          >
            {added ? (
              <>
                <Check size={13} /> Added
              </>
            ) : (
              <>
                <ShoppingBag size={13} /> Add
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <main className="overflow-x-hidden">
      {/* ── Hero ── */}
      <section className="relative min-h-[92vh] flex items-center bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 pt-20">
        {/* Subtle mesh glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-indigo-100/50 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-amber-50/60 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left copy */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col gap-6"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold tracking-wide uppercase">
                <Sparkles size={12} />
                New arrivals for autumn
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.08] tracking-tight text-balance"
            >
              Objects worth
              <br />
              <span className="text-indigo-600">Curated for the discerning eye. We source from independent makers who believe that everyday objects should be beautiful, durable.</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg text-slate-600 leading-relaxed max-w-md text-pretty"
            >
              {APP_TAGLINE} We source from independent makers who believe that
              everyday objects should be beautiful, durable, and honest.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
              <motion.a
                href="#products"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#products")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-[0_4px_14px_rgba(99,102,241,0.35)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                Shop the Collection
                <ArrowRight size={16} />
              </motion.a>
              <motion.a
                href="#collections"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#collections")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-black/10 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              style={{ color: "#1a68d5" }}
              >
                Browse Collections
              </motion.a>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-6 pt-2"
            >
              {[
                { value: "4,800+", label: "Happy customers" },
                { value: "120+", label: "Independent makers" },
                { value: "4.9", label: "Average rating" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="font-playfair text-2xl font-bold text-slate-900">
                    {stat.value}
                  </span>
                  <span className="text-xs text-slate-500">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right image grid */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="hidden lg:grid grid-cols-2 gap-4"
          >
            {PRODUCTS.slice(0, 4).map((product, i) => (
              <motion.div
                key={product.id}
                variants={scaleIn}
                className={`relative overflow-hidden rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)] border border-black/5 ${
                  i === 0 ? "col-span-2 aspect-[16/7]" : "aspect-square"
                }`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <p className="text-white text-sm font-semibold drop-shadow">
                    {product.name}
                  </p>
                  <p className="text-white/80 text-xs">${product.price}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Value Props ── */}
      <section className="bg-white border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {VALUE_PROPS.map((vp) => {
              const Icon = vp.icon;
              return (
                <motion.div
                  key={vp.title}
                  variants={fadeInUp}
                  className="flex flex-col items-start gap-3"
                >
                  <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon size={20} />We work directly with independent makers and small-batch</div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 mb-1">
                      {vp.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {vp.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Collections ── */}
      <section id="collections" className="bg-slate-50 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="mb-12"
          >
            <motion.p
              variants={fadeInUp}
              className="text-xs font-semibold uppercase tracking-widest text-indigo-600 mb-3"
            >
              Curated Edits
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="font-playfair text-4xl md:text-5xl font-bold text-slate-900 tracking-tight text-balance"
            >
              Shop by collection.
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            {COLLECTIONS.map((col, i) => (
              <motion.a
                key={col.id}
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#products")?.scrollIntoView({ behavior: "smooth" });
                }}
                variants={i === 0 ? slideInLeft : i === 2 ? slideInRight : fadeInUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className={`group relative overflow-hidden rounded-2xl border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] cursor-pointer block ${
                  i === 0 ? "md:row-span-2" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden ${
                    i === 0 ? "aspect-[3/4]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-white/70 text-xs font-medium uppercase tracking-widest mb-1">
                      {col.subtitle}
                    </p>
                    <h3 className="font-playfair text-xl font-bold text-white mb-1">
                      {col.title}
                    </h3>
                    <p className="text-white/60 text-xs">{col.count} pieces</p>
                  </div>
                  <div className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <ChevronRight size={14} className="text-white" />
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Products ── */}
      <section id="products" className="bg-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div>
              <motion.p
                variants={fadeInUp}
                className="text-xs font-semibold uppercase tracking-widest text-indigo-600 mb-3"
              >
                Featured Products
              </motion.p>
              <motion.h2
                variants={fadeInUp}
                className="font-playfair text-4xl md:text-5xl font-bold text-slate-900 tracking-tight text-balance"
              >
                Made to be kept.
              </motion.h2>
            </div>
            <motion.p
              variants={fadeInUp}
              className="text-slate-500 text-sm max-w-xs leading-relaxed"
            >
              Each item is chosen for its craft, longevity, and the story behind
              the hands that made it.
            </motion.p>
          </motion.div>

          {/* Category filter */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeIn}
            className="flex flex-wrap gap-2 mb-10"
          >
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  activeCategory === cat
                    ? "bg-indigo-600 text-white shadow-[0_4px_14px_rgba(99,102,241,0.30)]"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>

          {/* Product grid */}
          <motion.div
            key={activeCategory}
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {(filtered ?? []).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
            className="flex justify-center mt-14"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-indigo-200 text-indigo-700 font-semibold rounded-xl hover:bg-indigo-50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              View All Products
              <ArrowRight size={16} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ── About / Brand Story ── */}
      <section id="about" className="bg-slate-900 py-24 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image mosaic */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={slideInLeft}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-4">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/10">
                    <img
                      src="https://imageio.forbes.com/blogs-images/timmaurer/files/2016/05/Artisan-2.jpg?height=456&width=711&fit=bounds"
                      alt="Artisan at work"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square rounded-2xl overflow-hidden border border-white/10">
                    <img
                      src="https://imageio.forbes.com/blogs-images/timmaurer/files/2016/05/Artisan-2.jpg?height=456&width=711&fit=bounds"
                      alt="Natural materials"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-4 pt-8">
                  <div className="aspect-square rounded-2xl overflow-hidden border border-white/10">
                    <img
                      src="https://tenderlovingempire.com/cdn/shop/files/GB__Banner-sept.jpg?v=1758671603&width=3840"
                      alt="Curated products"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/10">
                    <img
                      src="https://tenderlovingempire.com/cdn/shop/files/GB__Banner-sept.jpg?v=1758671603&width=3840"
                      alt="Slow living"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-indigo-600 text-white rounded-2xl px-5 py-4 shadow-xl">
                <p className="font-playfair text-3xl font-bold">120+</p>
                <p className="text-xs text-indigo-200 mt-0.5">Maker partners</p>
              </div>
            </motion.div>

            {/* Copy */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
              className="flex flex-col gap-6"
            >
              <motion.p
                variants={fadeInUp}
                className="text-xs font-semibold uppercase tracking-widest text-indigo-400"
              >
                Our Philosophy
              </motion.p>
              <motion.h2
                variants={fadeInUp}
                className="font-playfair text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight text-balance"
              >
                We believe in fewer, better things.
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-slate-400 leading-relaxed text-pretty"
              >
                {APP_NAME} was founded on a simple conviction: the objects we
                surround ourselves with shape how we feel. We travel the world
                to find makers who share that belief — people who choose craft
                over convenience, and longevity over trend.
              </motion.p>
              <motion.p
                variants={fadeInUp}
                className="text-slate-400 leading-relaxed text-pretty"
              >
                Every product in our shop has been held, tested, and lived with
                by our team before it reaches you. We ask hard questions about
                materials, labor, and environmental impact. If it doesn't pass,
                it doesn't ship.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col gap-3 pt-2">
                {[
                  "Ethically sourced from independent makers",
                  "Carbon-neutral shipping on every order",
                  "1% of revenue donated to reforestation",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <div className="mt-0.5 p-1 rounded-full bg-indigo-600/20 text-indigo-400 flex-shrink-0">
                      <Check size={12} />
                    </div>
                    <span className="text-sm text-slate-300">{point}</span>
                  </div>
                ))}
              </motion.div>
              <motion.div variants={fadeInUp}>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Get in touch
                  <ArrowRight size={16} />
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="bg-indigo-50/60 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="text-center mb-14"
          >
            <motion.p
              variants={fadeInUp}
              className="text-xs font-semibold uppercase tracking-widest text-indigo-600 mb-3"
            >
              Customer Stories
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="font-playfair text-4xl md:text-5xl font-bold text-slate-900 tracking-tight"
            >
              Loved by those who care.
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            {TESTIMONIALS.map((t) => (
              <motion.div
                key={t.id}
                variants={scaleIn}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="bg-white rounded-2xl p-6 border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] flex flex-col gap-4"
              >
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      size={14}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed flex-1 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-black/5">
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-slate-100 flex-shrink-0 border border-black/5">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {t.name}
                    </p>
                    <p className="text-xs text-slate-500">{t.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Contact / CTA ── */}
      <section id="contact" className="bg-white py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="flex flex-col items-center gap-6"
          >
            <motion.div
              variants={scaleIn}
              className="p-3 rounded-2xl bg-indigo-50 text-indigo-600"
            >
              <Sparkles size={28} />
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="font-playfair text-4xl md:text-5xl font-bold text-slate-900 tracking-tight text-balance"
            >
              Something on your mind?
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-slate-500 leading-relaxed max-w-md text-pretty"
            >
              Whether you have a question about a product, a wholesale inquiry,
              or just want to say hello — we read every message and reply within
              one business day.
            </motion.p>

            <motion.form
              variants={fadeInUp}
              onSubmit={(e) => e.preventDefault()}
              className="w-full max-w-lg flex flex-col gap-4 mt-2"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your name"
                  className="px-4 py-3 rounded-xl border border-black/10 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-slate-50"
                />
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="px-4 py-3 rounded-xl border border-black/10 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-slate-50"
                />
              </div>
              <textarea
                rows={4}
                placeholder="Tell us what's on your mind..."
                className="px-4 py-3 rounded-xl border border-black/10 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-slate-50 resize-none"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-[0_4px_14px_rgba(99,102,241,0.35)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                Send Message
              </motion.button>
            </motion.form>
          </motion.div>
        </div>
      </section>
    </main>
  );
}