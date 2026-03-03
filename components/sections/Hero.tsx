"use client";

import { motion } from "framer-motion";
import { HERO_CONTENT } from "@/constants";
import { BsArrowRight, BsDownload } from "react-icons/bs";
import Link from "next/link";
import { BentoCard } from "../ui/BentoCard";

export const Hero = () => {
  return (
    <BentoCard className="md:col-span-8 md:row-span-3 min-h-112.5 md:h-150 flex flex-col p-0 overflow-hidden">
      <div className="relative h-full w-full flex flex-col justify-center p-4 md:p-10 lg:p-14 overflow-hidden">
        {/* 🟢 Status Badge */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 mb-4 md:mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-[0.2em] font-bold">
            {HERO_CONTENT.status}
          </span>
        </motion.div>

        {/* Main Content Area */}
        <div className="space-y-4 md:space-y-6 relative z-10">
          <div className="space-y-1">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-emerald-400 font-mono text-xs md:text-sm tracking-tighter"
            >
              {">"} {HERO_CONTENT.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight"
            >
              I'm{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 via-emerald-200 to-emerald-500">
                {HERO_CONTENT.name}
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-3xl font-semibold text-slate-300/90"
            >
              <span>{"<"}</span>
              {HERO_CONTENT.highlightText}
              <span>{"/>"}</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-slate-400 text-sm md:text-base lg:text-lg max-w-2xl font-light leading-relaxed border-l-2 border-emerald-500/20 pl-4 py-1"
          >
            {HERO_CONTENT.subheading}
          </motion.p>

          {/* ⚡ Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-3 md:gap-4 pt-4"
          >
            <Link href="/about-me">
              <button className="flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-emerald-500 text-black rounded-full font-bold text-xs md:text-sm hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 active:scale-95 group">
                ABOUT_ME
                <BsArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>

            <Link
              href="/min_khant_aung_cv.pdf"
              download={"min_khant_aung_cv.pdf"}
            >
              <button className="flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-white/5 border border-white/10 text-white rounded-full text-xs md:text-sm font-medium hover:bg-white/10 transition-all backdrop-blur-sm active:scale-95">
                <BsDownload className="w-4 h-4" />
                {HERO_CONTENT.ctaSecondary}
              </button>
            </Link>
            {/* Resume Download Button */}
          </motion.div>
        </div>

        {/* Background Subtle Accent */}
        <div className="absolute top-1/2 -left-20 w-64 h-64 bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
      </div>
    </BentoCard>
  );
};
