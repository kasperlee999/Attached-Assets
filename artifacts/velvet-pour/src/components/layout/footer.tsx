import React from "react";
import { Phone } from "lucide-react";
import { useSiteSettings } from "@/hooks/use-site-settings";

export function FloatingAction() {
  const { get } = useSiteSettings();
  const phone = get("whatsapp_number") || "1234567890";

  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:scale-110 transition-transform duration-300"
    >
      <Phone size={24} fill="currentColor" />
    </a>
  );
}

export function Footer() {
  const { get } = useSiteSettings();

  return (
    <footer className="bg-black py-16 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mb-6">
          <span className="font-serif text-gold font-bold text-2xl leading-none tracking-tighter">OB</span>
        </div>
        <h3 className="font-serif text-2xl mb-2">OAKS & BUREAU</h3>
        <p className="text-gold tracking-[0.2em] text-xs uppercase mb-12">{get("footer_tagline")}</p>

        <div className="flex gap-8 mb-12 text-sm uppercase tracking-widest text-foreground/60">
          <a href="#services" className="hover:text-gold transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-gold transition-colors">Portfolio</a>
          <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
        </div>

        <p className="text-foreground/40 text-sm">
          &copy; {new Date().getFullYear()} {get("footer_copyright")}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
