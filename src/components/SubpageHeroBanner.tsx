import {
  BrainCircuit,
  Code2,
  Cpu,
  Github,
  Layers,
  LayoutGrid,
  Palette,
  Smartphone,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type {ReactNode} from 'react';
import {SUBPAGE_HERO_COPY, type PortfolioSection} from '../data/portfolioData';
import {CartoonHeadline} from './CartoonHeadline';

type SubpageSection = Exclude<PortfolioSection, 'home'>;

interface SubpageHeroConfig {
  labelBold: string;
  labelThin: string;
  giantTitle: string;
  cutoutImage: string;
  cutoutAlt: string;
  taglinePrefix: string;
  taglineHighlight: string;
  stats: string;
  stripTitle: string;
  icons: {name: string; icon: ReactNode}[];
}

const FlutterSvg = (
  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
    <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z" />
  </svg>
);

const DartSvg = (
  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
    <path d="M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895zm.679.679v11.787c.002.543.021 1.024.498 1.508L10.204 23h8.533v-4.263L4.784 4.784zm12.055-.678c-.899-.896-1.809-1.78-2.74-2.643-.302-.267-.567-.468-1.07-.462-.37.014-.87.195-.87.195L6.341 4.105l10.498.001z" />
  </svg>
);

const PythonSvg = (
  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
    <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85a1.045 1.045 0 1 1 0 2.09 1.045 1.045 0 0 1 0-2.09zm.378 22.15c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752H8.979v-.826h8.121s3.9.445 3.9-5.735c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H6.451s-3.24-.052-3.24 3.148v5.292S2.72 24 9.086 24zm3.206-1.85a1.045 1.045 0 1 1 0-2.09 1.045 1.045 0 0 1 0 2.09z" />
  </svg>
);

const HERO_ICONS: Record<SubpageSection, {name: string; icon: ReactNode}[]> = {
  about: [
    {name: 'Flutter', icon: FlutterSvg},
    {name: 'Python', icon: PythonSvg},
    {name: 'Web Dev', icon: <Code2 className="h-5 w-5" aria-hidden="true" />},
    {name: 'Machine Learning', icon: <BrainCircuit className="h-5 w-5" aria-hidden="true" />},
    {name: 'GitHub', icon: <Github className="h-5 w-5" aria-hidden="true" />},
  ],
  'mobile-web': [
    {name: 'Flutter', icon: FlutterSvg},
    {name: 'Dart', icon: DartSvg},
    {name: 'HTML / CSS / JS', icon: <Code2 className="h-5 w-5" aria-hidden="true" />},
    {name: 'Python', icon: PythonSvg},
    {name: 'GitHub', icon: <Github className="h-5 w-5" aria-hidden="true" />},
  ],
  uiux: [
    {name: 'Design Systems', icon: <Palette className="h-5 w-5" aria-hidden="true" />},
    {name: 'Wireframing', icon: <LayoutGrid className="h-5 w-5" aria-hidden="true" />},
    {name: 'Mobile UI', icon: <Smartphone className="h-5 w-5" aria-hidden="true" />},
    {name: 'Component Layers', icon: <Layers className="h-5 w-5" aria-hidden="true" />},
    {name: 'Motion UX', icon: <Sparkles className="h-5 w-5" aria-hidden="true" />},
  ],
  ml: [
    {name: 'Python', icon: PythonSvg},
    {name: 'Scikit-Learn', icon: <BrainCircuit className="h-5 w-5" aria-hidden="true" />},
    {name: 'NumPy & Pandas', icon: <Cpu className="h-5 w-5" aria-hidden="true" />},
    {name: 'Google Colab', icon: <Terminal className="h-5 w-5" aria-hidden="true" />},
    {name: 'GitHub', icon: <Github className="h-5 w-5" aria-hidden="true" />},
  ],
};

export function SubpageHeroBanner({section}: {section: SubpageSection}) {
  const cfg: SubpageHeroConfig = {
    ...SUBPAGE_HERO_COPY[section],
    icons: HERO_ICONS[section],
  };

  return (
    <section
      className="relative w-full overflow-hidden rounded-[22px] sm:rounded-[28px] shadow-[0_18px_48px_rgba(0,0,0,0.65)]"
      style={{
        background: 'radial-gradient(circle at 50% 45%, #1A120D 0%, #0D0D0D 75%)',
      }}
    >
      {/* Subtle top specular glass rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent z-30"
      />

      {/* Upper Stage */}
      <div className="relative flex flex-col justify-between sm:min-h-[430px] md:min-h-[470px] sm:px-10 sm:pt-9">
        {/* Top-left Two-Tone Category Title */}
        <div className="relative z-30 flex items-center gap-1.5 px-5 pt-6 font-sans text-base tracking-tight sm:px-0 sm:pt-0 sm:text-lg">
          <span className="font-bold text-white">{cfg.labelBold}</span>
          <span className="font-light text-[#F26522]">{cfg.labelThin}</span>
        </div>

        {/* Visual Stage: Contained character+display stage on mobile, full-height layered stage on sm+ */}
        <div className="relative mt-2 h-[245px] w-full overflow-hidden sm:static sm:my-auto sm:mt-0 sm:h-auto sm:overflow-visible">
          {/* Giant Background Display Text spanning full width behind character head/shoulders */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none relative z-10 flex h-full items-start justify-center px-3 pt-2 sm:h-auto sm:items-center sm:px-0 sm:py-2"
          >
            <CartoonHeadline
              text={cfg.giantTitle}
              as="h1"
              className={`font-hero w-full text-center uppercase tracking-tight leading-[0.88] ${
                cfg.giantTitle.length > 9
                  ? 'text-[clamp(2.45rem,11.5vw,8.25rem)] sm:text-[clamp(2.9rem,10.2vw,8.25rem)]'
                  : 'text-[clamp(2.8rem,13.5vw,9.25rem)] sm:text-[clamp(3.35rem,11.8vw,9.25rem)]'
              }`}
              gradientClassName="bg-gradient-to-b from-[#FF9D6E] via-[#F26522] to-[#7A3412]"
              staggerDelay={0.04}
            />
          </div>

          {/* Foreground Center: Transparent PNG 3D Character Cutout overlapping giant text */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[88%] justify-center overflow-hidden">
            <img
              src={cfg.cutoutImage}
              alt={cfg.cutoutAlt}
              referrerPolicy="no-referrer"
              decoding="async"
              fetchPriority="high"
              className="h-full w-auto max-w-none object-contain object-bottom sm:translate-x-16 md:translate-x-0 drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)]"
            />
          </div>
        </div>

        {/* Bottom-left Content (Clean full-width band on mobile; overlaid bottom-left on sm+) */}
        <div className="relative z-30 bg-[#121215]/95 px-5 py-4 sm:max-w-xs sm:bg-transparent sm:px-0 sm:py-0 sm:pb-8">
          <p className="font-sans text-lg font-bold leading-snug text-white sm:text-2xl">
            {cfg.taglinePrefix}
            <span className="text-[#F26522]">{cfg.taglineHighlight}</span>
          </p>
          <p className="mt-1.5 font-meta text-[10px] font-medium text-zinc-400 sm:mt-2 sm:text-[11px]">
            {cfg.stats}
          </p>
        </div>
      </div>

      {/* Bottom Strip: Solid Burnt-Orange Bar (#F26522) */}
      <div className="relative z-30 flex items-center justify-between gap-3 bg-[#F26522] px-5 py-3.5 sm:px-10">
        <span className="font-sans text-sm font-bold text-[#0D0D0D] whitespace-nowrap sm:text-base">
          {cfg.stripTitle}
        </span>

        <div className="flex items-center gap-4 text-white sm:gap-6">
          {cfg.icons.map((item) => (
            <span
              key={item.name}
              title={item.name}
              aria-label={item.name}
              className="inline-flex items-center justify-center opacity-95 transition-transform duration-150 hover:scale-110"
            >
              {item.icon}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
