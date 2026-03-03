"use client";

import { motion } from "framer-motion";
import { BsLayers } from "react-icons/bs";
import { FaExternalLinkAlt, FaGithub, FaImage } from "react-icons/fa";
import { FiCpu } from "react-icons/fi";
import { GrTarget } from "react-icons/gr";

interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string;
  github?: string;
  image?: string;
  challenges?: string;
}

export const ProjectDetailModal = ({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 50, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 50, opacity: 0, scale: 0.9 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#030712] border border-white/10 rounded-4xl md:rounded-[3rem] shadow-2xl custom-scrollbar"
      >
        {/* 🖼️ Full Image Section */}
        <div className="relative w-full aspect-video md:h-100 overflow-hidden group">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full bg-linear-to-br from-emerald-900/20 to-slate-900 flex items-center justify-center">
              <FaImage className="w-12 h-12 text-white/10" />
            </div>
          )}

          {/* Close Button - Floated over image */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-3 bg-black/60 hover:bg-emerald-500 backdrop-blur-md rounded-full text-white transition-all z-50 border border-white/10"
          >
            X
          </button>

          {/* Bottom Fade Overlay for Image */}
          <div className="absolute inset-0 bg-linear-to-t from-[#030712] via-transparent to-transparent" />
        </div>

        <div className="p-8 md:p-14 -mt-20 relative z-10">
          {/* Title & Links */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-2 text-emerald-400 font-mono text-xs tracking-[0.3em]">
                <span className="w-8 h-px bg-emerald-500"></span>
                PROJECT_CASE_STUDY
              </div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white">
                {project.title.toUpperCase()}
                <span className="text-emerald-500">.</span>
              </h2>
              <div className="flex gap-6 mt-6">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    className="flex items-center gap-2 text-[10px] font-mono font-bold text-slate-400 hover:text-emerald-400 transition-colors uppercase tracking-widest"
                  >
                    <FaGithub className="w-4 h-4" /> REPO_SOURCE
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    className="flex items-center gap-2 text-[18px] underline font-mono font-bold text-slate-400 hover:text-emerald-400 transition-colors uppercase tracking-widest"
                  >
                    <FaExternalLinkAlt className="w-4 h-4" /> LIVE_DEPLOYMENT
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Grid Info */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            {/* Left Column: Description & Challenges */}
            <div className="md:col-span-8 space-y-12">
              <section>
                <div className="flex items-center gap-3 text-emerald-500 mb-4">
                  <GrTarget className="w-5 h-5" />
                  <h4 className="text-sm font-bold font-mono tracking-widest uppercase text-white/80">
                    Mission_Statement
                  </h4>
                </div>
                <p className="text-slate-300 leading-relaxed text-lg md:text-xl font-light italic">
                  "{project.description}"
                </p>
              </section>

              <section className="p-6 md:p-8 bg-white/5 border border-white/10 rounded-4xl">
                <div className="flex items-center gap-3 text-emerald-500 mb-4">
                  <BsLayers className="w-5 h-5" />
                  <h4 className="text-sm font-bold font-mono tracking-widest uppercase text-white/80">
                    Technical_Execution
                  </h4>
                </div>
                <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                  {project.challenges ||
                    "The primary focus was building a highly responsive and scalable architecture, ensuring optimal performance across multiple endpoints while maintaining clean code standards."}
                </p>
              </section>
            </div>

            {/* Right Column: Tech Stack */}
            <div className="md:col-span-4 space-y-6">
              <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-4xl p-8">
                <div className="flex items-center gap-3 text-emerald-500 mb-8">
                  <FiCpu className="w-5 h-5" />
                  <h4 className="text-sm font-bold font-mono tracking-widest uppercase">
                    Engine_Stack
                  </h4>
                </div>
                <div className="flex flex-wrap gap-3">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 bg-black/40 text-emerald-400 border border-emerald-500/30 rounded-xl text-[10px] font-mono font-bold uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
