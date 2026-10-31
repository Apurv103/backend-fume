import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import SpotlightCard from "./SpotlightCard";

interface ParallaxShowcaseCardProps {
  imageSrc: string;
  imageAlt: string;
  badgeText: string;
  badgeIcon: React.ReactNode;
  badgeColor?: "amber" | "purple";
  title: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  className?: string;
}

export const ParallaxShowcaseCard: React.FC<ParallaxShowcaseCardProps> = ({
  imageSrc,
  imageAlt,
  badgeText,
  badgeIcon,
  badgeColor = "amber",
  title,
  description,
  ctaText,
  ctaLink,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll-driven animation for the entire card (gets larger as it approaches viewport center)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const cardScale = useTransform(scrollYProgress, [0, 1], [0.84, 1]);
  const cardOpacity = useTransform(scrollYProgress, [0, 1], [0.4, 1]);
  const cardY = useTransform(scrollYProgress, [0, 1], [80, 0]);

  // Scroll-driven parallax for the image inside (moves & zooms subtly as user scrolls through it)
  const { scrollYProgress: imgProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(imgProgress, [0, 1], [-35, 35]);
  const imgScale = useTransform(imgProgress, [0, 0.5, 1], [1.12, 1.04, 1.12]);

  const isPurple = badgeColor === "purple";

  return (
    <motion.div
      ref={containerRef}
      style={{ scale: cardScale, opacity: cardOpacity, y: cardY }}
      className={cn("will-change-transform transform-gpu", className)}
    >
      <SpotlightCard
        className={cn(
          "p-0 overflow-hidden group shadow-2xl border-white/10",
          isPurple ? "hover:border-purple-400/50" : "hover:border-amber-400/50"
        )}
        spotlightColor={isPurple ? "rgba(168, 85, 247, 0.2)" : "rgba(234, 179, 8, 0.2)"}
      >
        <div className="relative aspect-[16/11] overflow-hidden">
          {/* Scroll-scrubbed Parallax Image */}
          <motion.img
            style={{ y: imgY, scale: imgScale }}
            src={imageSrc}
            alt={imageAlt}
            className="w-full h-full object-cover will-change-transform transition-all duration-700 ease-out group-hover:brightness-110"
          />

          {/* Cinematic Dark Gradient Layers */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10" />
          <div
            className={cn(
              "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none",
              isPurple
                ? "bg-[radial-gradient(circle_at_bottom,rgba(168,85,247,0.25)_0%,transparent_70%)]"
                : "bg-[radial-gradient(circle_at_bottom,rgba(234,179,8,0.25)_0%,transparent_70%)]"
            )}
          />

          {/* Floating Frosted Glass Badge */}
          <div
            className={cn(
              "absolute top-5 left-5 z-10 px-4 py-1.5 rounded-full border backdrop-blur-md shadow-lg",
              isPurple
                ? "bg-black/60 border-purple-400/30 text-purple-300"
                : "bg-black/60 border-amber-400/30 text-amber-300"
            )}
          >
            <span className="text-xs font-semibold tracking-wider uppercase flex items-center gap-2">
              {badgeIcon}
              {badgeText}
            </span>
          </div>

          {/* Bottom Card Content with Slide Reveal */}
          <div className="absolute bottom-6 left-6 right-6 z-10">
            <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-white mb-2 drop-shadow-md">
              {title}
            </h3>
            <p className="text-neutral-300 text-xs sm:text-sm line-clamp-2 mb-4 font-light leading-relaxed">
              {description}
            </p>
            <a
              href={ctaLink}
              className={cn(
                "inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 group-hover:translate-x-1",
                isPurple
                  ? "text-purple-300 hover:text-purple-100"
                  : "text-amber-300 hover:text-amber-100"
              )}
            >
              <span>{ctaText}</span>
              <span className="text-base transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
};

export default ParallaxShowcaseCard;
