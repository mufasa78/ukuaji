"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const indicators = [
  { value: "15+", label: "Years Combined Experience" },
  { value: "1000+", label: "Farmers Served" },
  { value: "7/7", label: "Days Support" },
];

export default function TrustIndicators() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-8 bg-gold overflow-hidden">
      {/* Marquee Container */}
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-16 px-8">
            {indicators.map((item, index) => (
              <motion.div
                key={`${i}-${index}`}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                <span className="font-display text-3xl md:text-4xl text-dark italic">
                  {item.value}
                </span>
                <span className="text-dark/70 text-sm font-body uppercase tracking-wider">
                  {item.label}
                </span>
                <span className="text-dark/30 text-2xl mx-4">✦</span>
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
