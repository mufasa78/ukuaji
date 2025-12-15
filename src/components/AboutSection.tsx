"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  
  const imageY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="about" ref={containerRef} className="py-32 md:py-48 bg-dark relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div ref={ref} className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <motion.div
                style={{ y: imageY }}
                className="w-full h-[120%] relative"
              >
                <Image
                  src="/images/ukuaji-team.jpg"
                  alt="Ukuaji Agrovet Team"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
            </div>
            
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-8 -right-8 md:right-8 bg-gold rounded-2xl p-6 md:p-8 max-w-[280px]"
            >
              <span className="font-display text-6xl text-dark italic block mb-2">15+</span>
              <span className="text-dark/70 font-body text-sm">Years of combined agricultural expertise serving Kenyan farmers</span>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-gold text-sm font-body tracking-[0.2em] uppercase mb-4 block">
              Our Story
            </span>
            
            <h2 className="font-display text-display-md text-light mb-8">
              Rooted in <span className="italic text-gold">Tradition</span>,
              <br />Growing with <span className="italic text-gold">Innovation</span>
            </h2>
            
            <div className="space-y-6 text-light/60 font-body text-lg leading-relaxed">
              <p>
                <span className="text-gold font-display italic text-2xl">"Ukuaji"</span> — the Swahili word for growth — embodies our mission. Since 2008, we've been more than just a supplier; we're partners in every farmer's journey toward prosperity.
              </p>
              <p>
                From the fertile highlands of Murang'a, we've built relationships with thousands of farmers, understanding their unique challenges and providing tailored solutions that make a real difference.
              </p>
              <p>
                Our team combines deep agricultural knowledge with modern practices, ensuring every product we offer meets the highest standards of quality and effectiveness.
              </p>
            </div>

            {/* Values */}
            <div className="mt-12 grid grid-cols-2 gap-6">
              {[
                { label: "Quality First", desc: "Premium products only" },
                { label: "Expert Guidance", desc: "Free consultations" },
                { label: "Fair Pricing", desc: "Competitive rates" },
                { label: "Local Focus", desc: "Community driven" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="border-l-2 border-gold/30 pl-4"
                >
                  <span className="font-heading font-semibold text-light block">{item.label}</span>
                  <span className="text-light/40 text-sm font-body">{item.desc}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}