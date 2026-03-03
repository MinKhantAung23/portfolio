import React from "react";
import {
  BsFacebook,
  BsGithub,
  BsLinkedin,
  BsSend,
  BsTiktok,
} from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import { BentoCard } from "../ui/BentoGrid";

const GetInTouch = () => {
  return (
    <BentoCard className="md:col-span-3 h-100 md:h-112.5 flex flex-col justify-between p-8 relative overflow-hidden group">
      {/* Background Decorative Element */}
      <div className="absolute -right-10 -bottom-10 text-[10rem] font-black text-white/2 pointer-events-none select-none group-hover:text-emerald-500/5 transition-all duration-700">
        @
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-4 text-emerald-400 font-mono text-[14px] uppercase tracking-[0.3em]">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          GET_IN_TOUCH
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Email - Large Button */}
          <a
            href="mailto:minkhantaung743@gmail.com"
            className="col-span-2 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-between hover:bg-emerald-500/20 hover:border-emerald-500/50 transition-all group/link"
          >
            <div className="flex items-center gap-3">
              <MdEmail className="w-5 h-5 text-emerald-400" />
              <span className="text-xs font-mono font-bold uppercase tracking-tight">
                Email Me
              </span>
            </div>
            <BsSend className="w-4 h-4 text-emerald-500/50 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
          </a>

          {/* Social Icons */}
          {[
            {
              icon: BsGithub,
              label: "GitHub",
              href: "https://github.com/MinKhantAung23",
            },
            {
              icon: BsLinkedin,
              label: "LinkedIn",
              href: "https://linkedin.com/in/min-khant-aung-0736a5253",
            },
            {
              icon: BsFacebook,
              label: "Facebook",
              href: "https://facebook.com/MinKhantAung",
            },
            {
              icon: BsTiktok,
              label: "TikTok",
              href: "https://tiktok.com/@mkxxiii00",
            },
          ].map((social, i) => (
            <a
              key={i}
              href={social.href}
              target="_blank"
              className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-emerald-500/10 hover:border-emerald-500/30 transition-all group/item overflow-hidden relative"
            >
              <social.icon className="w-6 h-6 text-slate-400 group-hover/item:text-emerald-400 group-hover/item:scale-110 transition-all duration-300" />
              <span className="text-[8px] font-mono text-slate-500 group-hover/item:text-emerald-500/80 transition-colors">
                {social.label.toUpperCase()}
              </span>

              {/* Subtle Shine Effect */}
              <div className="absolute inset-0 bg-linear-to-tr from-emerald-500/20 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity" />
            </a>
          ))}
        </div>
      </div>

      <div className="relative z-10 space-y-2 mt-4">
        <p className="text-[10px] text-slate-500 font-mono flex items-center gap-2">
          <span className="text-emerald-500/50">STATUS:</span>{" "}
          AVAILABLE_FOR_PROJECTS
        </p>
        <div className="h-px w-full bg-linear-to-r from-emerald-500/30 to-transparent" />
        <div className="text-right">
          <span className="text-[8px] text-slate-500">Port</span>
          <p className="text-[10px] text-slate-300 font-mono">localhost:3000</p>
        </div>
      </div>
    </BentoCard>
  );
};

export default GetInTouch;
