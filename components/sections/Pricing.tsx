"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

const PITCH_RATE = 0.007;
const COMPETITOR_RATE = 0.030;

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [smsVolume, setSmsVolume] = useState(237600);

  const pitchCost = smsVolume * PITCH_RATE;
  const competitorCost = smsVolume * COMPETITOR_RATE;
  const savings = competitorCost - pitchCost;

  const fmt = (n: number) =>
    n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });

  const perSmtSavings = (COMPETITOR_RATE - PITCH_RATE).toFixed(3);

  return (
    <section ref={ref} id="pricing" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="text-sm text-accent uppercase tracking-widest font-medium mb-3">Pricing</p>
          <h2 className="text-4xl font-bold tracking-tight gradient-text mb-4">Scale More, Pay Less</h2>
          <p className="text-white/50 max-w-lg mx-auto">
            No hidden fees, no gimmicks — just the lowest cost per text in the industry.
          </p>
        </motion.div>

        {/* Savings Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="bg-surface border border-border rounded-3xl p-8 mb-10"
        >
          <h3 className="text-lg font-semibold text-white mb-2">Instantly Calculate Your Savings</h3>
          <p className="text-sm text-muted mb-8">See how your savings grow as you scale.</p>

          <div className="mb-6">
            <div className="flex justify-between mb-3">
              <span className="text-sm text-white/60">Monthly SMS Volume</span>
              <span className="text-sm font-semibold text-white">{smsVolume.toLocaleString()}</span>
            </div>
            <input
              type="range" min={1000} max={1000000} step={1000}
              value={smsVolume}
              onChange={(e) => setSmsVolume(Number(e.target.value))}
              className="w-full h-2 bg-border rounded-full appearance-none cursor-pointer accent-accent"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-accent/10 border border-accent/20 rounded-2xl p-5">
              <div className="text-xs text-accent uppercase tracking-wider mb-1 font-medium">PitchPrfct</div>
              <div className="text-2xl font-bold text-white">{fmt(pitchCost)}</div>
              <div className="text-xs text-muted mt-1">$0.007 per SMS</div>
            </div>
            <div className="bg-white/4 border border-border rounded-2xl p-5">
              <div className="text-xs text-muted uppercase tracking-wider mb-1 font-medium">Competitor Avg</div>
              <div className="text-2xl font-bold text-white/50 line-through">{fmt(competitorCost)}</div>
              <div className="text-xs text-muted mt-1">$0.030 per SMS</div>
            </div>
            <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-5">
              <div className="text-xs text-green-400 uppercase tracking-wider mb-1 font-medium">You Save</div>
              <div className="text-2xl font-bold text-green-400">{fmt(savings)}</div>
              <div className="text-xs text-muted mt-1">${perSmtSavings} per SMS</div>
            </div>
          </div>
        </motion.div>

        {/* Plan cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Starter */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="bg-surface border border-accent/40 rounded-2xl p-8 relative"
          >
            <div className="absolute top-4 right-4 bg-accent text-white text-xs font-medium px-3 py-1 rounded-full">Popular</div>
            <div className="text-3xl font-bold text-white mb-1">$99<span className="text-lg text-muted font-normal">/mo</span></div>
            <p className="text-sm text-muted mb-6">Everything to launch and grow your SMS campaigns.</p>
            {[
              "14-day free trial",
              "$0 setup fees for 10DLC",
              "1,000 free SMS credits",
              "Rates as low as $0.007/SMS",
              "Bulk + drip sending",
              "Automated workflows",
              "Smart filtering + tagging",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 mb-3">
                <Check size={14} className="text-accent flex-shrink-0" />
                <span className="text-sm text-white/70">{item}</span>
              </div>
            ))}
            <Button href="https://app.pitchprfct.com/app/register" className="w-full mt-4" size="lg">
              Start Free Trial <ArrowRight size={16} className="ml-2" />
            </Button>
          </motion.div>

          {/* Enterprise */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="bg-surface border border-border rounded-2xl p-8"
          >
            <div className="text-2xl font-bold text-white mb-1">Enterprise</div>
            <p className="text-sm text-muted mb-6">Custom pricing for high-volume teams and agencies.</p>
            {[
              "Everything in Starter",
              "Volume discounts",
              "Dedicated account manager",
              "Custom integrations",
              "SLA & uptime guarantees",
              "Priority 10DLC approval",
              "Whitelabel options",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 mb-3">
                <Check size={14} className="text-muted flex-shrink-0" />
                <span className="text-sm text-white/70">{item}</span>
              </div>
            ))}
            <Button variant="outline" href="#" className="w-full mt-4" size="lg">
              Book a Demo
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
