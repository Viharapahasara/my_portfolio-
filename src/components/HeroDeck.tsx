import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Github,
  Layers,
  Mail,
  Phone,
  Smartphone,
  Terminal,
} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {useState} from 'react';
import {HERO_CARDS, HERO_META, PROFILE, type PortfolioSection} from '../data/portfolioData';
import {CartoonHeadline} from './CartoonHeadline';

const TECH_MARQUEE_ICONS = [
  {
    name: 'Flutter',
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z" />
      </svg>
    ),
  },
  {
    name: 'Dart',
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895zm.679.679v11.787c.002.543.021 1.024.498 1.508L10.204 23h8.533v-4.263L4.784 4.784zm12.055-.678c-.899-.896-1.809-1.78-2.74-2.643-.302-.267-.567-.468-1.07-.462-.37.014-.87.195-.87.195L6.341 4.105l10.498.001z" />
      </svg>
    ),
  },
  {
    name: 'Python',
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85a1.045 1.045 0 1 1 0 2.09 1.045 1.045 0 0 1 0-2.09zm.378 22.15c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752H8.979v-.826h8.121s3.9.445 3.9-5.735c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H6.451s-3.24-.052-3.24 3.148v5.292S2.72 24 9.086 24zm3.206-1.85a1.045 1.045 0 1 1 0-2.09 1.045 1.045 0 0 1 0 2.09z" />
      </svg>
    ),
  },
  {name: 'Mobile Development', svg: <Smartphone className="h-4 w-4" aria-hidden="true" />},
  {name: 'Hive NoSQL', svg: <Database className="h-4 w-4" aria-hidden="true" />},
  {name: 'HTML / CSS / JS', svg: <Code2 className="h-4 w-4" aria-hidden="true" />},
  {name: 'Machine Learning', svg: <BrainCircuit className="h-4 w-4" aria-hidden="true" />},
  {name: 'Scikit-Learn & NumPy', svg: <Cpu className="h-4 w-4" aria-hidden="true" />},
  {name: 'Git', svg: <GitBranch className="h-4 w-4" aria-hidden="true" />},
  {name: 'GitHub', svg: <Github className="h-4 w-4" aria-hidden="true" />},
  {name: 'Google Colab & CLI', svg: <Terminal className="h-4 w-4" aria-hidden="true" />},
  {name: 'UI Architecture', svg: <Layers className="h-4 w-4" aria-hidden="true" />},
];

interface HeroDeckProps {
  onSelectSection: (section: Exclude<PortfolioSection, 'home'>) => void;
  onOpenContact: () => void;
  onOpenCv: () => void;
  startupAnimate?: boolean;
}

