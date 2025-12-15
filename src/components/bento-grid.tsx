"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import React from "react";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoItem = ({
  className,
  title,
  children,
  icon,
  background,
}: {
  className?: string;
  title?: string | React.ReactNode;
  children?: React.ReactNode;
  icon?: React.ReactNode;
  background?: React.ReactNode | "default";
}) => {
  const variants = {
    initial: {
      opacity: 0,
      y: 20,
      scale: 0.95,
    },
    animate: (i: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.3,
        ease: "easeOut",
      },
    }),
  };

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      className={cn(
        "row-span-1 rounded-xl group/bento relative flex flex-col space-y-4 bg-secondary border border-transparent justify-between shadow-input dark:shadow-none p-4",
        className
      )}
    >
      {background !== "none" && <div className="flex flex-col flex-1 h-full">
        <div className="group-hover/bento:translate-x-2 transition duration-200 flex items-center font-sans font-bold text-neutral-200 mb-2">
          {icon}
          <div className="ml-2">{title}</div>
        </div>
        <div className="font-sans font-normal text-xs text-neutral-300 flex-1">
          {children}
        </div>
      </div>}
      {background === "none" && children}
    </motion.div>
  );
};