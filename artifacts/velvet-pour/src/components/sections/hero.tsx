import { motion } from "framer-motion";
import { ArrowRight, Award, Users, GlassWater, Clock } from "lucide-react";
import { useSiteSettings } from "@/hooks/use-site-settings";

export function Hero() {
  const { get } = useSiteSettings();
  const heroImage = get("hero_image") || "/images/bar-interior.png";
  const imageSrc = heroImage.startsWith("/objects/")
    ? `/api/storage/objects${heroImage}`
    : heroImage;

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-[#0A0A0A] z-10" />
        <img
          src={imageSrc}
          alt="Luxury Bar Interior"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gold tracking-[0.3em] text-sm md:text-base uppercase mb-6"
          >
            {get("hero_tagline")}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[1.1] mb-8"
          >
            {get("hero_heading")}<br />
            <span className="text-gold italic">{get("hero_heading_italic")}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-foreground/80 mb-12 max-w-xl font-light leading-relaxed"
          >
            {get("hero_subheading")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <a
              href="#contact"
              className="px-8 py-4 bg-gold text-black uppercase tracking-widest text-sm font-semibold hover:bg-white transition-colors flex items-center justify-center gap-2 group"
            >
              {get("hero_cta_primary")}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#portfolio"
              className="px-8 py-4 border border-white/20 text-white uppercase tracking-widest text-sm font-semibold hover:bg-white/5 hover:border-gold transition-colors flex items-center justify-center text-center"
            >
              {get("hero_cta_secondary")}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function SocialProof() {
  const { get } = useSiteSettings();

  const stats = [
    { icon: Award, value: get("stat_1_value"), label: get("stat_1_label") },
    { icon: Users, value: get("stat_2_value"), label: get("stat_2_label") },
    { icon: GlassWater, value: get("stat_3_value"), label: get("stat_3_label") },
    { icon: Clock, value: get("stat_4_value"), label: get("stat_4_label") },
  ];

  return (
    <section className="py-16 border-y border-white/5 bg-[#0D0D0D]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              key={i}
              className="flex flex-col items-center text-center"
            >
              <stat.icon className="w-6 h-6 text-gold mb-4 opacity-80" />
              <div className="text-3xl md:text-4xl font-serif text-white mb-2">{stat.value}</div>
              <div className="text-xs uppercase tracking-widest text-foreground/60">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
