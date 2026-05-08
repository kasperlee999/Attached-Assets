import React from "react";
import { motion } from "framer-motion";
import { Ornament } from "../ui/ornament";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function FAQ() {
  const faqs = [
    {
      q: "How long does a typical consulting engagement last?",
      a: "Depending on the scope, engagements range from a 2-week menu refresh to a 6-month full pre-opening setup and post-launch support."
    },
    {
      q: "Do you only work with luxury hotels and speakeasies?",
      a: "While luxury and craft cocktail programs are our specialty, we apply the same operational rigor and costing strategies to high-volume venues, neighborhood bars, and restaurant groups."
    },
    {
      q: "Can you help with liquor brand sponsorships and vendor deals?",
      a: "Yes. With over 15 years in the industry, we leverage our network to negotiate premium pouring deals, back-bar placement agreements, and brand support for your venue."
    },
    {
      q: "How do we get started?",
      a: "It begins with a Discovery Call to understand your goals. From there, we typically conduct a comprehensive on-site audit before proposing a tailored scope of work."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="text-center mb-16">
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">Inquiries</p>
          <h2 className="text-4xl md:text-5xl font-serif">Questions & Answers</h2>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem value={`item-${i}`} key={i} className="border-white/10">
              <AccordionTrigger className="text-lg font-serif hover:text-gold hover:no-underline text-left">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-foreground/60 font-light leading-relaxed text-base">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <Ornament />
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden bg-burgundy/10 border-y border-burgundy/20">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl text-center relative z-10">
        <div className="text-gold text-6xl font-serif mb-8 leading-none opacity-50">"</div>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-4xl font-serif leading-relaxed mb-12"
        >
          Oaks & Bureau transformed our beverage program from an afterthought into the most profitable department in the hotel. Their attention to detail and staff training is unmatched in the industry.
        </motion.p>
        <div className="uppercase tracking-[0.2em] text-sm text-gold">
          — James Harrington
        </div>
        <div className="text-xs text-foreground/50 mt-1 uppercase tracking-widest">
          F&B Director, The Peninsula
        </div>
      </div>
    </section>
  );
}
