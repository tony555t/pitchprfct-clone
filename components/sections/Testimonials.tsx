"use client";
import { useRef, useEffect } from "react";
import { motion, useInView, useAnimationFrame, useMotionValue } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Matheus Bueno",
    role: "Insurance Agent",
    text: "Before PitchPrfct, we were drowning in spreadsheets and missed opportunities. Now everything's in one place, easy to track, and super simple to use. It feels like we finally have a real system.",
    initials: "MB", color: "bg-blue-500",
  },
  {
    name: "Gabriel Perez",
    role: "Insurance Agent",
    text: "PitchPrfct has been a breath of fresh air. Deliverability averaging 94–97%. Great customer service. Within my first day I had gotten a deal closed. 10/10",
    initials: "GP", color: "bg-violet-500",
  },
  {
    name: "Deandrick Loubeau",
    role: "Insurance Agent",
    text: "Helped me expand my business in ways I thought weren't possible. Able to reach out to leads at a much greater speed while staying compliant.",
    initials: "DL", color: "bg-emerald-500",
  },
  {
    name: "Dylan Hernandez",
    role: "Insurance Agent",
    text: "I'm able to reach almost double the leads for the same cost. They have helped me lean out my business tremendously.",
    initials: "DH", color: "bg-orange-500",
  },
  {
    name: "Senecia Werling",
    role: "Insurance Agent",
    text: "PitchPrfct has completely changed the way I run my business — none of the other platforms I've tried even begin to compare to the consistency and reliability.",
    initials: "SW", color: "bg-pink-500",
  },
  {
    name: "James Carter",
    role: "Insurance Agent",
    text: "The compliance features alone are worth it. I used to stress about TCPA — now it's completely handled. I just focus on closing deals.",
    initials: "JC", color: "bg-cyan-500",
  },
];

function TestimonialCard({ t }: { t: typeof testimonials[0] }) {
  return (
    <div className="w-80 flex-shrink-0 bg-[#0E1420] border border-[#1E2A3B] rounded-2xl p-6 mx-3 flex flex-col select-none">
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />)}
      </div>
      <p className="text-sm text-white/65 leading-relaxed flex-1 mb-6">{t.text}</p>
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}>
          {t.initials}
        </div>
        <div>
          <div className="text-sm font-semibold text-white">{t.name}</div>
          <div className="text-xs text-slate-500">{t.role}</div>
        </div>
      </div>
    </div>
  );
}

function InfiniteRow({ items, direction = 1, speed = 40 }: {
  items: typeof testimonials;
  direction?: 1 | -1;
  speed?: number;
}) {
  const x = useMotionValue(0);
  const CARD_WIDTH = 340; // card + margin
  const totalWidth = items.length * CARD_WIDTH;
  const isPaused = useRef(false);

  useAnimationFrame((_, delta) => {
    if (isPaused.current) return;
    const move = (delta / 1000) * speed * direction;
    let next = x.get() + move;
    // Loop: when moved half, reset
    if (direction === -1 && next < -totalWidth) next += totalWidth;
    if (direction === 1 && next > 0) next -= totalWidth;
    x.set(next);
  });

  // Duplicate for seamless loop
  const doubled = [...items, ...items];

  return (
    <div
      className="flex overflow-hidden"
      onMouseEnter={() => { isPaused.current = true; }}
      onMouseLeave={() => { isPaused.current = false; }}
    >
      <motion.div className="flex" style={{ x }}>
        {doubled.map((t, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.02, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <TestimonialCard t={t} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-sm text-blue-400 uppercase tracking-widest font-medium mb-3">Testimonials</p>
          <h2 className="text-4xl font-bold tracking-tight gradient-text">What our customers say</h2>
        </motion.div>
      </div>

      {/* Row 1 — scrolls left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mb-4"
      >
        <InfiniteRow items={testimonials} direction={-1} speed={38} />
      </motion.div>

      {/* Row 2 — scrolls right (offset start) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.35, duration: 0.6 }}
      >
        <InfiniteRow items={[...testimonials.slice(3), ...testimonials.slice(0, 3)]} direction={1} speed={32} />
      </motion.div>
    </section>
  );
}
