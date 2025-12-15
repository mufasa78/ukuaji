"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-dark"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/ukuaji-hero-image.jpg"
          alt="Ukuaji Agrovet Farm"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Overlay to darken the image for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark/80 via-dark/70 to-dark/60 grain-overlay" />
        {/* Additional overlay for text areas */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large circle */}
        <motion.div
          style={{ y }}
          className="absolute -top-[30%] -right-[20%] w-[80vw] h-[80vw] rounded-full border border-gold/10"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, 100]) }}
          className="absolute -bottom-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full border border-gold/5"
        />
        
        {/* Floating badge */}
        <motion.div
          initial={{ opacity: 0, rotate: -12 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute top-[20%] right-[10%] hidden lg:block"
        >
          <div className="w-32 h-32 rounded-full border border-gold/30 flex items-center justify-center animate-spin-slow">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <defs>
                <path id="circle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
              </defs>
              <text className="fill-gold text-[8px] uppercase tracking-[0.3em] font-body drop-shadow-lg">
                <textPath href="#circle">
                  • Since 2008 • Trusted by Farmers • Premium Quality •
                </textPath>
              </text>
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Main Content */}
      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 md:px-12 py-24 sm:py-32 md:py-40 safe-area-top"
      >
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-end">
          {/* Left Column - Main Title */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-[1px] bg-gold/50" />
                <span className="text-gold text-sm font-body tracking-[0.2em] uppercase drop-shadow-md" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>
                  Murang'a, Kenya
                </span>
              </div>
              
              <h1 className="font-display text-display-xl text-light leading-[0.85] mb-6 drop-shadow-2xl">
                <span className="block drop-shadow-lg" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.6)' }}>Nurturing</span>
                <span className="block text-stroke text-gold drop-shadow-lg" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.6)' }}>Growth</span>
                <span className="block italic text-gold drop-shadow-lg" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.6)' }}>Together</span>
              </h1>
            </motion.div>
          </div>

          {/* Right Column - Description */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              <div className="bg-dark/40 backdrop-blur-sm rounded-2xl p-6 border border-light/10">
                <p className="text-light/90 text-lg font-body leading-relaxed drop-shadow-md">
                  Premium agricultural solutions for the modern Kenyan farmer. 
                  From feeds to fertilizers, we cultivate success.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <motion.a
                  href="#products"
                  className="group inline-flex items-center gap-4 px-8 py-4 bg-gold text-dark font-heading font-semibold text-sm tracking-wide rounded-full hover:bg-gold-light transition-colors duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Explore Products</span>
                  <ArrowDownRight size={18} className="group-hover:rotate-45 transition-transform duration-300" />
                </motion.a>
                
                <motion.a
                  href="#consultancy"
                  className="group inline-flex items-center gap-4 px-8 py-4 border border-light/20 text-light font-heading font-semibold text-sm tracking-wide rounded-full hover:border-gold hover:text-gold transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Free Consultation</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 sm:mt-20 lg:mt-24 pt-8 sm:pt-12 border-t border-light/20 bg-dark/30 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-light/10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 lg:gap-12">
            {[
              { value: "15+", label: "Years Experience" },
              { value: "1000+", label: "Farmers Served" },
              { value: "6", label: "Product Categories" },
              { value: "24/7", label: "Expert Support" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="group"
              >
                <div className="font-display text-4xl md:text-5xl text-gold italic mb-2 group-hover:text-gold-light transition-colors drop-shadow-lg" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>
                  {stat.value}
                </div>
                <div className="text-light/80 text-sm font-body tracking-wide drop-shadow-md">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-light/60 text-xs font-body tracking-[0.2em] uppercase rotate-90 origin-center translate-y-8 drop-shadow-md" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>
            Scroll
          </span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-gold/50 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}