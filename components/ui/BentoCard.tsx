"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BentoCard = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md p-8 transition-all hover:border-green-500/50 hover:shadow-[0_0_30px_rgba(34,197,94,0.1)]",
        className,
      )}
    >
      {/* ✨ Subtle Gradient Glow (Behind Content) */}
      <div className="absolute -inset-px bg-linear-to-r from-transparent via-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </motion.div>
  );
};
