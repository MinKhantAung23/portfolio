"use client";

import { PROJECTS } from "@/constants";
import { motion } from "framer-motion";
import Link from "next/link";
import { BentoCard } from "../ui/BentoCard";
import { useModals } from "./HomeClientWrapper";

const ProjectSection = () => {
  const { setSelectedProject } = useModals();
  return (
    <BentoCard className="md:col-span-9 min-h-112.5 p-0 flex flex-col relative overflow-hidden group">
      {/* Background Decorative Text */}
      <div className="absolute -bottom-10 -right-10 text-[14rem] font-black text-white/2 pointer-events-none select-none group-hover:text-emerald-500/4 transition-colors duration-700">
        CODE
      </div>
      <div className="relative z-10 p-8 h-full flex flex-col">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex flex-col gap-1">
            <h3 className="text-3xl font-black tracking-tighter italic flex items-center gap-3">
              <span className="w-8 h-0.5 bg-emerald-500"></span>
              FEATURED_PROJECTS
            </h3>
            <p className="text-[10px] font-mono text-slate-300 uppercase tracking-widest ml-11">
              // Click cards to explore details
            </p>
          </div>

          <Link
            href="/projects"
            className="group/btn relative px-4 py-2 overflow-hidden rounded-full border border-emerald-500/30 transition-all hover:border-emerald-500"
          >
            <span className="relative z-10 text-[10px] font-mono text-emerald-400 group-hover/btn:text-white transition-colors">
              VIEW_ALL_PROJECTS
            </span>
            <div className="absolute inset-0 bg-emerald-500 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
          </Link>
        </div>

        {/* Horizontal List with Advanced Hover Effects */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 grow">
          {PROJECTS.slice(0, 3).map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="relative group/card h-full min-h-62.5 rounded-3xl p-6 bg-[#0a0a0a] border border-white/10 overflow-hidden flex flex-col justify-between cursor-pointer active:scale-95 transition-all duration-500"
              onClick={() => setSelectedProject(p)}
            >
              {/* 🖼️ Enhanced Project Image Background */}
              {p.image && (
                <div
                  className="absolute inset-0 z-0 bg-cover bg-center opacity-40 group-hover/card:opacity-70 group-hover/card:scale-105 transition-all duration-700 brightness-[0.6] group-hover/card:brightness-[0.9]"
                  style={{ backgroundImage: `url(${p.image})` }}
                />
              )}

              <div className="absolute inset-0 z-1 bg-linear-to-t from-black via-black/40 to-transparent opacity-90 group-hover/card:opacity-60 transition-opacity duration-500" />

              {/* Content Section - High Contrast */}
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981]" />
                  <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
                    Featured_0{i + 1}
                  </span>
                </div>

                <h4 className="font-bold text-xl text-white drop-shadow-md group-hover/card:text-emerald-300 transition-colors">
                  {p.title}
                </h4>

                <p className="text-[11px] text-slate-200 mt-2 line-clamp-3 leading-relaxed font-normal drop-shadow-sm">
                  {p.description}
                </p>
              </div>

              {/* Tech Badges with Blur Background */}
              <div className="relative z-10 pt-4">
                <div className="flex flex-wrap gap-2">
                  {p.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="text-[9px] font-mono px-2 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/20 text-emerald-400 font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </BentoCard>
  );
};

export default ProjectSection;
