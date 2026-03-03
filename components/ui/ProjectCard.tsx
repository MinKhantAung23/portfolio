"use client";
import { motion } from "framer-motion";
import { BsCode, BsGithub } from "react-icons/bs";
import { FaExternalLinkAlt } from "react-icons/fa";

export const ProjectCard = ({ project, index }: { project: any; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group relative h-95 w-full overflow-hidden rounded-4xl bg-[#030712] border border-white/5 p-8 flex flex-col justify-between transition-all duration-500 hover:border-emerald-500/50 hover:shadow-[0_0_40px_rgba(16,185,129,0.15)]"
    >
      {/* 🖼️ Project Image Background */}
      {project.image && (
        <>
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-700 brightness-[0.5] group-hover:brightness-[0.8] group-hover:scale-110"
            style={{ backgroundImage: `url(${project.image})` }}
          />
          {/* Overlay Gradient: အောက်ခြေက စာသားတွေ ပိုဖတ်ရလွယ်အောင် */}
          <div className="absolute inset-0 z-1 bg-linear-to-t from-[#030712] via-[#030712]/60 to-transparent opacity-100 group-hover:opacity-80 transition-opacity duration-500" />
        </>
      )}

      {/* 🌌 Floating Background Glow (Optional - Keep for extra vibe) */}
      <div className="absolute -right-20 -top-20 z-2 h-64 w-64 rounded-full bg-emerald-500/5 blur-[100px] group-hover:bg-emerald-500/15 transition-all duration-700" />
      
      {/* 👾 Glitch Text Background */}
      <div className="absolute inset-0 z-2 flex items-center justify-center opacity-[0.03] group-hover:opacity-[0.07] transition-opacity pointer-events-none select-none">
        <span className="text-9xl font-black font-mono tracking-tighter uppercase">
          {project.title.substring(0, 4)}
        </span>
      </div>

      {/* Top Section: Icon & Links */}
      <div className="relative z-10">
        <div className="flex justify-between items-start">
          <div className="p-3 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 group-hover:border-emerald-500/50 group-hover:scale-110 transition-all duration-500">
            <BsCode className="w-6 h-6 text-emerald-400" />
          </div>
          <div className="flex gap-4">
            <motion.a 
              whileTap={{ scale: 0.9 }} 
              href={project.github} 
              target="_blank"
              className="p-2 bg-black/40 backdrop-blur-md rounded-full text-slate-400 hover:text-white border border-white/5 transition-colors"
            >
              <BsGithub className="w-5 h-5" />
            </motion.a>
            <motion.a 
              whileTap={{ scale: 0.9 }} 
              href={project.link} 
              target="_blank"
              className="p-2 bg-black/40 backdrop-blur-md rounded-full text-slate-400 hover:text-white border border-white/5 transition-colors"
            >
              <FaExternalLinkAlt className="w-5 h-5" />
            </motion.a>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-emerald-400 transition-colors duration-300 drop-shadow-lg">
            {project.title}
          </h3>
          <p className="text-sm text-slate-200 mt-3 font-light leading-relaxed line-clamp-3 drop-shadow-md">
            {project.description}
          </p>
        </div>
      </div>

      {/* Bottom Section: Tech Badges */}
      <div className="relative z-10">
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t: string) => (
            <span 
              key={t} 
              className="text-[10px] font-mono px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-slate-300 group-hover:border-emerald-500/30 group-hover:text-emerald-400 transition-all shadow-sm"
            >
              #{t.toLowerCase()}
            </span>
          ))}
        </div>
        
        <div className="h-px w-full bg-linear-to-r from-emerald-500/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
      </div>
    </motion.div>
  );
};