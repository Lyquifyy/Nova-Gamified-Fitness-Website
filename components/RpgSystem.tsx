"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "STR", value: 74 },
  { label: "END", value: 61 },
  { label: "AGI", value: 42 },
];

const subPoints = [
  "Equipment unlocks tied to milestone achievements",
  "Visual aura system that reflects your current level tier",
  "Four distinct paths — each with unique stat emphasis and lore",
];

export default function RpgSystem() {
  return (
    <section
      id="how-it-works"
      className="bg-[#0E0E0F] py-24 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Left — Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#E8A44A] text-sm tracking-[0.25em] uppercase mb-3">
            Your Character
          </p>
          <h2 className="font-[family-name:var(--font-bebas)] text-5xl md:text-6xl text-[#F7F4EF] leading-none mb-8">
            Build a Fighter That
            <br />
            <span className="text-[#E8A44A]">Reflects Your Grind</span>
          </h2>

          <div className="space-y-3 mb-10">
            {[
              "Every workout shapes your character.",
              "Log a PR and watch your avatar grow stronger.",
              "Equip gear earned from real effort, not paywalls.",
            ].map((line) => (
              <p key={line} className="text-[#F7F4EF]/70 text-base leading-relaxed">
                {line}
              </p>
            ))}
            <p className="text-[#F7F4EF] font-semibold pt-2">
              Your stats are earned. Your look is yours.
            </p>
          </div>

          <ul className="space-y-3">
            {subPoints.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="text-[#E8A44A] mt-0.5 text-lg leading-none">✦</span>
                <span className="text-[#F7F4EF]/60 text-sm leading-relaxed">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right — Character Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex justify-center"
        >
          <div
            className="w-72 rounded-2xl border border-[#E8A44A]/30 bg-[#14130F] p-7 relative overflow-hidden"
            style={{ boxShadow: "0 0 40px 8px rgba(232,164,74,0.1)" }}
          >
            {/* Inner glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(232,164,74,0.08),transparent_65%)] pointer-events-none" />

            {/* Character illustration slot */}
            <div className="relative z-10 flex flex-col items-center mb-5">
              <div className="w-28 h-28 rounded-xl border-2 border-[#E8A44A]/40 bg-[#0E0E0F] flex items-center justify-center mb-3 animate-aura-glow">
                <div className="relative w-16 h-18">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-7 bg-[#E8A44A]/80 rounded-sm" />
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 w-10 h-8 bg-[#E8A44A]/60 rounded-sm" />
                  <div className="absolute top-9 left-0 w-3 h-6 bg-[#E8A44A]/50 rounded-sm" />
                  <div className="absolute top-9 right-0 w-3 h-6 bg-[#E8A44A]/50 rounded-sm" />
                  <div className="absolute bottom-0 left-2 w-3 h-5 bg-[#E8A44A]/40 rounded-sm" />
                  <div className="absolute bottom-0 right-2 w-3 h-5 bg-[#E8A44A]/40 rounded-sm" />
                </div>
              </div>
              <p className="text-[#E8A44A] text-[9px] tracking-widest">✦ Aura Glow Effect</p>
            </div>

            {/* Name / level */}
            <div className="relative z-10 text-center mb-5">
              <p className="font-[family-name:var(--font-bebas)] text-2xl tracking-widest text-[#F7F4EF]">
                HERO — LVL 22
              </p>
              <p className="text-[#E8A44A] text-xs tracking-widest">PATH: IRON</p>
            </div>

            {/* Stats */}
            <div className="relative z-10 space-y-2.5 mb-5">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <span className="text-[#6B6B6B] text-xs w-7 font-semibold tracking-wider">
                    {stat.label}
                  </span>
                  <div className="flex-1 h-2 bg-[#1A1A1A] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${stat.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                      className="h-full bg-[#E8A44A] rounded-full"
                    />
                  </div>
                  <span className="text-[#6B6B6B] text-xs w-6 text-right">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Gear */}
            <div className="relative z-10 border-t border-[#E8A44A]/10 pt-4 space-y-1.5">
              <p className="text-[#6B6B6B] text-[9px] tracking-widest uppercase mb-2">
                Gear Equipped
              </p>
              <p className="text-[#F7F4EF]/70 text-sm">⚔ Iron Gauntlets</p>
              <p className="text-[#F7F4EF]/70 text-sm">🛡 Obsidian Vest</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
