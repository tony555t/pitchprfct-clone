"use client";
import { useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, useSpring } from "framer-motion";
import { FileText, CreditCard, Send, Workflow, Tags, Users, Plug } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Message Templates",
    description: "Save and reuse your best replies instantly. Quote follow-ups, reminders, welcome messages.",
    tags: ["Quote Follow-Up", "Check-In", "Last Touch", "Reconnect", "Renewal Notice"],
    size: "lg",
  },
  {
    icon: CreditCard,
    title: "Flexible Credits",
    description: "Pay-as-you-go or credit packs at 10% lower rates. No lock-ins.",
    size: "sm",
  },
  {
    icon: Send,
    title: "Bulk + Drip Sending",
    description: "Reach thousands while protecting deliverability with intelligent pacing.",
    size: "sm",
  },
  {
    icon: Workflow,
    title: "Automated Workflows",
    description: "Set triggers once — campaigns run on autopilot.",
    steps: ["Tag Applied", "Send Message", "Wait 1 week", "Follow-up"],
    size: "lg",
  },
  {
    icon: Tags,
    title: "Smart Filtering + Tagging",
    description: "Keep your inbox organized at scale.",
    tags: ["Hot Lead", "Interested", "Follow-Up", "Closed!", "No Response"],
    size: "sm",
  },
  {
    icon: Users,
    title: "Contact Management",
    description: "Segment, tag, and organize all your contacts in one place.",
    size: "sm",
  },
  {
    icon: Plug,
    title: "Connect With Your Tools",
    description: "Works with your existing stack. More integrations coming soon.",
    badge: "Coming Soon",
    size: "sm",
  },
];

// 3D tilt card on hover
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-80, 80], [8, -8]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-80, 80], [-8, 8]), { stiffness: 200, damping: 25 });
  const glowX = useTransform(mouseX, [-80, 80], [0, 100]);
  const glowY = useTransform(mouseY, [-80, 80], [0, 100]);

  const handleMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleLeave = () => { mouseX.set(0); mouseY.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`relative bg-[#0E1420] border border-[#1E2A3B] rounded-2xl p-6 transition-colors duration-300 cursor-default overflow-hidden group ${className}`}
    >
      {/* Dynamic spotlight glow that follows cursor */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
        style={{
          background: useTransform(
            [glowX, glowY],
            ([x, y]) => `radial-gradient(200px circle at ${x}% ${y}%, rgba(59,130,246,0.08), transparent 70%)`
          ),
        }}
      />
      {/* Border glow on hover */}
      <div className="absolute inset-0 rounded-2xl border border-blue-500/0 group-hover:border-blue-500/20 transition-colors duration-300 pointer-events-none" />
      {children}
    </motion.div>
  );
}

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <p className="text-sm text-blue-400 uppercase tracking-widest font-medium mb-3">Features</p>
          <h2 className="text-4xl font-bold tracking-tight gradient-text">
            Everything You Need for Powerful SMS Marketing
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5" style={{ perspective: "1200px" }}>
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={f.size === "lg" ? "md:col-span-2" : ""}
            >
              <TiltCard className="h-full">
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                    <f.icon size={18} className="text-blue-400" />
                  </div>
                  {f.badge && (
                    <span className="absolute top-0 right-0 text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full px-2.5 py-1">
                      {f.badge}
                    </span>
                  )}
                  <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed mb-4">{f.description}</p>

                  {f.tags && (
                    <div className="flex flex-wrap gap-2">
                      {f.tags.map((t, ti) => (
                        <motion.span
                          key={t}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={inView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: i * 0.07 + ti * 0.05 + 0.3 }}
                          className="text-xs bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-white/50 hover:text-white/80 hover:border-white/20 transition-colors"
                        >
                          {t}
                        </motion.span>
                      ))}
                    </div>
                  )}

                  {f.steps && (
                    <div className="flex items-center gap-2 flex-wrap mt-2">
                      {f.steps.map((s, si) => (
                        <div key={s} className="flex items-center gap-2">
                          <motion.span
                            initial={{ opacity: 0, x: -8 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: i * 0.07 + si * 0.1 + 0.3 }}
                            className="text-xs bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg px-2.5 py-1"
                          >
                            {s}
                          </motion.span>
                          {si < f.steps!.length - 1 && (
                            <motion.span
                              initial={{ opacity: 0 }}
                              animate={inView ? { opacity: 1 } : {}}
                              transition={{ delay: i * 0.07 + si * 0.1 + 0.45 }}
                              className="text-blue-500/40 text-xs"
                            >→</motion.span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
