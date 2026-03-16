"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function Button({ children, variant = "primary", size = "md", href, onClick, className }: ButtonProps) {
  const base = "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 cursor-pointer";
  const variants = {
    primary: "bg-accent text-white hover:bg-blue-500 shadow-lg shadow-blue-500/20",
    ghost: "text-white/70 hover:text-white hover:bg-white/5",
    outline: "border border-border text-white/80 hover:border-accent hover:text-white",
  };
  const sizes = { sm: "px-4 py-2 text-sm", md: "px-5 py-2.5 text-sm", lg: "px-7 py-3.5 text-base" };
  const cls = cn(base, variants[variant], sizes[size], className);

  if (href) return (
    <motion.a href={href} className={cls} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      {children}
    </motion.a>
  );
  return (
    <motion.button onClick={onClick} className={cls} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      {children}
    </motion.button>
  );
}