export function HeroDeck({
  onSelectSection,
  onOpenContact,
  onOpenCv,
  startupAnimate = false,
}: HeroDeckProps) {
  const [deckSpread, setDeckSpread] = useState(false);
  const prefersReduced = useReducedMotion();
  const shouldChoreograph = startupAnimate && !prefersReduced;

  return (
    <div className="relative overflow-hidden bg-transparent">
      {/* Warm ambient studio glow behind the container (soft radial-gradient without blur pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 h-[500px] w-[1080px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(242,101,34,0.14),rgba(90,46,20,0.06)_48%,transparent_74%)]"
      />

      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 pt-8 pb-6">
        {/* Main Dark Rounded Glass Container */}
        <motion.div
          initial={shouldChoreograph ? {opacity: 0, y: 24, scale: 0.96} : false}
          animate={{opacity: 1, y: 0, scale: 1}}
          transition={{duration: 0.56, ease: [0.16, 1, 0.3, 1]}}
          className="relative rounded-[28px] bg-[#141417]/92 px-6 py-7 sm:px-10 sm:py-9 shadow-[0_20px_56px_rgba(0,0,0,0.65)] overflow-hidden"
        >
          {/* Subtle top specular edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />

          {/* Top Editorial Hairline Row */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:flex-nowrap sm:gap-4 font-meta text-[10px] sm:text-[11px] font-medium text-zinc-400">
            <span className="whitespace-nowrap">{HERO_META.topLabel}</span>
            <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
            <span className="w-full sm:w-auto whitespace-nowrap text-zinc-300">{PROFILE.role}</span>
          </div>

          {/* Giant Display Heading: Bagel Fat One with Solid White & Cartoon Spring Entrance */}
          <div className="relative mt-3 flex flex-nowrap items-start justify-between gap-2 sm:gap-3">
            <CartoonHeadline
              text={HERO_META.headline}
              as="h1"
              useGradient={false}
              className="whitespace-nowrap font-hero tracking-wide leading-[0.92] text-[clamp(2rem,9.2vw,7.6rem)] sm:text-[clamp(3.15rem,10.2vw,7.6rem)] text-[#F4F4F5] select-none"
            />
            <span className="mt-1 sm:mt-2 shrink-0 inline-flex items-center rounded-full bg-[#F26522] px-2.5 py-0.5 sm:px-3.5 sm:py-1 font-meta text-[10px] sm:text-xs font-bold text-white shadow-[0_6px_18px_rgba(242,101,34,0.4)] tabular-nums">
              {PROFILE.year}
            </span>
          </div>

          {/* Sub-headline Details Strip */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 pb-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="font-sans text-base sm:text-lg font-light text-zinc-300">
                {PROFILE.firstName}{' '}
                <strong className="font-bold text-white">{PROFILE.lastName}</strong>
              </span>
              <span aria-hidden="true" className="hidden sm:inline h-3.5 w-px bg-white/15" />
              <span className="hidden sm:inline font-meta text-[11px] font-medium text-zinc-400">
                {HERO_META.disciplinesLine}
              </span>
            </div>

            <div className="flex items-center gap-4 font-meta text-[11px] font-medium text-zinc-400">
              <span>{PROFILE.location}</span>
            </div>
          </div>

          {/* Top Bar Above Cards: Orange pill ("Pick your card!") + "HOVER TO REVEAL" */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setDeckSpread((v) => !v)}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-5 py-2 font-sans text-xs sm:text-sm font-bold text-white shadow-[0_8px_24px_rgba(242,101,34,0.4)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{deckSpread ? 'Fan Cards' : HERO_META.actionPill}</span>
              </button>
            </div>

            <span aria-hidden="true" className="hidden sm:block h-px flex-1 bg-white/10" />

            <span className="font-meta text-[11px] font-medium text-zinc-400 whitespace-nowrap shrink-0">
              {HERO_META.hoverHint}
            </span>
          </div>

          {/* 4 Vertical Fanned Frosted Glass Cards */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 items-center py-4">
            {HERO_CARDS.map((card, idx) => {
              const isAmber = card.variant === 'amber';

              return (
                <motion.div
                  key={card.id}
                  initial={
                    shouldChoreograph
                      ? {opacity: 0, y: 54, scale: 0.86, rotate: card.tilt * -1.4}
                      : false
                  }
                  animate={{opacity: 1, y: 0, scale: 1, rotate: 0}}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 20,
                    mass: 0.85,
                    delay: shouldChoreograph ? 0.16 + idx * 0.085 : 0,
                  }}
                  className="relative group/wrap"
                >
                  {/* Ambient colored glow behind each translucent glass card (pure radial gradient, no expensive blur filter) */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-4 rounded-[36px] transition-opacity duration-200 opacity-65 group-hover/wrap:opacity-100 ${
                      isAmber
                        ? 'bg-[radial-gradient(circle_at_50%_68%,rgba(242,101,34,0.34),rgba(242,101,34,0.10)_52%,transparent_76%)]'
                        : 'bg-[radial-gradient(circle_at_50%_68%,rgba(255,255,255,0.16),rgba(255,255,255,0.04)_52%,transparent_76%)]'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => onSelectSection(card.id)}
                    style={
                      {
                        '--card-tilt': deckSpread ? '0deg' : `${card.tilt}deg`,
                      } as React.CSSProperties
                    }
                    className="portfolio-glass-card group relative z-10 flex flex-col justify-between text-left aspect-[3/4] w-full rounded-[24px] overflow-hidden hover:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
                  >
                    {/* Faint diagonal glossy sheen overlay across top corner */}
                    <div
                      aria-hidden="true"
                      className="portfolio-glass-sheen pointer-events-none absolute inset-0 z-20"
                    />

                    {/* Cartoon glossy glass glint sweep on hover */}
                    <div
                      aria-hidden="true"
                      className="cartoon-glint-layer pointer-events-none absolute inset-y-0 left-0 w-[55%] z-20"
                    />

                    {/* Subtle inner tinted backdrop glow visible through frosted surface */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 z-0 ${
                        isAmber
                          ? 'bg-[radial-gradient(circle_at_50%_85%,rgba(242,101,34,0.24),transparent_68%)]'
                          : 'bg-[radial-gradient(circle_at_50%_85%,rgba(255,255,255,0.12),transparent_68%)]'
                      }`}
                    />

                    {/* Top-left: Bold stacked 2-line display title + Top-right: muted index number */}
                    <div className="relative z-20 flex items-start justify-between gap-2 p-5 w-full">
                      <h2 className="font-sans text-[23px] sm:text-[25px] font-bold leading-[1.02] tracking-tight">
                        <span
                          className={`block ${
                            card.splitColor ? 'text-[#F26522]' : 'text-white'
                          }`}
                        >
                          {card.titleLines[0]}
                        </span>
                        <span className="block text-white">{card.titleLines[1]}</span>
                      </h2>

                      <span className="font-meta text-[11px] font-semibold text-white/60 tabular-nums pt-1">
                        {card.number}
                      </span>
                    </div>

                    {/* Bottom-center: 3D cartoon character portrait seamlessly blended without any hard top strip */}
                    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.4)_16%,black_36%,black_100%)]">
                      <img
                        src={card.cardImage}
                        alt={`${PROFILE.name} — ${card.title}`}
                        referrerPolicy="no-referrer"
                        decoding="async"
                        fetchPriority="high"
                        className="h-full w-full object-cover object-[50%_18%] opacity-95 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                      {/* Smooth bottom gradient fade */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                      />
                    </div>

                    {/* Hover Effect: Dark frosted pill bar at bottom center */}
                    <div className="relative z-20 p-3.5 w-full mt-auto">
                      <div className="portfolio-glass-pill flex items-center justify-between gap-2 rounded-full pl-4 pr-1.5 py-1.5 opacity-95 sm:opacity-0 sm:translate-y-2 transition-[transform,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
                        <span className="font-meta text-[10px] font-semibold text-white truncate">
                          {card.hoverPill}
                        </span>
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F26522] text-white shrink-0 transition-transform duration-200 group-hover:scale-105">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Bottom Glass Strip */}
      <motion.section
        initial={shouldChoreograph ? {opacity: 0, y: 22} : false}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.5, delay: shouldChoreograph ? 0.42 : 0, ease: [0.16, 1, 0.3, 1]}}
        className="mx-auto max-w-[1280px] px-4 sm:px-6 pb-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
          <div className="lg:col-span-6 glass-pill rounded-2xl px-4 py-3 overflow-hidden">
            <div className="animate-marquee flex items-center gap-7 text-zinc-400">
              {[...TECH_MARQUEE_ICONS, ...TECH_MARQUEE_ICONS].map((item, idx) => (
                <span
                  key={idx}
                  title={item.name}
                  aria-label={item.name}
                  className="inline-flex items-center justify-center transition-colors duration-200 hover:text-[#F26522]"
                >
                  {item.svg}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 glass-pill rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-sans text-xs font-medium text-zinc-300">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="me noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Github className="h-3.5 w-3.5 text-[#F26522]" />
                <span>@{PROFILE.githubHandle.replace(/^github\.com\//, '')}</span>
              </a>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#F26522]" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/8 px-3 py-1.5 font-sans text-xs font-medium text-zinc-200 hover:bg-white/15 transition-colors whitespace-nowrap"
              >
                <FileText className="h-3.5 w-3.5" />
                CV
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F26522] to-[#EA580C] px-4 py-1.5 font-sans text-xs font-bold text-white shadow-[0_4px_14px_rgba(242,101,34,0.35)] hover:brightness-110 transition-[filter,transform] whitespace-nowrap"
              >
                <Mail className="h-3.5 w-3.5" />
                Contact me
              </button>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
