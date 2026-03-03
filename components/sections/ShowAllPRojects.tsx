"use client";

import { CodeRain } from "@/components/background/CodeRain";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectDetailModal } from "@/components/ui/ProjectDetailModal";
import { PROJECTS } from "@/constants";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { BsArrowLeft, BsLayers } from "react-icons/bs";

const ShowAllProjects = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  return (
    <main className="relative min-h-screen bg-[#020617] text-white py-12 md:py-20 px-6 overflow-x-hidden">
      {/* Background Vibe */}
      <div className="opacity-10">
        <CodeRain />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="mb-16 md:mb-24">
          <Link
            href="/"
            className="group flex items-center gap-2 text-emerald-400 font-mono mb-8 hover:-translate-x-1 transition-transform w-fit"
          >
            <BsArrowLeft className="w-4 h-4" />
            <span className="border-b border-transparent group-hover:border-emerald-400 pb-0.5">
              BACK_TO_HOME
            </span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <motion.h1
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="text-6xl md:text-9xl font-black tracking-tighter italic leading-none"
              >
                ALL_WORKS<span className="text-emerald-500">.</span>
              </motion.h1>
              <p className="text-slate-500 font-mono mt-6 tracking-widest uppercase text-[10px] flex items-center gap-2">
                <BsLayers className="w-3 h-3 text-emerald-500" />
                // Comprehensive archive of {PROJECTS.length} digital
                experiments.
              </p>
            </div>

            {/* Stats / Year - For extra flair */}
            <div className="hidden md:block text-right font-mono text-[10px] text-slate-600">
              <p>STABLE_BUILD_V2.0</p>
              <p>© 2026_PORTFOLIO</p>
            </div>
          </div>
        </header>

        {/* 🎨 Optimized Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {PROJECTS.map((project, i) => (
            <div
              key={i}
              className={`${
                i % 4 === 0 ? "md:col-span-2 lg:col-span-2" : "col-span-1"
              } cursor-pointer`}
              onClick={() => setSelectedProject(project)}
            >
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Modal Overlay */}
      <AnimatePresence mode="wait">
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
};

export default ShowAllProjects;
