"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home", description: "Back to top" },
    { label: "Products", href: "#products", description: "Our offerings" },
    { label: "Services", href: "#consultancy", description: "Expert guidance" },
    { label: "About", href: "#about", description: "Our story" },
    { label: "Contact", href: "#contact", description: "Get in touch" },
  ];

  return (
    <>
      {/* Modern Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? "py-3 backdrop-blur-xl bg-dark/90 border-b border-light/10" 
            : "py-4 md:py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.a 
              href="#home" 
              className="group relative z-10"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center gap-3">
                <div className={`relative overflow-hidden rounded-xl transition-all duration-300 ${
                  isScrolled ? 'w-10 h-10' : 'w-12 h-12'
                }`}>
                  <Image 
                    src="/ukuaji.png" 
                    alt="Ukuaji Agrovet Logo" 
                    fill 
                    sizes="(max-width: 768px) 40px, 48px"
                    className="object-contain"
                    priority
                  />
                </div>
                <div className="hidden sm:block">
                  <div className={`font-heading font-bold text-light transition-all duration-300 ${
                    isScrolled ? 'text-lg' : 'text-xl'
                  }`}>
                    UKUAJI
                  </div>
                  <div className="text-[10px] text-gold tracking-[0.3em] uppercase font-medium">
                    Agrovet Distributors
                  </div>
                </div>
              </div>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center">
              <div className="flex items-center space-x-1">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    className="group relative px-4 py-2 rounded-lg transition-all duration-300 hover:bg-light/5"
                    onMouseEnter={() => setHoveredLink(link.label)}
                    onMouseLeave={() => setHoveredLink(null)}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-light/90 font-body text-sm font-medium tracking-wide group-hover:text-light transition-colors">
                      {link.label}
                    </span>
                    <motion.div
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-gold to-gold-light rounded-full"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: hoveredLink === link.label ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.a>
                ))}
              </div>
              
              {/* CTA Button */}
              <motion.a
                href="#contact"
                className="ml-8 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gold to-gold-light text-dark font-body font-semibold text-sm rounded-full hover:shadow-lg hover:shadow-gold/25 transition-all duration-300 group"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Get Quote</span>
                <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300" />
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden relative w-11 h-11 flex items-center justify-center rounded-xl bg-light/10 backdrop-blur-sm border border-light/20 hover:bg-light/20 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={20} className="text-light" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={20} className="text-light" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-dark/95 backdrop-blur-xl lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            
            {/* Menu Content */}
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-gradient-to-br from-dark via-charcoal to-dark border-l border-light/10 lg:hidden"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-light/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 relative rounded-lg overflow-hidden">
                      <Image 
                        src="/ukuaji.png" 
                        alt="Ukuaji Logo" 
                        fill 
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <div className="font-heading font-bold text-light text-lg">UKUAJI</div>
                      <div className="text-[10px] text-gold tracking-[0.2em] uppercase">Agrovet</div>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-light/10 hover:bg-light/20 transition-colors"
                  >
                    <X size={18} className="text-light" />
                  </button>
                </div>

                {/* Navigation Links */}
                <div className="flex-1 px-6 py-8">
                  <div className="space-y-2">
                    {navLinks.map((link, index) => (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.4 }}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="group block p-4 rounded-xl hover:bg-light/5 transition-all duration-300"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-heading text-xl text-light group-hover:text-gold transition-colors">
                              {link.label}
                            </div>
                            <div className="text-sm text-light/60 mt-1">
                              {link.description}
                            </div>
                          </div>
                          <ArrowUpRight size={18} className="text-light/40 group-hover:text-gold group-hover:rotate-45 transition-all duration-300" />
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </div>

                {/* Contact Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="p-6 border-t border-light/10 space-y-4"
                >
                  <div className="text-sm text-light/60 uppercase tracking-wider font-medium">
                    Get in Touch
                  </div>
                  <div className="space-y-3">
                    <a
                      href="tel:+254713219276"
                      className="flex items-center gap-3 text-light hover:text-gold transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                        <Phone size={14} className="text-gold" />
                      </div>
                      <span className="font-body">+254 713 219276</span>
                    </a>
                    <a
                      href="mailto:info@ukuajiagrovet.com"
                      className="flex items-center gap-3 text-light hover:text-gold transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                        <Mail size={14} className="text-gold" />
                      </div>
                      <span className="font-body">info@ukuajiagrovet.com</span>
                    </a>
                    <div className="flex items-center gap-3 text-light/80">
                      <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center">
                        <MapPin size={14} className="text-gold" />
                      </div>
                      <span className="font-body text-sm">Murang'a, Kenya</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}