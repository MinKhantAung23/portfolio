import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export const BentoGrid = ({ children }: { children: ReactNode }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 max-w-7xl mx-auto p-4">
      {children}
    </div>
  );
};

export const BentoCard = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-black/50 backdrop-blur-xl p-6 hover:border-blue-500/50 transition-all duration-300",
        className,
      )}
    >
      {children}
    </div>
  );
};
