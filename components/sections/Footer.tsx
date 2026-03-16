"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

const links = {
  Product: ["Features", "AI Copilot", "Pricing", "Changelog"],
  Company: ["About", "Blog", "Careers", "Press"],
  Legal: ["Terms & Conditions", "Privacy Policy", "TCPA Compliance"],
};

export default function Footer() {
  return (
    <footer className="border-t border-border/40 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-accent/10 via-accent-2/10 to-accent/10 border border-accent/20 rounded-3xl p-12 text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight gradient-text mb-4">
            Ready to close more deals with SMS?
          </h2>
          <p className="text-white/50 mb-8">Start your 14-day free trial. No credit card required.</p>
          <Button size="lg" href="https://app.pitchprfct.com/app/register">
            Start Free Trial <ArrowRight size={16} className="ml-2" />
          </Button>
        </motion.div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="font-bold text-xl mb-4">Pitch<span className="text-accent">Prfct</span></div>
            <p className="text-xs text-muted leading-relaxed">Automated SMS marketing at unbeatable prices.</p>
            <p className="text-xs text-muted mt-4">390 NE 191st St STE 8735<br />Miami, FL 33179</p>
          </div>
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <div className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-4">{group}</div>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-white/40 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border/40 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">© 2025 PitchPrfct, Inc. All rights reserved.</p>
          <p className="text-xs text-muted">
            <a href="mailto:info@pitchprfct.com" className="hover:text-white transition-colors">info@pitchprfct.com</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
