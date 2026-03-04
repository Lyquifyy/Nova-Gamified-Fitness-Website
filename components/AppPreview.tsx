"use client";

import { motion } from "framer-motion";

const screens = [
  { label: "Home Dashboard",  sub: "XP bar · Daily quest · Character preview", rotate: -10, liftY: 0,   zIndex: 1 },
  { label: "Workout Logger",  sub: "Live XP counter · Set tracker",             rotate: -4,  liftY: -30, zIndex: 2 },
  { label: "Skill Tree",      sub: "Locked / unlocked nodes · Milestones",      rotate: 0,   liftY: -50, zIndex: 5 },
  { label: "Character Screen",sub: "Gear loadout · Stats · Aura",               rotate: 4,   liftY: -30, zIndex: 2 },
  { label: "Leaderboard",     sub: "Weekly rankings · Event progress",           rotate: 10,  liftY: 0,   zIndex: 1 },
];

function PhoneFrame({ isCenter }: { isCenter: boolean }) {
  return (
    <div
      className="w-[130px] rounded-[22px] border-2 border-[#1A1A1A]/15 bg-white overflow-hidden"
      style={{
        height: "270px",
        boxShadow: isCenter
          ? "0 24px 64px rgba(0,0,0,0.22), 0 4px 20px rgba(0,0,0,0.1)"
          : "0 8px 28px rgba(0,0,0,0.12)",
      }}
    >
      {/* Notch */}
      <div className="w-full h-6 bg-[#0E0E0F] flex items-center justify-center">
        <div className="w-10 h-1.5 bg-[#2a2a2a] rounded-full" />
      </div>
      {/* Screen */}
      <div className="h-[calc(100%-24px)] p-2.5 bg-[#0E0E0F]">
        <div className="w-full h-full rounded-lg bg-[#14130F] border border-[#E8A44A]/10 flex flex-col items-center justify-center gap-2.5 p-3">
          <div className="w-7 h-7 rounded bg-[#E8A44A]/20 border border-[#E8A44A]/30 flex items-center justify-center">
            <span className="text-[#E8A44A] text-xs">✦</span>
          </div>
          <div className="w-full space-y-2">
            <div className="h-1.5 bg-[#E8A44A]/50 rounded-full w-3/4 mx-auto" />
            <div className="h-1.5 bg-[#F7F4EF]/10 rounded-full w-full" />
            <div className="h-1.5 bg-[#F7F4EF]/8 rounded-full w-5/6 mx-auto" />
            <div className="h-1.5 bg-[#F7F4EF]/6 rounded-full w-2/3 mx-auto" />
            <div className="h-1.5 bg-[#F7F4EF]/4 rounded-full w-1/2 mx-auto" />
          </div>
          {isCenter && (
            <div className="w-full flex gap-1.5 mt-1">
              <div className="flex-1 h-5 rounded bg-[#E8A44A]/15 border border-[#E8A44A]/20" />
              <div className="flex-1 h-5 rounded bg-[#E8A44A]/10 border border-[#E8A44A]/10" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AppPreview() {
  return (
    <section className="bg-[#F7F4EF] py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-[#E8A44A] text-sm tracking-[0.25em] uppercase mb-3">
            The App
          </p>
          <h2 className="font-[family-name:var(--font-bebas)] text-5xl md:text-6xl text-[#1A1A1A] leading-none">
            Everything You Need.
            <br />
            Nothing You Don&apos;t.
          </h2>
        </motion.div>

        {/* Phone row */}
        <div className="flex items-end justify-center gap-3 md:gap-5 pb-12">
          {screens.map((screen, i) => (
            // Motion wrapper: entrance animation only (no transform here)
            <motion.div
              key={screen.label}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              className="flex-shrink-0 flex flex-col items-center"
              style={{ zIndex: screen.zIndex }}
            >
              {/* Visual transform wrapper — isolated from motion y */}
              <div
                style={{
                  transform: `rotate(${screen.rotate}deg) translateY(${screen.liftY}px)`,
                }}
              >
                <PhoneFrame isCenter={i === 2} />
                <div className="mt-3 text-center px-1">
                  <p className="text-[#1A1A1A] text-[11px] font-semibold tracking-wider leading-tight">
                    {screen.label}
                  </p>
                  <p className="text-[#6B6B6B] text-[9px] leading-tight mt-0.5">
                    {screen.sub}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
