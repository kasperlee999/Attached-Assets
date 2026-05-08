import React from "react";
import { motion } from "framer-motion";
import { Ornament } from "../ui/ornament";

const services = [
  {
    title: "Bar Setup Consulting",
    desc: "From blueprint to opening night. We design ergonomic bar stations that maximize speed, efficiency, and aesthetic appeal."
  },
  {
    title: "Cocktail Menu Engineering",
    desc: "Bespoke cocktail programs tailored to your concept. We balance creativity with profitability, ensuring every drink is a masterpiece."
  },
  {
    title: "Beverage Costing",
    desc: "Precision inventory management and cost control strategies that protect your margins without compromising on quality."
  },
  {
    title: "Staff Training Programs",
    desc: "Rigorous education in classic techniques, modern mixology, speed of service, and elite hospitality standards."
  },
  {
    title: "Signature Creation",
    desc: "We develop iconic, highly photogenic signature cocktails that become the talk of the town and drive organic social marketing."
  },
  {
    title: "Operations Optimization",
    desc: "Streamlining prep, service, and closing procedures. We find the bottlenecks and eliminate them for flawless service."
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">Our Expertise</p>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">The Art of Execution</h2>
          <p className="text-foreground/70 font-light leading-relaxed">
            We don't just create recipes; we build profitable, scalable, and unforgettable beverage programs. Our comprehensive approach covers every detail of the bar ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              key={i}
              className="p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-gold/30 transition-all duration-500 group"
            >
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold font-serif text-xl mb-6 group-hover:scale-110 transition-transform">
                0{i + 1}
              </div>
              <h3 className="text-xl font-serif mb-4 group-hover:text-gold transition-colors">{service.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      <Ornament />
    </section>
  );
}
