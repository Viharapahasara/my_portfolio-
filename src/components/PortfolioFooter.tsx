import {ArrowUpRight, Download, Github, Mail, Phone} from 'lucide-react';
import {
  FOOTER_PEEKING_AVATAR_URL,
  HERO_CARDS,
  PROFILE,
  getSocialProfiles,
  type PortfolioSection,
} from '../data/portfolioData';
import {resolveDrivePdfUrl} from '../utils/driveMedia';

interface PortfolioFooterProps {
  currentSection: Exclude<PortfolioSection, 'home'>;
  onSelectSection: (section: PortfolioSection) => void;
  onOpenContact?: () => void;
  onOpenCv?: () => void;
}

const FOOTER_NAV_ITEMS: {id: PortfolioSection; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About Me'},
  {id: 'mobile-web', label: 'Mobile & Web Dev'},
  {id: 'uiux', label: 'UI & UX'},
  {id: 'ml', label: 'ML & Data'},
];

export function PortfolioFooter({
  currentSection,
  onSelectSection,
  onOpenContact,
}: PortfolioFooterProps) {
  const otherCards = HERO_CARDS.filter((c) => c.id !== currentSection);

  return (
    <div className="mt-16">
      {/* Bottom Quick-Navigation Bar (Above Footer) */}
      <section className="mx-auto max-w-[1280px] px-6 pb-12">
        <div className="mb-4 flex items-center justify-start">
          <button
            type="button"
            onClick={() => onSelectSection('home')}
            className="inline-flex items-center rounded-full bg-[#F26522] px-4 py-1.5 font-sans text-xs font-semibold tracking-tight text-white shadow-[0_6px_18px_rgba(242,101,34,0.3)] transition-colors duration-200 hover:bg-[#ff7332] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
          >
            Pick your card!
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {otherCards.map((card, index) => {
            const isWarmPrimary = index === 0;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectSection(card.id)}
                className={`group relative flex items-center justify-between overflow-hidden rounded-[16px] px-5 py-4 text-left transition-[transform,background-color] duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] ${
                  isWarmPrimary
                    ? 'bg-[linear-gradient(135deg,rgba(242,101,34,0.28)_0%,rgba(66,28,12,0.72)_48%,rgba(18,18,22,0.94)_100%)]'
                    : 'bg-[rgba(20,20,24,0.92)] hover:bg-[rgba(28,24,22,0.96)]'
                }`}
              >
                <div className="flex items-baseline gap-2.5">
                  <span
                    className={`font-meta text-xs font-medium tabular-nums ${
                      isWarmPrimary ? 'text-[#F26522]' : 'text-zinc-400'
                    }`}
                  >
                    {card.number}
                  </span>
                  <h3 className="font-sans text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-[#F26522] sm:text-xl">
                    {card.title}
                  </h3>
                </div>

                <span
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                    isWarmPrimary
                      ? 'bg-[#F26522]/20 text-white group-hover:bg-[#F26522]'
                      : 'bg-white/8 text-zinc-200 group-hover:bg-[#F26522] group-hover:text-white'
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Dark-to-Orange Gradient Footer */}
      <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#121212_0%,#24120A_38%,#8F3812_74%,#F26522_100%)]">
        <div className="relative mx-auto max-w-[1280px] px-5 pt-10 pb-8 sm:px-6 sm:pt-14 sm:pb-10 md:pt-16 md:pb-12">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-12">
            {/* Quote: Top-left on both mobile and desktop */}
            <div className="order-1 lg:col-span-5 lg:self-start">
              <p className="font-sans text-[22px] leading-[1.28] tracking-tight text-white sm:text-[27px] xl:text-[30px] lg:w-[620px] xl:w-[660px] max-w-none">
                <span className="block font-light text-white/95">
                  {PROFILE.footerQuoteLine1}
                </span>
                <span className="mt-0.5 block font-bold text-white">
                  {PROFILE.footerQuoteLine2}
                </span>
              </p>
            </div>

            {/* Navigation + Contact Pill Bar: Middle on mobile, full right column on desktop */}
            <div className="order-2 flex flex-col items-start gap-6 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:items-end lg:justify-between lg:gap-8 lg:pb-2">
              <nav
                aria-label="Footer Navigation"
                className="grid w-full grid-cols-2 gap-x-6 gap-y-2.5 sm:flex sm:flex-wrap sm:gap-x-6 lg:w-auto lg:flex-col lg:items-end lg:gap-2"
              >
                {FOOTER_NAV_ITEMS.map((nav) => {
                  const isActive = nav.id === currentSection;
                  return (
                    <button
                      key={nav.id}
                      type="button"
                      onClick={() => onSelectSection(nav.id)}
                      className={`text-left font-sans text-sm sm:text-base transition-colors lg:text-right ${
                        isActive
                          ? 'font-bold text-white underline decoration-[#F26522] decoration-2 underline-offset-4'
                          : 'font-medium text-white/80 hover:text-white'
                      }`}
                    >
                      {nav.label}
                    </button>
                  );
                })}
              </nav>

              {/* Contact Pill Bar: clean multi-item wrap on mobile, crisp single-line on desktop */}
              <div className="relative w-full pt-3 lg:w-fit lg:max-w-full lg:ml-auto">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="absolute right-3 top-0 z-10 rounded-full bg-[#121212] px-3 py-1 font-sans text-[11px] font-semibold tracking-tight text-white shadow-[0_4px_14px_rgba(0,0,0,0.35)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#1E1E22]"
                >
                  contact me!
                </button>

                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 rounded-[14px] bg-[#F4F4F5] px-4 py-3.5 text-[#121212] shadow-[0_14px_34px_rgba(0,0,0,0.28)] lg:flex-nowrap lg:justify-start lg:gap-3.5 lg:whitespace-nowrap lg:py-3 xl:gap-5 xl:px-5">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="me noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 font-sans text-xs font-semibold text-[#121212] transition-colors hover:text-[#F26522] lg:text-[11px] xl:text-xs"
                  >
                    <Github className="h-3.5 w-3.5 shrink-0" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="inline-flex shrink-0 items-center gap-1.5 font-sans text-xs font-semibold tabular-nums text-[#121212] transition-colors hover:text-[#F26522] lg:text-[11px] xl:text-xs"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    <span>{PROFILE.phone}</span>
                  </a>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex shrink-0 items-center gap-1.5 font-sans text-xs font-semibold text-[#121212] transition-colors hover:text-[#F26522] lg:text-[11px] xl:text-xs"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <span>{PROFILE.email}</span>
                  </a>

                  <a
                    href={resolveDrivePdfUrl(PROFILE.cvUrl)}
                    download={PROFILE.cvDownloadName}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#121212]/8 px-2.5 py-1 font-sans text-xs font-bold text-[#121212] transition-colors hover:bg-[#F26522] hover:text-white lg:text-[11px] xl:text-xs"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0" />
                    <span>Download CV</span>
                  </a>
                </div>

                {/* Verified Social Identity Links (crawlable for SEO / GEO / AEO) */}
                <div className="mt-3 flex flex-wrap items-center gap-2 lg:justify-end">
                  {getSocialProfiles()
                    .filter((s) => s.id !== 'github')
                    .map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel={social.id === 'whatsapp' ? 'noreferrer' : 'me noreferrer'}
                        className="inline-flex items-center gap-1 rounded-full bg-black/25 px-3 py-1 font-sans text-[11px] font-medium text-white/95 transition-colors hover:bg-[#121212] hover:text-white"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-80" />
                      </a>
                    ))}
                </div>
              </div>
            </div>

            {/* Copyright & location: Bottom beside peeking avatar across mobile, tablet, and desktop */}
            <div className="order-3 flex min-h-[86px] items-end pl-[144px] pt-4 sm:min-h-[108px] sm:pl-[185px] lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:min-h-[120px] lg:self-end lg:pt-0 xl:pl-[215px]">
              <p className="font-sans text-[11px] font-medium leading-relaxed tracking-normal text-white/95 xl:whitespace-nowrap drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
                © {PROFILE.year} {PROFILE.name}
                <span className="hidden sm:inline"> · </span>
                <br className="sm:hidden" />
                Based in {PROFILE.location}
              </p>
            </div>
          </div>

          {/* Bottom-left foreground peeking thumbs-up 3D character cutout */}
          <img
            src={FOOTER_PEEKING_AVATAR_URL}
            alt={`${PROFILE.name} peeking with thumbs up`}
            decoding="async"
            className="pointer-events-none select-none absolute bottom-0 left-3 w-[138px] sm:left-5 sm:w-[172px] lg:left-6 lg:w-[185px] xl:w-[210px] object-contain object-bottom drop-shadow-[0_-4px_14px_rgba(0,0,0,0.35)]"
          />
        </div>
      </footer>
    </div>
  );
}
