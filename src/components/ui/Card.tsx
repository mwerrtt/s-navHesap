import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
}

export function Card({ className, glow = false, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "glass-card p-6 transition-all duration-300 hover:border-white/20",
        glow && "neon-glow",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
