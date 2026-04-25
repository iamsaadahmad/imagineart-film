import { ArrowUpRight, Film } from 'lucide-react';

const NAV_LINKS = ['Features', 'Shot Types', 'Video', 'Process', 'Pricing'];

export default function Navbar() {
  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-8 lg:px-16 py-3 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="liquid-glass rounded-full w-12 h-12 flex items-center justify-center">
          <Film size={22} className="text-white" />
        </div>
      </div>

      {/* Center pill nav */}
      <div className="liquid-glass rounded-full px-1.5 py-1 hidden md:flex items-center gap-1">
        {NAV_LINKS.map((label) => (
          <a
            key={label}
            href="#"
            className="px-3 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors"
          >
            {label}
          </a>
        ))}
        <a
          href="#"
          className="bg-white text-black rounded-full px-3.5 py-1.5 text-sm font-semibold font-body inline-flex items-center gap-1 whitespace-nowrap"
        >
          Get Started
          <ArrowUpRight size={14} />
        </a>
      </div>

      {/* Spacer */}
      <div className="w-12 h-12" />
    </nav>
  );
}
