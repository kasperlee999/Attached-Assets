import React from "react";
import { motion } from "framer-motion";
import { Ornament } from "../ui/ornament";
import { ArrowRight } from "lucide-react";

export function Insights() {
  const articles = [
    {
      title: "The Zero-Waste Bar: Profitability Meets Sustainability",
      category: "Operations",
      date: "October 12, 2023",
      excerpt: "How modern luxury venues are turning citrus husks and spent botanicals into high-margin cordials and secondary ferments."
    },
    {
      title: "Psychology of the Menu: Reading the Guest's Mind",
      category: "Menu Engineering",
      date: "September 28, 2023",
      excerpt: "Strategic placement, descriptive language, and the hidden science of anchoring prices to increase check averages."
    },
    {
      title: "The Ice Program: Why Water is Your Most Important Ingredient",
      category: "Technique",
      date: "September 15, 2023",
      excerpt: "Clear ice isn't just about aesthetics. Understanding dilution rates, surface area, and the difference between shaking and stirring."
    }
  ];

  return (
    <section id="insights" className="py-24 relative bg-[#0a0a0a]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">Insights</p>
            <h2 className="text-4xl md:text-5xl font-serif">The Journal</h2>
          </div>
          <a href="#contact" className="text-gold uppercase tracking-widest text-xs hover:text-white transition-colors flex items-center gap-2">
            Read All Articles <span className="text-lg">→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              key={i}
              className="group cursor-pointer border-b border-white/10 pb-8"
            >
              <div className="flex items-center gap-4 text-xs uppercase tracking-widest mb-4">
                <span className="text-gold">{article.category}</span>
                <span className="text-foreground/40">•</span>
                <span className="text-foreground/40">{article.date}</span>
              </div>
              <h3 className="text-2xl font-serif mb-4 group-hover:text-gold transition-colors leading-snug">
                {article.title}
              </h3>
              <p className="text-foreground/60 text-sm mb-6 leading-relaxed">
                {article.excerpt}
              </p>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-foreground/80 group-hover:text-white transition-colors">
                Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Ornament />
    </section>
  );
}
