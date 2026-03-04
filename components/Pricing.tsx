"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "/ mo",
    features: [
      "Core workouts",
      "XP system",
      "1 path (Iron)",
      "Basic gear",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Nova Pro",
    price: "$X",
    period: "/ mo",
    features: [
      "All 4 paths",
      "Grand Trials access",
      "Full gear tree",
      "Guild features",
    ],
    cta: "Join Waitlist",
    highlighted: true,
  },
  {
    name: "Founding Warrior",
    price: "One-time $X",
    period: "",
    features: [
      "Lifetime Pro access",
      "Exclusive Founder gear set",
      "Priority support",
      "Locked-in launch pricing",
    ],
    cta: "Claim Founder Spot",
    highlighted: false,
  },
];

export default function Pricing() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    console.log("Waitlist signup:", email);
    setSubmitted(true);
  }

  return (
    <section id="pricing" className="bg-[#0E0E0F] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-[#E8A44A] text-sm tracking-[0.25em] uppercase mb-3">
            Early Access
          </p>
          <h2 className="font-[family-name:var(--font-bebas)] text-5xl md:text-6xl text-[#F7F4EF] leading-none">
            Be First. Train First.
            <br />
            <span className="text-[#E8A44A]">Level First.</span>
          </h2>
          <p className="text-[#6B6B6B] text-sm mt-3">
            Pricing TBD — placeholder until finalized.
          </p>
        </motion.div>

        {/* Tier cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`rounded-2xl p-7 border relative ${
                tier.highlighted
                  ? "border-[#E8A44A]/60 bg-[#14130F]"
                  : "border-white/5 bg-[#14130F]/50"
              }`}
              style={
                tier.highlighted
                  ? { boxShadow: "0 0 30px 4px rgba(232,164,74,0.08)" }
                  : {}
              }
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#E8A44A] rounded-full text-[#0E0E0F] text-xs font-bold tracking-wider">
                  MOST POPULAR
                </div>
              )}
              <h3 className="font-[family-name:var(--font-bebas)] text-2xl tracking-wider text-[#F7F4EF] mb-1">
                {tier.name}
              </h3>
              <p className="text-[#E8A44A] text-3xl font-bold mb-6">
                {tier.price}
                <span className="text-[#6B6B6B] text-base font-normal ml-1">
                  {tier.period}
                </span>
              </p>
              <ul className="space-y-3 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check size={14} className="text-[#E8A44A] mt-0.5 shrink-0" />
                    <span className="text-[#F7F4EF]/70 text-sm">{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#early-access"
                className={`block text-center py-3 rounded-full text-sm font-semibold tracking-wide transition-colors ${
                  tier.highlighted
                    ? "bg-[#E8A44A] text-[#0E0E0F] hover:bg-[#E8A44A]/90"
                    : "border border-[#F7F4EF]/20 text-[#F7F4EF]/70 hover:border-[#F7F4EF]/50"
                }`}
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Waitlist CTA */}
        <motion.div
          id="early-access"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="max-w-xl mx-auto text-center"
        >
          <h3 className="font-[family-name:var(--font-bebas)] text-3xl text-[#F7F4EF] mb-4">
            Join the waitlist today and get:
          </h3>
          <ul className="text-left space-y-2 mb-8 inline-block">
            {[
              "Early access before public launch",
              "Exclusive Founder's gear set (non-purchasable)",
              "Locked-in launch pricing",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="text-[#E8A44A] text-lg leading-none mt-0.5">✦</span>
                <span className="text-[#F7F4EF]/70 text-sm">{item}</span>
              </li>
            ))}
          </ul>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-4 px-6 rounded-2xl border border-[#E8A44A]/40 bg-[#14130F]"
            >
              <p className="text-[#E8A44A] font-[family-name:var(--font-bebas)] text-2xl tracking-wider">
                ✦ You&apos;re on the list, Warrior.
              </p>
              <p className="text-[#6B6B6B] text-sm mt-1">
                We&apos;ll reach out before launch. Stay ready.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-5 py-3.5 rounded-full bg-[#14130F] border border-white/10 text-[#F7F4EF] placeholder-[#6B6B6B] text-sm focus:outline-none focus:border-[#E8A44A]/50"
              />
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-[#E8A44A] text-[#0E0E0F] font-bold text-sm tracking-wide hover:bg-[#E8A44A]/90 transition-colors whitespace-nowrap"
              >
                Claim Your Spot
              </button>
            </form>
          )}

          {/* Social proof */}
          <div className="mt-10 border-t border-white/5 pt-8">
            <p className="text-[#F7F4EF]/50 text-sm italic leading-relaxed">
              &ldquo;Finally a fitness app that makes me actually want to show up.&rdquo;
            </p>
            <p className="text-[#6B6B6B] text-xs mt-2 tracking-widest">— Beta Tester</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
