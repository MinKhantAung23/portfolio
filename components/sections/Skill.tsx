"use client";
import { IconCloud } from "@/components/ui/IconCloud";
import { BentoCard } from "../ui/BentoGrid";

const slugs = [
  "typescript",
  "javascript",
  "react",
  "nextdotjs",
  "tailwindcss",
  "nodedotjs",
  "express",
  "mongodb",
  "mysql",
  "git",
  "github",
  "python",
  "php",
  "laravel",
];

export const Skills = () => {
  return (
    <BentoCard className="md:col-span-4 md:row-span-3 min-h-100 md:h-150 bg-emerald-950/10 border-emerald-500/20">
      <div className="h-full flex flex-col items-center justify-between py-4">
        <div className="w-full text-left">
          <h3 className="text-xl font-mono text-emerald-400 tracking-widest font-bold">
            {">"} TECH_STACK
          </h3>
          <p className="text-[10px] font-mono text-slate-500 mt-1">
            // Interactive 3D Stack
          </p>
        </div>

        {/* 3D Cloud Area */}
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
          <div className="relative z-30 w-full h-full pointer-events-auto">
            <IconCloud iconSlugs={slugs} />
          </div>
        </div>

        <div className="w-full mt-4 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
          <p className="text-[10px] font-mono text-emerald-400/70 text-center leading-relaxed">
            Hover icons to inspect skills <br />
            Drag to rotate the sphere
          </p>
        </div>
      </div>
    </BentoCard>
  );
};
