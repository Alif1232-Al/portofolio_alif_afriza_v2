"use client";

import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

const GlassCard = ({
  children,
  className,
}: GlassCardProps) => {
  return (
    <div
      className={`group relative glass rounded-3xl p-6 overflow-hidden transition-all duration-500 hover:border-violet-500/30 ${className}`}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.15),transparent_60%)]" />

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default GlassCard;