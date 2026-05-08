import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export function Ornament() {
  return (
    <div className="w-full flex items-center justify-center py-16 opacity-60">
      <div className="w-24 h-[1px] bg-gold/30"></div>
      <div className="mx-4 text-gold/50 text-xl font-serif">✧</div>
      <div className="w-24 h-[1px] bg-gold/30"></div>
    </div>
  );
}
