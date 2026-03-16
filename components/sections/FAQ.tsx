"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "What is 10DLC and why do I need it?",
    a: "10DLC (10-Digit Long Code) is a mandatory registration system required by U.S. carriers for business text messaging. It verifies your business identity with AT&T, T-Mobile, and Verizon. Without it, messages may be blocked as spam. Registration costs $10/month — PitchPrfct covers the initial $4 brand and $15 campaign setup fees.",
  },
  {
    q: "What happens if contacts opt out and how do I handle it properly?",
    a: "When a contact replies STOP, QUIT, CANCEL, UNSUBSCRIBE, or END, they are automatically removed from future campaigns. PitchPrfct handles this automatically and maintains a compliant opt-out list so you never accidentally message an opted-out contact.",
  },
  {
    q: "What are my daily message volume limits?",
    a: "Volume limits depend on your 10DLC registration tier. Standard registered campaigns support 2,000–10,000 messages per day per phone number. Higher throughput is available with additional numbers or through our Enterprise plan.",
  },
  {
    q: "How do I purchase credits and what do they cost?",
    a: "Credits are $0.007 per SMS at pay-as-you-go rates. Credit packs unlock a 10% lower rate. The $99/month plan includes 1,000 SMS credits to get started. Credits never expire as long as your account is active.",
  },
];

function Item({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="border-b border-white/[0.06] last:border-0"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <motion.button
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        onClick={() => setOpen(!open)}
        whileHover={{ x: 2 }}
        transition={{ duration: 0.15 }}
      >
        <span className={`text-sm font-medium transition-colors duration-200 ${open ? "text-white" : "text-white/80 hover:text-white"}`}>
          {q}
        </span>
        <motion.div
          className={`w-7 h-7 rounded-full border flex-shrink-0 flex items-center justify-center transition-colors duration-200 ${
            open ? "border-blue-500 bg-blue-500/10" : "border-white/10"
          }`}
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <Plus size={13} className={open ? "text-blue-400" : "text-white/40"} />
        </motion.div>
      </motion.button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <motion.p
              initial={{ y: -8 }}
              animate={{ y: 0 }}
              exit={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="pb-5 text-sm text-white/50 leading-relaxed"
            >
              {a}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="faq" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-sm text-blue-400 uppercase tracking-widest font-medium mb-3">FAQ</p>
          <h2 className="text-4xl font-bold tracking-tight gradient-text">Everything You Need to Know</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-[#0E1420] border border-[#1E2A3B] rounded-2xl px-8 py-2"
        >
          {faqs.map((f, i) => <Item key={f.q} q={f.q} a={f.a} index={i} />)}
        </motion.div>
      </div>
    </section>
  );
}
