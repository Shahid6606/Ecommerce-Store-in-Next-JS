"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import React from "react";

export function MovingBorderButton({
  children,
  borderRadius = "1.75rem",
  className,
  containerClassName,
  borderClassName,
  duration = 3000,
  ...props
}: {
  children: React.ReactNode;
  borderRadius?: string;
  className?: string;
  containerClassName?: string;
  borderClassName?: string;
  duration?: number;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "relative overflow-hidden bg-transparent p-[1px] text-xl",
        containerClassName
      )}
      style={{ borderRadius }}
      {...props}
    >
      <div
        className="absolute inset-0"
        style={{ borderRadius }}
      >
        <motion.div
          className={cn("h-full w-full opacity-[0.8]", borderClassName)}
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg 340deg, #0071e3 360deg)",
            borderRadius,
          }}
          animate={{ rotate: 360 }}
          transition={{
            duration: duration / 1000,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>
      <div
        className={cn(
          "relative flex h-full w-full items-center justify-center bg-background text-sm font-medium text-foreground antialiased backdrop-blur-xl",
          className
        )}
        style={{ borderRadius }}
      >
        {children}
      </div>
    </button>
  );
}
