import React from "react";
import { motion } from "framer-motion";
import { Ornament } from "../ui/ornament";

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#0a0a0a]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[3/4] relative">
              <div className="absolute inset-0 bg-gold/20 translate-x-4 translate-y-4 rounded-sm border border-gold/30" />
              <img 
                src="/images/consultant.png" 
                alt="Consultant Portrait" 
                className="w-full h-full object-cover rounded-sm relative z-10 grayscale-[0.2] contrast-125"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">Philosophy</p>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Mastery in Every Detail.</h2>
            
            <div className="space-y-6 text-foreground/70 font-light leading-relaxed">
              <p>
                Founded by industry veterans who have opened and operated some of the world's most acclaimed bars, Velvet Pour Consulting was born from a singular obsession: the pursuit of the perfect guest experience.
              </p>
              <p>
                We believe that true luxury in hospitality is invisible. It's the ergonomic bar layout that allows a bartender to serve 200 guests without breaking a sweat. It's the precision in costing that turns a beautiful menu into a highly profitable business engine. It's the training that empowers staff to anticipate needs before they are voiced.
              </p>
              <p className="pl-6 border-l border-gold/50 italic font-serif text-lg text-white">
                "We don't consult from a desk. We build from behind the bar. Our hands have shaken the drinks, our eyes have seen the rush, and our systems are forged in the fire of real service."
              </p>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="w-16 h-[1px] bg-gold/50" />
              <div className="font-serif text-xl">The Velvet Pour Team</div>
            </div>
          </motion.div>
        </div>
      </div>
      <Ornament />
    </section>
  );
}
