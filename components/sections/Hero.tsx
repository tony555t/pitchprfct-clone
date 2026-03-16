"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useSpring, animate } from "framer-motion";
import Button from "@/components/ui/Button";
import { ArrowRight, Zap } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.13, duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }),
};

// Continuously floating card with mouse parallax
function FloatingCard({ children, className, floatDelay = 0, floatRange = 10, rotateBase = 0 }: {
  children: React.ReactNode;
  className?: string;
  floatDelay?: number;
  floatRange?: number;
  rotateBase?: number;
}) {
  const y = useMotionValue(0);
  const springY = useSpring(y, { stiffness: 60, damping: 15 });

  useEffect(() => {
    let start: number;
    let raf: number;
    const loop = (t: number) => {
      if (!start) start = t;
      const elapsed = (t - start) / 1000 + floatDelay;
      y.set(Math.sin(elapsed * 0.8) * floatRange);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [floatDelay, floatRange, y]);

  return (
    <motion.div style={{ y: springY, rotate: rotateBase }} className={className}>
      {children}
    </motion.div>
  );
}

function SMSCard() {
  const messages = [
    { text: "Hey Stephen, just following up on that quote I sent.", own: false, delay: 1.1 },
    { text: "Hey Mark, yeah I reviewed it this morning.", own: true, delay: 1.6 },
    { text: "Perfect — want me to lock that in for you?", own: false, delay: 2.1 },
    { text: "Yeah, let's do it. Go ahead.", own: true, delay: 2.5 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 80, rotate: 4 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="absolute right-0 top-[10%]"
    >
      <FloatingCard floatDelay={0} floatRange={8} rotateBase={4}
        className="w-72 bg-[#0E1420] border border-[#1E2A3B] rounded-2xl p-4 shadow-2xl shadow-black/60"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-xs font-bold text-blue-400">S</div>
          <div>
            <div className="text-xs font-semibold text-white">Stephen</div>
            <div className="text-xs text-slate-500">Active now</div>
          </div>
          <div className="ml-auto w-2 h-2 rounded-full bg-green-400">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-ping opacity-75" />
          </div>
        </div>

        {messages.map((msg, i) => (
          <motion.div
            key={i}
            className={`mb-2 flex ${msg.own ? "justify-end" : "justify-start"}`}
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: msg.delay, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
              msg.own ? "bg-blue-600 text-white rounded-br-sm" : "bg-white/[0.07] text-white/80 rounded-bl-sm"
            }`}>
              {msg.text}
            </div>
          </motion.div>
        ))}

        <motion.div
          className="mt-3 bg-green-500/10 border border-green-500/20 rounded-xl p-2.5 flex items-center gap-2"
          initial={{ opacity: 0, scale: 0.9, y: 4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 3.0, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <div className="text-xs font-semibold text-green-400">Deal Closed!</div>
            <div className="text-xs text-white/40">Tag applied automatically</div>
          </div>
        </motion.div>
      </FloatingCard>
    </motion.div>
  );
}

function WorkflowCard() {
  const steps = ["Tag Applied", "Send SMS", "Wait 1 week", "Follow-up"];
  return (
    <motion.div
      initial={{ opacity: 0, x: -50, y: 20 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ delay: 1.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="absolute left-0 bottom-[15%]"
    >
      <FloatingCard floatDelay={1.2} floatRange={6} rotateBase={-2}
        className="bg-[#0E1420] border border-[#1E2A3B] rounded-2xl p-4 shadow-xl shadow-black/50 w-52"
      >
        <div className="text-xs font-semibold text-white mb-3">Automation Workflow</div>
        <div className="space-y-2">
          {steps.map((step, i) => (
            <motion.div
              key={step}
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.6 + i * 0.15 }}
            >
              <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${i === 0 ? "bg-blue-400" : i === steps.length - 1 ? "bg-green-400" : "bg-slate-500"}`} />
              <span className="text-xs text-white/60">{step}</span>
            </motion.div>
          ))}
        </div>
      </FloatingCard>
    </motion.div>
  );
}

function DeliverabilityBadge() {
  const [display, setDisplay] = useState(70);
  const count = useMotionValue(70);

  useEffect(() => {
    const unsub = count.on("change", (v) => setDisplay(Math.round(v)));
    const controls = animate(count, 97, { duration: 2, delay: 2.2, ease: "easeOut" });
    return () => { controls.stop(); unsub(); };
  }, [count]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: -20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="absolute right-[15%] bottom-[20%]"
    >
      <FloatingCard floatDelay={2} floatRange={5}
        className="bg-[#0E1420] border border-[#1E2A3B] rounded-2xl px-5 py-3 shadow-xl"
      >
        <div className="flex items-center gap-3">
          <div className="text-2xl font-bold text-white tabular-nums">{display}%</div>
          <div className="text-xs text-slate-500 max-w-[72px] leading-tight">SMS deliverability rate</div>
        </div>
      </FloatingCard>
    </motion.div>
  );
}

// Mouse-tracking parallax wrapper for the whole right side
function ParallaxContainer({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [6, -6]), { stiffness: 80, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-6, 6]), { stiffness: 80, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative h-[520px] hidden lg:block"
    >
      {children}
    </motion.div>
  );
}

// Animated gradient orb in background
function GlowOrb({ className }: { className: string }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
      animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.6, 0.4] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <GlowOrb className="top-1/3 left-1/3 w-[700px] h-[400px] bg-blue-500/6" />
      <GlowOrb className="top-1/4 right-1/4 w-72 h-72 bg-indigo-500/6" />
      <GlowOrb className="bottom-1/4 left-1/4 w-48 h-48 bg-blue-400/4" />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — copy */}
          <div>
            <motion.div
              custom={0} variants={fadeUp} initial="hidden" animate="show"
              className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6"
            >
              <Zap size={12} className="text-blue-400" />
              <span className="text-xs text-blue-400 font-medium">Lowest SMS rates — $0.007/text</span>
            </motion.div>

            <motion.h1
              custom={1} variants={fadeUp} initial="hidden" animate="show"
              className="text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6"
            >
              The Fastest Way to{" "}
              <span className="gradient-text-blue">Close Deals</span>{" "}
              with SMS
            </motion.h1>

            <motion.p
              custom={2} variants={fadeUp} initial="hidden" animate="show"
              className="text-lg text-white/50 leading-relaxed mb-8 max-w-lg"
            >
              Launch campaigns in days, not months. Automate outreach, stay compliant,
              and convert more leads at the lowest SMS rates.
            </motion.p>

            <motion.div
              custom={3} variants={fadeUp} initial="hidden" animate="show"
              className="flex flex-wrap items-center gap-4"
            >
              <Button size="lg" href="https://app.pitchprfct.com/app/register">
                Start Free Trial <ArrowRight size={16} className="ml-2" />
              </Button>
              <Button variant="outline" size="lg" href="#features">
                Book a Demo
              </Button>
            </motion.div>

            <motion.div
              custom={4} variants={fadeUp} initial="hidden" animate="show"
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              {["14-day free trial", "$0 setup fees", "1,000 free SMS"].map((t) => (
                <div key={t} className="flex items-center gap-1.5 text-sm text-white/40">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="6" fill="#22C55E" fillOpacity="0.15" stroke="#22C55E" strokeWidth="1"/>
                    <path d="M4 7l2 2 4-4" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {t}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — 3D parallax floating cards */}
          <ParallaxContainer>
            <SMSCard />
            <WorkflowCard />
            <DeliverabilityBadge />
          </ParallaxContainer>
        </div>
      </div>
    </section>
  );
}
