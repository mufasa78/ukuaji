"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

export default function ConsultancyCallout() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="consultancy" ref={ref} className="py-32 md:py-48 bg-dark relative overflow-hidden grain-overlay">
      {/* Large decorative text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 pointer-events-none">
        <span className="font-display text-[20vw] text-light/[0.02] italic whitespace-nowrap">
          Expertise
        </span>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Testimonial */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative">
              {/* Quote mark */}
              <span className="absolute -top-8 -left-4 font-display text-[150px] text-gold/10 leading-none">
                "
              </span>
              
              <blockquote className="relative z-10">
                <p className="font-display text-3xl md:text-4xl lg:text-5xl text-light leading-[1.2] mb-10 italic">
                  Ukuaji transformed my farm. Their expert advice on feed management increased my dairy yield by{" "}
                  <span className="text-gold">40%</span> in just three months.
                </p>
                
                <footer className="flex items-center gap-6">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
                        alt="John Kamau"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-gold rounded-full flex items-center justify-center">
                      <span className="text-dark text-xs font-heading font-bold">✓</span>
                    </div>
                  </div>
                  <div>
                    <div className="font-heading font-bold text-xl text-light">
                      John Kamau
                    </div>
                    <div className="text-light/50 text-sm font-body">
                      Dairy Farmer, Murang'a County
                    </div>
                  </div>
                </footer>
              </blockquote>
            </div>
          </motion.div>

          {/* Right - CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative">
              {/* Background shape */}
              <div className="absolute -inset-4 bg-gradient-to-br from-gold/20 to-transparent rounded-3xl blur-2xl" />
              
              <div className="relative bg-charcoal/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-light/10">
                <span className="text-gold text-sm font-body tracking-[0.2em] uppercase mb-4 block">
                  Expert Guidance
                </span>
                
                <h3 className="font-display text-4xl md:text-5xl text-light mb-6 italic">
                  Agricultural Consultancy
                </h3>
                
                <p className="text-light/60 text-lg font-body mb-8 leading-relaxed">
                  Get personalized advice from our team of agricultural experts. We help you optimize yields and grow your farming business.
                </p>
                
                <div className="space-y-4 mb-10">
                  {[
                    "Farm Management Planning",
                    "Nutrition & Feed Optimization",
                    "Disease Prevention Strategies",
                    "Crop Rotation & Soil Health",
                  ].map((item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-center gap-4"
                    >
                      <div className="w-2 h-2 rounded-full bg-gold" />
                      <span className="text-light/80 font-body">{item}</span>
                    </motion.div>
                  ))}
                </div>
                
                <motion.a
                  href="#contact"
                  className="group inline-flex items-center gap-4 w-full justify-center px-8 py-5 bg-gold text-dark font-heading font-semibold text-sm tracking-wide rounded-full hover:bg-gold-light transition-colors duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Book Free Consultation</span>
                  <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform duration-300" />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
