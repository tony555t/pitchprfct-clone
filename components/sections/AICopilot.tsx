"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Bot, Sparkles, ShieldCheck, Calendar } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Prompt-to-Automation",
    description: "Write a simple prompt and Jayni instantly builds SMS campaigns and workflows.",
    demo: (
      <div className="mt-4 bg-[#080C14] rounded-xl border border-[#1E2A3B] p-4">
        <p className="text-xs text-slate-500 mb-3 font-mono leading-relaxed">
          {`> Create an SMS workflow to welcome new leads, send a thank-you, then follow up.`}
        </p>
        <div className="flex flex-col gap-2">
          {["Workflow Trigger", "Send Welcome SMS", "Wait 1 day", "Send Thank-you", "Wait 1 week", "Follow-up SMS"].map((step, i) => (
            <motion.div
              key={step}
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.12, duration: 0.4 }}
            >
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0"
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ delay: 0.5 + i * 0.12, duration: 0.3 }}
              />
              <span className="text-xs text-white/60">{step}</span>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },
  {
    icon: ShieldCheck,
    title: "10DLC Compliance Agent",
    description: "Jayni scans your assets, flags what's missing for 10DLC registration.",
    demo: (
      <div className="mt-4 grid grid-cols-2 gap-2">
        {[
          { label: "Opt-in language", ok: true },
          { label: "Sender identity", ok: true },
          { label: "Call-to-action", ok: true },
          { label: "Disclosures", ok: false },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className={`flex items-center gap-2 bg-[#080C14] rounded-lg px-3 py-2 border ${
              item.ok ? "border-green-500/20" : "border-red-500/20"
            }`}
          >
            <motion.div
              className={`w-2 h-2 rounded-full ${item.ok ? "bg-green-400" : "bg-red-400"}`}
              animate={item.ok ? {} : { scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
            />
            <span className="text-xs text-white/60">{item.label}</span>
          </motion.div>
        ))}
      </div>
    ),
  },
  {
    icon: Calendar,
    title: "AI Appointment Setter",
    description: "Jayni books meetings for you over text so you never miss a lead.",
    demo: (
      <div className="mt-4 space-y-2">
        {[
          { text: "Hi, I'd like to learn more about your offer.", own: false, delay: 0.4 },
          { text: "2 PM tomorrow works best — can we meet then?", own: true, delay: 0.9 },
          { text: "✓ Meeting booked — Oct 12, 2PM", own: false, confirm: true, delay: 1.4 },
        ].map((m, i) => (
          <motion.div
            key={i}
            className={`flex ${m.own ? "justify-end" : "justify-start"}`}
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: m.delay, duration: 0.35 }}
          >
            <div className={`text-xs px-3 py-2 rounded-xl max-w-[88%] ${
              m.confirm ? "bg-green-500/15 text-green-400 border border-green-500/20 font-medium" :
              m.own ? "bg-indigo-600 text-white" : "bg-white/[0.07] text-white/70"
            }`}>
              {m.text}
            </div>
          </motion.div>
        ))}
      </div>
    ),
  },
];

export default function AICopilot() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="jayni" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-xs text-indigo-400 font-medium mb-4"
          >
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <Bot size={12} />
            </motion.span>
            Coming Soon
          </motion.span>

          <h2 className="text-4xl font-bold tracking-tight gradient-text mb-4">
            Meet <span className="gradient-text-blue">Jayni</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Your intelligent SMS co-pilot that automates workflows, ensures compliance, and books meetings for you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-[#0E1420] border border-[#1E2A3B] rounded-2xl p-6 hover:border-indigo-500/25 transition-colors duration-300"
            >
              <motion.div
                className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.2 }}
              >
                <f.icon size={18} className="text-indigo-400" />
              </motion.div>
              <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{f.description}</p>
              {f.demo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
