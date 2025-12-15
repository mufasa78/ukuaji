"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";

export default function LocationContact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" ref={ref} className="py-32 md:py-48 bg-cream relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute -top-[50%] -right-[25%] w-[80vw] h-[80vw] rounded-full border border-dark/5 pointer-events-none" />
      
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 md:mb-32"
        >
          <div className="max-w-3xl">
            <span className="text-gold text-sm font-body tracking-[0.2em] uppercase mb-4 block">
              Get In Touch
            </span>
            <h2 className="font-display text-display-md text-dark mb-6">
              Visit Our <span className="italic text-earth">Store</span>
            </h2>
            <p className="text-dark/60 text-xl font-body">
              Located in the heart of Murang'a, we're here to serve you 7 days a week.
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127641.84238345!2d36.8!3d-0.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f4b5c5c5c5c5c%3A0x5c5c5c5c5c5c5c5c!2sMurang'a%2C%20Kenya!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale"
              />
              
              {/* Overlay Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-dark/95 backdrop-blur-sm rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-dark" size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-light">
                      Ukuaji Agrovet Distributors
                    </h3>
                    <p className="text-light/60 text-sm font-body">
                      Murang'a Town, Kenya
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center"
          >
            <div className="space-y-8">
              {/* Phone */}
              <a
                href="tel:+254713219276"
                className="group block p-6 rounded-2xl border border-dark/10 hover:border-gold hover:bg-gold/5 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-full bg-dark flex items-center justify-center group-hover:bg-gold transition-colors duration-300">
                      <Phone className="text-light group-hover:text-dark transition-colors" size={24} />
                    </div>
                    <div>
                      <span className="text-dark/50 text-sm font-body block mb-1">Call Us</span>
                      <span className="font-display text-3xl text-dark italic">+254 713 219276</span>
                    </div>
                  </div>
                  <ArrowUpRight className="text-dark/30 group-hover:text-gold group-hover:rotate-45 transition-all duration-300" size={24} />
                </div>
              </a>

              {/* Hours */}
              <div className="p-6 rounded-2xl border border-dark/10">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-dark flex items-center justify-center">
                    <Clock className="text-light" size={24} />
                  </div>
                  <div>
                    <span className="text-dark/50 text-sm font-body block mb-1">Business Hours</span>
                    <span className="font-display text-2xl text-dark italic">7:00 AM - 7:00 PM</span>
                    <span className="text-gold text-sm font-body block mt-1">Open 7 Days a Week</span>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <motion.a
                href="https://wa.me/254713219276"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-6 rounded-2xl bg-dark hover:bg-charcoal transition-colors duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-[#25D366] flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-7 h-7 text-white fill-current">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-light/50 text-sm font-body block mb-1">Quick Response</span>
                    <span className="font-heading font-bold text-xl text-light">Chat on WhatsApp</span>
                  </div>
                </div>
                <ArrowUpRight className="text-light/30 group-hover:text-gold group-hover:rotate-45 transition-all duration-300" size={24} />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
