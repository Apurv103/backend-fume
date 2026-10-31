import React from "react";
import { cn } from "@/lib/utils";

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  variant?: "gold" | "glass" | "outline";
}

export const ShimmerButton: React.FC<ShimmerButtonProps> = ({
  children,
  className,
  variant = "gold",
  ...props
}) => {
  if (variant === "gold") {
    return (
      <button
        className={cn(
          "group relative inline-flex items-center justify-center overflow-hidden rounded-full p-[1px] font-medium transition-all duration-300 active:scale-95 hover:shadow-[0_0_35px_rgba(234,179,8,0.5)]",
          className
        )}
        {...props}
      >
        {/* Animated Rotating Gradient Border */}
        <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#eab308_0%,#a855f7_50%,#eab308_100%)]" />
        {/* Inner Button Surface */}
        <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-neutral-950 px-8 py-3.5 text-sm font-semibold tracking-wide text-amber-300 backdrop-blur-3xl transition-all duration-300 group-hover:bg-neutral-900 group-hover:text-amber-200">
          <span className="relative z-10 flex items-center gap-2">{children}</span>
        </span>
      </button>
    );
  }

  if (variant === "glass") {
    return (
      <button
        className={cn(
          "group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-amber-400/30 bg-white/5 px-8 py-3.5 text-sm font-semibold tracking-wide text-foreground backdrop-blur-md transition-all duration-300 hover:border-amber-400/70 hover:bg-white/10 hover:shadow-[0_0_25px_rgba(234,179,8,0.25)] active:scale-95",
          className
        )}
        {...props}
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-full" />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </button>
    );
  }

  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center rounded-full border border-border px-8 py-3.5 text-sm font-semibold transition-all duration-300 hover:border-primary hover:text-primary active:scale-95",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default ShimmerButton;
