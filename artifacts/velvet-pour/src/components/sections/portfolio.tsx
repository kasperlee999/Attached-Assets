import React from "react";
import { motion } from "framer-motion";
import { Ornament } from "../ui/ornament";

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">Case Studies</p>
            <h2 className="text-4xl md:text-5xl font-serif">Transformations</h2>
          </div>
          <a href="#contact" className="text-gold uppercase tracking-widest text-xs hover:text-white transition-colors flex items-center gap-2">
            View All Work <span className="text-lg">→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group cursor-pointer"
          >
            <div className="overflow-hidden aspect-square md:aspect-[4/3] mb-6 relative">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
              <img 
                src="/images/signature-cocktail.png" 
                alt="Signature Cocktail" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-serif mb-2 group-hover:text-gold transition-colors">The Obsidian Room</h3>
                <p className="text-foreground/60 text-sm">Full Menu Redesign & Costing</p>
              </div>
              <span className="text-gold text-sm">+42% Profit</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group cursor-pointer md:mt-24"
          >
            <div className="overflow-hidden aspect-square md:aspect-[4/3] mb-6 relative">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
              <img 
                src="/images/action-shot.png" 
                alt="Action Shot" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-serif mb-2 group-hover:text-gold transition-colors">Grand Hotel Lounge</h3>
                <p className="text-foreground/60 text-sm">Staff Training & Operations</p>
              </div>
              <span className="text-gold text-sm">5-Star Rating</span>
            </div>
          </motion.div>
        </div>
      </div>
      <Ornament />
    </section>
  );
}
