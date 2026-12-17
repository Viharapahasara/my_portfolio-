import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {PROFILE, type PortfolioSection} from '../data/portfolioData';

interface TopNavProps {
  activeSection: PortfolioSection;
  onNavigate: (section: PortfolioSection) => void;
  onOpenContact: () => void;
}

const NAV_ITEMS: {id: PortfolioSection; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About Me'},
  {id: 'mobile-web', label: 'Mobile & Web Dev'},
  {id: 'uiux', label: 'UI & UX'},
  {id: 'ml', label: 'ML & Data'},
];

export function TopNav({activeSection, onNavigate, onOpenContact}: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id: PortfolioSection) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#09090B]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Single-line brand mark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="inline-flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5722] rounded-xl"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-xl bg-[#1A1A1A] shadow-[0_4px_12px_rgba(255,87,34,0.3)] transition-transform duration-200 group-hover:scale-105 shrink-0">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              referrerPolicy="no-referrer"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="font-display text-sm sm:text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0">
            {PROFILE.name}
          </span>
        </button>

        {/* Zone 2: Pill Nav Rail */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-full bg-white/[0.04] p-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`rounded-full px-4 py-1.5 font-meta text-[11px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5722] ${
                  isActive
                    ? 'bg-[#FF5722] text-white shadow-[0_4px_14px_rgba(255,87,34,0.4)]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-white/[0.06] px-4 py-2 text-xs font-semibold text-zinc-100 transition-colors duration-150 hover:bg-[#FF5722] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Contact Me
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-xl bg-white/[0.06] p-2 text-zinc-200 hover:bg-white/10"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#111114]/98 px-6 py-4 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`block w-full text-left rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-[#FF5722] text-white' : 'text-zinc-300 hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenContact();
            }}
            className="mt-2 w-full rounded-xl bg-[#FF5722] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#e64a19]"
          >
            Contact Me
          </button>
        </div>
      )}
    </header>
  );
}
