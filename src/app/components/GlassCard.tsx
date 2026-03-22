import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`
        bg-white/30 dark:bg-black/20 
        backdrop-blur-lg 
        border border-white/40 dark:border-white/10 
        shadow-lg shadow-black/5 dark:shadow-black/20
        rounded-2xl p-6 md:p-8
        ${className}
      `}
    >
      {children}
    </div>
  );
}
