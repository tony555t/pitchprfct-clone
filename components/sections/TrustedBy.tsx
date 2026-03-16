"use client";
import { useRef } from "react";
import { motion, useInView, useAnimationFrame, useMotionValue } from "framer-motion";

const brands = [
  "Allstate", "State Farm", "Progressive", "Liberty Mutual",
  "Farmers", "GEICO", "Nationwide", "Travelers", "Aflac", "MetLife",
];

function MarqueeBrands({ speed = 40 }: { speed?: number }) {
  const x = useMotionValue(0);
  const isPaused = useRef(false);
  const ITEM_WIDTH = 180;
  const totalWidth = brands.length * ITEM_WIDTH;

  useAnimationFrame((_, delta) => {
    if (isPaused.current) return;
    let next = x.get() - (delta / 1000) * speed;
    if (next < -totalWidth) next += totalWidth;
    x.set(next);
  });

  const doubled = [...brands, ...brands];

  return (
    <div
      className="flex overflow-hidden"
      onMouseEnter={() => { isPaused.current = true; }}
      onMouseLeave={() => { isPaused.current = false; }}
    >
      <motion.div className="flex items-center" style={{ x }}>
        {doubled.map((b, i) => (
          <div key={i} className="flex items-center gap-3 mx-10 flex-shrink-0">
            <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
            <span className="text-white/20 font-semibold text-base tracking-wide hover:text-white/40 transition-colors cursor-default">
              {b}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function TrustedBy() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
      className="py-12 border-y border-white/[0.06] relative overflow-hidden"
    >
      {/* Gradient fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-[#080C14] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-[#080C14] to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 mb-5">
        <p className="text-center text-xs text-slate-600 uppercase tracking-widest font-medium">Trusted by</p>
      </div>
      <MarqueeBrands speed={45} />
    </motion.section>
  );
}
