"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  BsArrowLeft,
  BsCpu,
  BsEye,
  BsGithub,
  BsLinkedin,
  BsTerminal,
  BsTiktok,
} from "react-icons/bs";
import { GiSparkles } from "react-icons/gi";
import { MdEmail } from "react-icons/md";

const AboutSection = () => {
  const stats = [
    { label: "STACK", value: "FULL-STACK" },
    { label: "LOCATION", value: "MANDALAY, MM" },
  ];
  return (
    <main className="min-h-screen bg-[#020617] text-slate-300 p-6 md:p-12 lg:p-20 relative overflow-hidden selection:bg-emerald-500/30">
      {/* Background Grid Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size[40px_40px] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* 🔙 Navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-emerald-500 font-mono text-sm mb-12 hover:text-emerald-400 transition-colors group"
        >
          <BsArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>RETURN_HOME</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* 📸 Left Column: Image & Stats */}
          <div className="lg:col-span-4 space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-square rounded-[2.5rem] overflow-hidden border border-emerald-500/20 group p-2 bg-slate-900/50 backdrop-blur-sm"
            >
              <img
                src="/profile.jpg"
                alt="Min Khant"
                className="w-full h-full object-cover transition-all duration-700 rounded-4xl"
              />

              {/* Overlay ID */}
              <div className="absolute bottom-6 left-6 z-20 bg-black/80 backdrop-blur-xl border border-emerald-500/20 px-4 py-2 rounded-full">
                <p className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-[0.2em]">
                  ID: DEV_999
                </p>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 bg-emerald-500/3 border border-emerald-500/10 rounded-3xl hover:border-emerald-500/30 transition-colors group/stat"
                >
                  <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1 group-hover/stat:text-emerald-500/50 transition-colors">
                    {stat.label}
                  </p>
                  <p className="text-sm font-bold text-emerald-400 font-mono italic">
                    {stat.value}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <motion.a
                href="mailto:minkhantaung743@gmail.com"
                target="_blank"
                whileHover={{ scale: 1.05 }}
                className="p-3 bg-[#050a1a] border border-emerald-500/20 rounded-xl text-emerald-400 hover:text-white transition-colors"
              >
                <MdEmail className="w-6 h-6" />
              </motion.a>
              {/* GitHub */}
              <motion.a
                href="https://github.com/yourusername"
                target="_blank"
                whileHover={{ scale: 1.1 }}
                className="p-3 bg-[#050a1a] border border-emerald-500/20 rounded-xl text-emerald-400 hover:text-white transition-colors"
              >
                <BsGithub className="w-6 h-6" />
              </motion.a>

              {/* LinkedIn */}
              <motion.a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                whileHover={{ scale: 1.1 }}
                className="p-3 bg-[#050a1a] border border-emerald-500/20 rounded-xl text-blue-400 hover:text-white transition-colors"
              >
                <BsLinkedin className="w-6 h-6" />
              </motion.a>

              {/* Twitter */}
              <motion.a
                href="https://tiktok.com/@mkaxxiii00"
                target="_blank"
                whileHover={{ scale: 1.1 }}
                className="p-3 bg-[#050a1a] border border-emerald-500/20 rounded-xl text-sky-400 hover:text-white transition-colors"
              >
                <BsTiktok className="w-6 h-6" />
              </motion.a>
            </div>
          </div>

          {/* 📝 Right Column: Bio & Experience */}
          <div className="lg:col-span-8 space-y-10">
            <section className="space-y-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 text-emerald-500 font-mono text-xs uppercase tracking-[0.4em]"
              >
                <BsTerminal className="animate-pulse" />
                <span>Identification_v2.0</span>
              </motion.div>

              <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter italic leading-none">
                WHO_AM_I
                <span className="text-emerald-500 animate-pulse">?</span>
              </h1>

              <div className="relative">
                <p className="text-lg md:text-xl text-slate-400 leading-relaxed font-light border-l-4 border-emerald-500/30 pl-8 py-2 italic bg-emerald-500/2 rounded-r-3xl">
                  I am a Full-Stack Developer focused on building scalable
                  digital systems that solve real-world business problems.
                  Rather than just writing code, I design structured,
                  maintainable, and performance-driven applications that are
                  built to grow. My goal is simple — create software that works
                  today and scales tomorrow.
                </p>
              </div>
            </section>

            {/* 🛠️ Core Values / Aceternity Style Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-8 bg-linear-to-br from-emerald-500/5 to-transparent border border-emerald-500/10 rounded-[3rem] space-y-4 hover:border-emerald-500/40 transition-all duration-500">
                <BsCpu className="text-emerald-500 w-8 h-8" />
                <h3 className="font-bold text-xl text-white tracking-tight">
                  Mission
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed font-mono">
                  Build scalable, reliable digital systems that solve real
                  business problems — engineered for clarity, performance, and
                  long-term growth.
                </p>
              </div>
              <div className="p-8 bg-linear-to-br from-blue-500/5 to-transparent border border-blue-500/10 rounded-[3rem] space-y-4 hover:border-blue-500/40 transition-all duration-500">
                <BsEye className="text-blue-400 w-8 h-8" />
                <h3 className="font-bold text-xl text-white tracking-tight">
                  Vision
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed font-mono">
                  To create impactful digital products that improve everyday
                  life through thoughtful technology.
                </p>
              </div>
            </div>

            {/* 💬 Terminal Quote (Bottom Card) */}
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="p-10 bg-[#050a1a] border border-emerald-500/20 rounded-[3rem] font-mono text-sm relative overflow-hidden group shadow-2xl"
            >
              {/* Background glow */}
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-500/10 blur-[80px] rounded-full" />
              <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity">
                <GiSparkles className="w-12 h-12 text-emerald-500" />
              </div>

              {/* Header */}
              <p className="text-emerald-500 mb-4 font-bold tracking-[0.2em]">
                {">"} LEARNING_PATH :
              </p>

              {/* Content */}
              <p className="text-slate-300 text-lg leading-relaxed relative z-10">
                Started coding in 2023 with HTML, CSS, and JavaScript.
                Progressed into React for frontend, then PHP and Laravel for
                backend. Completed a remote internship to gain real-world
                experience in API development and team collaboration in 2024.
                Currently contributing to full-stack projects with frontend,
                backend team.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* 🧩 Side Label Decor */}
      <div className="absolute bottom-10 -right-12 rotate-90 hidden xl:block">
        <p className="text-[10px] font-mono text-slate-700 tracking-[1em] uppercase">
          Min Khant Portfolio // 2024
        </p>
      </div>
    </main>
  );
};

export default AboutSection;
