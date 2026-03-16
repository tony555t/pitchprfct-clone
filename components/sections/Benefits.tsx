"use client";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Zap, ShieldCheck, DollarSign } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Fast 10DLC Approvals",
    description: "Get verified and live in days instead of waiting months. We handle the paperwork.",
    color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/20",
    glow: "rgba(250,204,21,0.15)",
  },
  {
    icon: ShieldCheck,
    title: "Built-In Compliance",
    description: "Stay TCPA-friendly with real-time checks while you draft and send bulk SMS.",
    color: "text-green-400", bg: "bg-green-400/10", border: "border-green-400/20",
    glow: "rgba(74,222,128,0.15)",
  },
  {
    icon: DollarSign,
    title: "Affordable & Scalable",
    description: "$0.007 per text. 14-day free trial. No setup fees. Grow without the overhead.",
    color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20",
    glow: "rgba(96,165,250,0.15)",
  },
];

function BenefitCard({ b, i, inView }: { b: typeof benefits[0]; i: number; inView: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className={`bg-[#0E1420] border ${b.border} rounded-2xl p-8 group relative overflow-hidden cursor-default`}
    >
      {/* Parallax icon bg shape */}
      <motion.div
        style={{ y }}
        className={`absolute -bottom-8 -right-8 w-32 h-32 rounded-full ${b.bg} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
      />

      {/* Glow reveal on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none rounded-2xl"
        style={{ background: `radial-gradient(80px at 40px 40px, ${b.glow}, transparent)` }}
      />

      <motion.div
        className={`w-12 h-12 rounded-xl ${b.bg} border ${b.border} flex items-center justify-center mb-6`}
        whileHover={{ rotate: [0, -8, 8, 0], transition: { duration: 0.5 } }}
      >
        <b.icon size={22} className={b.color} />
      </motion.div>

      <h3 className="text-lg font-semibold text-white mb-3">{b.title}</h3>
      <p className="text-white/50 text-sm leading-relaxed">{b.description}</p>
    </motion.div>
  );
}

export default function Benefits() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <p className="text-sm text-blue-400 uppercase tracking-widest font-medium mb-3">Key Benefits</p>
          <h2 className="text-4xl font-bold tracking-tight gradient-text">
            Fast, Compliant, and Affordable SMS Campaigns
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <BenefitCard key={b.title} b={b} i={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
