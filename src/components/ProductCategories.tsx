"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    num: "01",
    title: "Animal Feeds",
    description: "Premium nutrition for livestock, poultry & dairy cattle",
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80",
  },
  {
    num: "02",
    title: "Veterinary Medicines",
    description: "Quality healthcare solutions for your animals",
    image: "https://images.unsplash.com/photo-1587486913049-53fc88980cfc?w=800&q=80",
  },
  {
    num: "03",
    title: "Agrochemicals",
    description: "Effective crop protection and pest control",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
  },
  {
    num: "04",
    title: "Seeds",
    description: "High-yield certified seeds for optimal growth",
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&q=80",
  },
  {
    num: "05",
    title: "Fertilizers",
    description: "Nutrient-rich solutions for healthy crops",
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80",
  },
  {
    num: "06",
    title: "Equipment",
    description: "Modern farming tools and machinery",
    image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?w=800&q=80",
  },
];

export default function ProductCategories() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="products" ref={ref} className="py-32 md:py-48 bg-cream relative">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 md:mb-32"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-end">
            <div>
              <span className="text-gold text-sm font-body tracking-[0.2em] uppercase mb-4 block">
                What We Offer
              </span>
              <h2 className="font-display text-display-md text-dark">
                Premium <span className="italic text-earth">Agricultural</span> Solutions
              </h2>
            </div>
            <div className="lg:text-right">
              <p className="text-dark/60 text-lg font-body max-w-md lg:ml-auto">
                Comprehensive range of products to support every aspect of your farming journey.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-dark rounded-2xl">
                {/* Background Image */}
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    scale: hoveredIndex === index ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-700"
                  />
                </motion.div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-gold/60 text-sm font-body">{category.num}</span>
                    <motion.div
                      animate={{
                        rotate: hoveredIndex === index ? 45 : 0,
                        scale: hoveredIndex === index ? 1.2 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="w-10 h-10 rounded-full border border-light/20 flex items-center justify-center group-hover:border-gold group-hover:bg-gold transition-all duration-300"
                    >
                      <ArrowUpRight size={18} className="text-light group-hover:text-dark transition-colors" />
                    </motion.div>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl md:text-4xl text-light mb-3 italic">
                      {category.title}
                    </h3>
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{
                        opacity: hoveredIndex === index ? 1 : 0.6,
                        y: hoveredIndex === index ? 0 : 10,
                      }}
                      transition={{ duration: 0.3 }}
                      className="text-light/70 text-sm font-body"
                    >
                      {category.description}
                    </motion.p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
