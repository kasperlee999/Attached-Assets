import React from "react";
import { motion } from "framer-motion";
import { Ornament } from "../ui/ornament";
import { useSiteSettings } from "@/hooks/use-site-settings";

export function About() {
  const { get } = useSiteSettings();
  const aboutImage = get("about_image") || "/images/consultant.png";
  const imageSrc = aboutImage.startsWith("/objects/")
    ? `/api/storage/objects${aboutImage}`
    : aboutImage;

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
                src={imageSrc}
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
            <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">{get("about_tagline")}</p>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">{get("about_heading")}</h2>

            <div className="space-y-6 text-foreground/70 font-light leading-relaxed">
              {get("about_body_1") && <p>{get("about_body_1")}</p>}
              {get("about_body_2") && <p>{get("about_body_2")}</p>}
              {get("about_quote") && (
                <p className="pl-6 border-l border-gold/50 italic font-serif text-lg text-white">
                  &ldquo;{get("about_quote")}&rdquo;
                </p>
              )}
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="w-16 h-[1px] bg-gold/50" />
              <div className="font-serif text-xl">{get("about_signature")}</div>
            </div>
          </motion.div>
        </div>
      </div>
      <Ornament />
    </section>
  );
}
