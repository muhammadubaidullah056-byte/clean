import React from 'react';
import { Calendar, ArrowRight, ShieldCheck, Star, Users } from 'lucide-react';
import { motion } from 'motion/react';

const heroImage = "/src/assets/images/hero_clean_1782632138114.jpg";

interface HeroProps {
  onBookNowClick: () => void;
}

export default function Hero({ onBookNowClick }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-slate-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Clean modern living room"
          className="w-full h-full object-cover object-center opacity-40 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
      </div>

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/20 rounded-full filter blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-500/20 rounded-full filter blur-3xl" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 w-full">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-teal-500/10 border border-teal-500/30 rounded-full px-4 py-1.5 mb-6 shadow-sm"
          >
            <ShieldCheck className="w-4 h-4 text-teal-400" />
            <span className="font-sans text-xs font-semibold text-teal-300 tracking-wider uppercase">
              Fully Insured & Bonded Professional Cleaners
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none mb-6"
          >
            A Cleaner Space, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-sky-400">
              A Happier You
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-xl"
          >
            Professional cleaning services for homes and offices — done right, every time. Experience pristine quality backed by our 100% satisfaction guarantee.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-16"
          >
            <button
              onClick={onBookNowClick}
              className="group bg-teal-500 hover:bg-teal-400 text-slate-950 font-sans font-bold px-8 py-4 rounded-2xl shadow-lg shadow-teal-500/20 hover:shadow-xl hover:shadow-teal-500/30 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Book Now</span>
              <Calendar className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <a
              href="#services"
              className="group border border-slate-700 hover:border-slate-500 hover:bg-white/5 text-white font-sans font-semibold px-8 py-4 rounded-2xl transition-all duration-200 flex items-center justify-center gap-2"
            >
              <span>Learn More</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform text-slate-400" />
            </a>
          </motion.div>

          {/* Core Metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="grid grid-cols-3 gap-6 pt-10 border-t border-slate-800/80 max-w-lg"
          >
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl sm:text-3xl text-white">10k+</span>
              <span className="font-sans text-xs sm:text-sm text-slate-400 mt-1 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-teal-500 inline" /> Happy Homes
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl sm:text-3xl text-white">4.9★</span>
              <span className="font-sans text-xs sm:text-sm text-slate-400 mt-1 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 inline" /> Google Reviews
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl sm:text-3xl text-white">100%</span>
              <span className="font-sans text-xs sm:text-sm text-slate-400 mt-1">Guaranteed</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
