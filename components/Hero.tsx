"use client";

import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const statChips = [
  { label: "+120 XP", color: "text-[#E8A44A]", top: "10%", left: "-18%", delay: 0 },
  { label: "LVL 14", color: "text-[#F7F4EF]", top: "55%", right: "-22%", delay: 0.2 },
  { label: "IRON PATH", color: "text-[#E8A44A]", bottom: "12%", left: "-12%", delay: 0.4 },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0E0E0F] pt-20">
      {/* Animated radial background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="animate-radial-pulse absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_60%_50%,rgba(232,164,74,0.08)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_50%_50%,rgba(232,164,74,0.04)_0%,transparent_80%)]" />
        {/* Star particles (CSS-only) */}
        {[...Array(18)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#E8A44A]/30"
            style={{
              width: i % 3 === 0 ? "2px" : "1px",
              height: i % 3 === 0 ? "2px" : "1px",
              top: `${(i * 17 + 5) % 95}%`,
              left: `${(i * 23 + 3) % 95}%`,
              opacity: 0.3 + (i % 4) * 0.1,
              animation: `float ${3 + (i % 3)}s ease-in-out ${i * 0.3}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Left — Text */}
        <div>
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-[#E8A44A] text-sm tracking-[0.25em] uppercase mb-4"
          >
            The Fitness RPG
          </motion.p>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-[family-name:var(--font-bebas)] text-6xl md:text-8xl leading-none text-[#F7F4EF] mb-6"
          >
            Train Like
            <br />a Hero.
            <br />
            <span className="text-[#E8A44A]">Level Up</span>
            <br />
            Like One Too.
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-[#F7F4EF]/70 text-lg leading-relaxed max-w-md mb-8"
          >
            Nova turns your workouts into an RPG adventure. Build your character,
            unlock gear, and rise through the ranks — one rep at a time.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#early-access"
              className="px-7 py-3.5 rounded-full bg-[#E8A44A] text-[#0E0E0F] font-bold tracking-wide text-center hover:bg-[#E8A44A]/90 transition-colors"
            >
              Join the Waitlist — It&apos;s Free
            </a>
            <a
              href="#features"
              className="px-7 py-3.5 rounded-full border border-[#F7F4EF]/20 text-[#F7F4EF]/80 text-center hover:border-[#F7F4EF]/50 transition-colors"
            >
              See How It Works ↓
            </a>
          </motion.div>

          <motion.p
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-6 text-[#6B6B6B] text-sm"
          >
            Already joined by{" "}
            <span className="text-[#E8A44A] font-semibold">2,400+</span> early warriors.
          </motion.p>
        </div>

        {/* Right — Character Card Placeholder */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
          className="flex justify-center"
        >
          <div className="relative">
            {/* Floating stat chips */}
            {statChips.map((chip) => (
              <motion.div
                key={chip.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + chip.delay, duration: 0.4 }}
                className="animate-float absolute z-10"
                style={{
                  top: chip.top,
                  left: chip.left,
                  right: chip.right,
                  bottom: chip.bottom,
                  animationDelay: `${chip.delay}s`,
                }}
              >
                <span
                  className={`${chip.color} text-xs font-bold tracking-widest px-3 py-1.5 rounded-full bg-[#0E0E0F]/90 border border-[#E8A44A]/40 backdrop-blur-sm whitespace-nowrap`}
                >
                  {chip.label}
                </span>
              </motion.div>
            ))}

            {/* Character card */}
            <div className="animate-aura-glow w-64 h-80 rounded-2xl border border-[#E8A44A]/40 bg-[#14130F] flex flex-col items-center justify-center gap-3 p-6 relative overflow-hidden">
              {/* Background glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(232,164,74,0.12),transparent_70%)]" />

              {/* Pixel-art character placeholder */}
              <div className="relative z-10">
                <div className="w-24 h-24 rounded-lg border-2 border-[#E8A44A]/50 bg-[#0E0E0F] flex items-center justify-center mb-2">
                  {/* 8-bit warrior silhouette via CSS shapes */}
                  <div className="relative w-14 h-16">
                    {/* Head */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#E8A44A]/80 rounded-sm" />
                    {/* Body */}
                    <div className="absolute top-7 left-1/2 -translate-x-1/2 w-8 h-7 bg-[#E8A44A]/60 rounded-sm" />
                    {/* Arms */}
                    <div className="absolute top-8 left-0 w-3 h-5 bg-[#E8A44A]/50 rounded-sm" />
                    <div className="absolute top-8 right-0 w-3 h-5 bg-[#E8A44A]/50 rounded-sm" />
                    {/* Legs */}
                    <div className="absolute bottom-0 left-2 w-3 h-5 bg-[#E8A44A]/40 rounded-sm" />
                    <div className="absolute bottom-0 right-2 w-3 h-5 bg-[#E8A44A]/40 rounded-sm" />
                  </div>
                </div>
                <p className="text-center text-[#E8A44A] text-[10px] tracking-widest font-[family-name:var(--font-bebas)]">
                  ✦ Aura Active
                </p>
              </div>

              <div className="relative z-10 w-full text-center">
                <p className="font-[family-name:var(--font-bebas)] text-[#F7F4EF] text-xl tracking-widest">
                  HERO — LVL 22
                </p>
                <p className="text-[#E8A44A] text-xs tracking-widest">PATH: IRON</p>
              </div>

              {/* Stat bars */}
              <div className="relative z-10 w-full space-y-2">
                {[
                  { label: "STR", value: 74 },
                  { label: "END", value: 61 },
                  { label: "AGI", value: 42 },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center gap-2">
                    <span className="text-[#6B6B6B] text-[10px] w-6 font-semibold tracking-wider">
                      {stat.label}
                    </span>
                    <div className="flex-1 h-1.5 bg-[#1A1A1A] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#E8A44A] rounded-full"
                        style={{ width: `${stat.value}%` }}
                      />
                    </div>
                    <span className="text-[#6B6B6B] text-[10px] w-5 text-right">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Gear */}
              <div className="relative z-10 w-full border-t border-[#E8A44A]/10 pt-3 space-y-1">
                <p className="text-[#6B6B6B] text-[9px] tracking-widest uppercase">
                  Gear Equipped
                </p>
                <p className="text-[#F7F4EF]/70 text-[11px]">⚔ Iron Gauntlets</p>
                <p className="text-[#F7F4EF]/70 text-[11px]">🛡 Obsidian Vest</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
