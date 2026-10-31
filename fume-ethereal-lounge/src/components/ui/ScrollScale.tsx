import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollScaleProps {
  children: React.ReactNode;
  className?: string;
  scaleFrom?: number;
  scaleTo?: number;
  opacityFrom?: number;
  opacityTo?: number;
  yOffset?: number;
}

/**
 * ScrollScale: Scroll-driven scaling and entrance effect.
 * Tied directly to scroll progress using hardware-accelerated transforms.
 * Matches the "Gets Larger / scrub on scroll" pattern.
 */
export const ScrollScale: React.FC<ScrollScaleProps> = ({
  children,
  className,
  scaleFrom = 0.85,
  scaleTo = 1,
  opacityFrom = 0.35,
  opacityTo = 1,
  yOffset = 60,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [scaleFrom, scaleTo]);
  const opacity = useTransform(scrollYProgress, [0, 1], [opacityFrom, opacityTo]);
  const y = useTransform(scrollYProgress, [0, 1], [yOffset, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity, y }}
      className={cn("will-change-transform transform-gpu", className)}
    >
      {children}
    </motion.div>
  );
};

export default ScrollScale;
