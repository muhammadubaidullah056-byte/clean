import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onQuoteClick: () => void;
}

export default function Header({ onQuoteClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#why-choose-us' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center space-x-2 group">
              <div className="bg-teal-600 text-white p-2 rounded-xl shadow-md shadow-teal-600/20 group-hover:bg-teal-500 transition-colors">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-slate-900">
                Clean<span className="text-teal-600">Company</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-sans text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-teal-600 after:transition-all hover:after:w-full"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex items-center space-x-4">
              <a 
                href="tel:1-800-555-0199" 
                className="flex items-center text-slate-600 hover:text-teal-600 transition-colors font-medium text-sm gap-2"
              >
                <PhoneCall className="w-4 h-4 text-teal-600" />
                <span>(800) 555-0199</span>
              </a>
              <button
                id="header-cta"
                onClick={onQuoteClick}
                className="bg-teal-600 hover:bg-teal-500 text-white font-sans text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md shadow-teal-600/15 hover:shadow-lg hover:shadow-teal-600/20 transition-all duration-200 cursor-pointer"
              >
                Get a Free Quote
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-slate-600 hover:text-teal-600 hover:bg-slate-50 transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[60px] z-40 bg-white border-t border-slate-100 md:hidden flex flex-col justify-between p-6 shadow-xl"
          >
            <div className="space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block font-sans text-lg font-medium text-slate-800 hover:text-teal-600 py-2 border-b border-slate-50"
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            <div className="space-y-4 mt-8 pb-12">
              <a
                href="tel:1-800-555-0199"
                className="flex items-center justify-center w-full py-3 px-4 border border-slate-200 rounded-xl text-slate-700 font-semibold text-center gap-2 hover:bg-slate-50"
              >
                <PhoneCall className="w-4 h-4 text-teal-600" />
                <span>Call Us: (800) 555-0199</span>
              </a>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onQuoteClick();
                }}
                className="block w-full bg-teal-600 hover:bg-teal-500 text-white font-sans text-center font-semibold py-3.5 rounded-xl shadow-md"
              >
                Get a Free Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
