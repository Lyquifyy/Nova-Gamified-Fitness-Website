"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-[#0E0E0F]/80 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="text-[#E8A44A] text-2xl leading-none">✦</span>
          <span
            className="font-[family-name:var(--font-bebas)] text-2xl tracking-widest text-[#F7F4EF]"
          >
            NOVA
          </span>
        </a>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {["Features", "How It Works", "Pricing"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm text-[#F7F4EF]/70 hover:text-[#F7F4EF] transition-colors tracking-wide"
            >
              {link}
            </a>
          ))}
          <a
            href="#early-access"
            className="px-5 py-2 rounded-full bg-[#E8A44A] text-[#0E0E0F] text-sm font-semibold tracking-wide hover:bg-[#E8A44A]/90 transition-colors"
          >
            Get Early Access
          </a>
        </div>

        {/* Mobile CTA */}
        <a
          href="#early-access"
          className="md:hidden px-4 py-2 rounded-full bg-[#E8A44A] text-[#0E0E0F] text-sm font-semibold"
        >
          Join
        </a>
      </div>
    </motion.nav>
  );
}
