"use client";

import { motion } from "framer-motion";
import { Sword, Star, Shield, Crown, Users, Flame } from "lucide-react";

const features = [
  {
    Icon: Sword,
    title: "Workout Paths",
    description:
      "Choose Iron, Wind, Stone, or Mind — each path shapes your character differently.",
  },
  {
    Icon: Star,
    title: "XP & Leveling",
    description:
      "Every set logged earns XP. Every level unlocked reveals new gear and abilities.",
  },
  {
    Icon: Shield,
    title: "Anti-Cheat Engine",
    description:
      "Nova validates your effort. Only real reps count toward your legend.",
  },
  {
    Icon: Crown,
    title: "Grand Trials",
    description:
      "Compete in weekly events. Climb leaderboards. Earn exclusive rewards.",
  },
  {
    Icon: Users,
    title: "Guilds & Social",
    description:
      "Train alongside friends. Share progress. Build a crew that holds you accountable.",
  },
  {
    Icon: Flame,
    title: "Skill Tree Roadmap",
    description:
      "Chart your path forward. Unlock milestones that reflect your actual growth.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-[#F7F4EF] py-24 px-6">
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
            Why Nova
          </p>
          <h2 className="font-[family-name:var(--font-bebas)] text-5xl md:text-6xl text-[#1A1A1A] leading-none">
            Your Fitness. Gamified.
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-white rounded-xl p-7 border border-[#1A1A1A]/5 hover:border-[#E8A44A]/40 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#E8A44A]/10 flex items-center justify-center mb-5 group-hover:bg-[#E8A44A]/20 transition-colors">
                <feature.Icon
                  className="text-[#E8A44A]"
                  size={20}
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="font-[family-name:var(--font-bebas)] text-xl tracking-wider text-[#1A1A1A] mb-2">
                {feature.title}
              </h3>
              <p className="text-[#6B6B6B] text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
