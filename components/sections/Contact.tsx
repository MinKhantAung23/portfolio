"use client";

import React from "react";
import { BentoCard } from "../ui/BentoGrid";
import { motion } from "framer-motion";
import { useModals } from "./HomeClientWrapper";

const ContactSection = () => {
  const { setIsContactOpen } = useModals();
  return (
    <BentoCard className="md:col-span-3  h-75 md:h-87.5 flex flex-col items-center justify-center border-emerald-400/10 group cursor-pointer relative overflow-hidden bg-[#020617]">
      {/* 📟 Background Matrix/Binary Rain Effect (Subtle) */}
      <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity pointer-events-none font-mono text-[8px] leading-none break-all p-2 select-none">
        01001000 01100101 01101100 01101100 01101111 00100000 01010111 01101111
        01110010 01101100 01100100 10101010 11110000 00001111 11001100 10101010
        01010101 11111111 00000000 10101010 01110111 01101111
      </div>

      {/* ⌨️ Terminal Text Content */}
      <div className="relative z-10 text-center space-y-2">
        <h3 className="font-mono font-bold tracking-widest text-emerald-500/80 group-hover:text-emerald-400 transition-colors">
          {">"} INIT_CONNECTION_FORM
        </h3>

        <div className="space-y-1">
          <p className="text-[10px] text-slate-400 font-mono opacity-60 group-hover:opacity-100 transition-opacity">
            PROTO: <span className="text-emerald-500/70">SMTP/SSL</span>
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsContactOpen(true)}
            className="relative px-6 py-4 bg-transparent border border-emerald-500/50 text-emerald-400 font-mono text-xs font-bold tracking-[0.2em] group/btn overflow-hidden"
          >
            <div className="absolute inset-0 bg-emerald-500/10 -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300" />
            <span className="relative z-10 flex items-center gap-2">
              {">"} CONNECT_NOW
            </span>
          </motion.button>
        </div>
      </div>

      {/* 📊 Bottom Metadata Layer */}
      <div className="absolute bottom-4 left-0 w-full px-6 flex justify-between items-center opacity-40">
        <div className="text-[8px] font-mono text-slate-500">
          TX_READY: 100%
        </div>
        <div className="text-[8px] font-mono text-emerald-500 animate-pulse uppercase">
          // Listening...
        </div>
      </div>

      {/* ⚡ Corner Accents (Cyberpunk detail) */}
      <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-emerald-500/20 group-hover:border-emerald-500/50 transition-colors rounded-tr-4xl" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-emerald-500/20 group-hover:border-emerald-500/50 transition-colors rounded-bl-4xl" />
    </BentoCard>
  );
};

export default ContactSection;
