import React from "react";
import { motion } from "framer-motion";
import { Ornament } from "../ui/ornament";
import { Check } from "lucide-react";

export function Pricing() {
  const plans = [
    {
      name: "Foundation",
      desc: "For new establishments looking for a strong start.",
      features: [
        "Bar layout & ergonomics review",
        "Initial beverage costing model",
        "Basic cocktail menu (10 drinks)",
        "2-day staff training program",
        "Vendor introduction & negotiation"
      ],
      popular: false
    },
    {
      name: "Signature",
      desc: "Comprehensive transformation for existing venues.",
      features: [
        "Complete bar operations overhaul",
        "Advanced inventory & cost control",
        "Custom signature cocktail menu",
        "5-day immersive staff training",
        "Custom prep & batching systems",
        "Post-launch 30-day support"
      ],
      popular: true
    },
    {
      name: "Grand Cru",
      desc: "The ultimate luxury beverage program experience.",
      features: [
        "Full concept & brand integration",
        "Zero-waste program implementation",
        "Avant-garde cocktail techniques",
        "Ongoing monthly QA & audits",
        "Management leadership training",
        "PR & Media launch strategy",
        "24/7 dedicated consultant access"
      ],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">Investment</p>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Partnerships</h2>
          <p className="text-foreground/70 font-light leading-relaxed">
            We offer tiered consulting engagements designed to meet the specific needs of your operation. Every partnership begins with a comprehensive audit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              key={i}
              className={`relative p-8 border flex flex-col ${
                plan.popular 
                  ? "border-gold bg-gold/5 shadow-[0_0_30px_rgba(201,168,76,0.1)] -translate-y-4" 
                  : "border-white/10 bg-[#111]"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-black text-[10px] font-bold uppercase tracking-widest px-4 py-1">
                  Most Requested
                </div>
              )}
              
              <h3 className="text-2xl font-serif mb-2">{plan.name}</h3>
              <p className="text-sm text-foreground/60 mb-8 h-10">{plan.desc}</p>
              
              <div className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/80">{feature}</span>
                  </div>
                ))}
              </div>
              
              <a
                href="#contact"
                className={`w-full py-3 text-center text-sm uppercase tracking-widest transition-colors border ${
                  plan.popular 
                    ? "bg-gold text-black border-gold hover:bg-white hover:border-white" 
                    : "border-white/20 text-white hover:border-gold hover:text-gold"
                }`}
              >
                Inquire
              </a>
            </motion.div>
          ))}
        </div>
      </div>
      <Ornament />
    </section>
  );
}
