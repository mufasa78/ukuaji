"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setEmail("");
      setIsSubmitted(false);
    }, 3000);
  };

  const productCategories = [
    { name: "Animal Feeds", href: "#products" },
    { name: "Veterinary Medicines", href: "#products" },
    { name: "Agrochemicals", href: "#products" },
    { name: "Seeds", href: "#products" },
    { name: "Fertilizers", href: "#products" },
    { name: "Equipment", href: "#products" },
  ];

  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Our Services", href: "#products" },
    { name: "Consultancy", href: "#consultancy" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-dark text-light relative overflow-hidden">
      {/* Large decorative text */}
      <div className="absolute bottom-0 left-0 pointer-events-none overflow-hidden">
        <span className="font-display text-[25vw] text-light/[0.02] italic whitespace-nowrap leading-none">
          Ukuaji
        </span>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-24 md:py-32 relative z-10">
        {/* Top Section */}
        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          {/* Left - Brand & Newsletter */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="relative w-14 h-14">
                <Image 
                  src="/ukuaji.png" 
                  alt="Ukuaji Agrovet Logo" 
                  fill 
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div>
                <div className="font-heading font-bold text-2xl text-light">UKUAJI</div>
                <div className="text-gold/60 text-xs tracking-[0.3em] uppercase">Agrovet Distributors</div>
              </div>
            </div>
            
            <p className="text-light/50 text-lg font-body max-w-md mb-10 leading-relaxed">
              Empowering Kenyan farmers with premium agricultural solutions and expert consultancy since 2008.
            </p>

            {/* Newsletter */}
            <div>
              <h4 className="font-heading font-semibold text-sm text-light mb-4 tracking-wide">
                Stay Updated
              </h4>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-light/5 border-light/10 text-light placeholder:text-light/30 focus:border-gold rounded-full px-6"
                />
                <motion.button
                  type="submit"
                  className="w-12 h-12 bg-gold rounded-full flex items-center justify-center hover:bg-gold-light transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={isSubmitted}
                >
                  {isSubmitted ? (
                    <span className="text-dark text-lg">✓</span>
                  ) : (
                    <ArrowUpRight size={20} className="text-dark" />
                  )}
                </motion.button>
              </form>
            </div>
          </div>

          {/* Right - Links */}
          <div className="grid sm:grid-cols-2 gap-12">
            <div>
              <h4 className="font-heading font-semibold text-sm text-light mb-6 tracking-wide">
                Products
              </h4>
              <ul className="space-y-4">
                {productCategories.map((category) => (
                  <li key={category.name}>
                    <a
                      href={category.href}
                      className="text-light/50 hover:text-gold transition-colors font-body text-sm"
                    >
                      {category.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-heading font-semibold text-sm text-light mb-6 tracking-wide">
                Quick Links
              </h4>
              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-light/50 hover:text-gold transition-colors font-body text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-light/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-light/30 text-sm font-body">
              © {new Date().getFullYear()} Ukuaji Agrovet Distributors. All rights reserved.
            </div>
            
            <div className="flex items-center gap-8">
              <a href="#privacy" className="text-light/30 hover:text-gold text-sm font-body transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-light/30 hover:text-gold text-sm font-body transition-colors">
                Terms of Service
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {[
                { name: "Facebook", href: "#" },
                { name: "Instagram", href: "#" },
                { name: "Twitter", href: "#" }
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-light/10 flex items-center justify-center hover:border-gold hover:bg-gold/10 transition-all"
                  aria-label={social.name}
                >
                  <span className="text-light/50 text-xs font-body">{social.name[0]}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}