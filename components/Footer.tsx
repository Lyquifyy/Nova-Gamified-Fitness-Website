export default function Footer() {
  return (
    <footer className="bg-[#0A0A0B] border-t border-white/5 py-14 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left — Logo + tagline */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#E8A44A] text-xl leading-none">✦</span>
            <span className="font-[family-name:var(--font-bebas)] text-xl tracking-widest text-[#F7F4EF]">
              NOVA
            </span>
          </div>
          <p className="text-[#6B6B6B] text-sm leading-relaxed">
            Train like a hero.
          </p>
          <p className="text-[#6B6B6B] text-xs mt-2">Nova © 2025</p>
        </div>

        {/* Center — Links */}
        <div className="flex flex-col gap-3">
          <p className="text-[#F7F4EF]/30 text-xs tracking-widest uppercase mb-1">
            Pages
          </p>
          {["Features", "Pricing", "FAQ", "Blog"].map((link) => (
            <a
              key={link}
              href="#"
              className="text-[#6B6B6B] text-sm hover:text-[#F7F4EF] transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Right — Social + Legal */}
        <div className="flex flex-col gap-3">
          <p className="text-[#F7F4EF]/30 text-xs tracking-widest uppercase mb-1">
            Connect
          </p>
          {[
            { label: "Twitter / X", href: "#" },
            { label: "Discord", href: "#" },
            { label: "Instagram", href: "#" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#6B6B6B] text-sm hover:text-[#F7F4EF] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-4 mt-2">
            <a href="#" className="text-[#6B6B6B] text-xs hover:text-[#F7F4EF] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[#6B6B6B] text-xs hover:text-[#F7F4EF] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
