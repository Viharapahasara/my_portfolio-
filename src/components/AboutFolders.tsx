import {
  Award,
  Briefcase,
  ChevronRight,
  FileText,
  FolderOpen,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  ABOUT_WORKFLOW_CARD,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_GROUPS,
} from '../data/portfolioData';
import {CartoonHeadline} from './CartoonHeadline';

type FolderId = 'bio' | 'experience' | 'education' | 'skills';
type StagePhase = 'grid' | 'grid-exiting' | 'entering' | 'open' | 'closing';

interface AboutFoldersProps {
  onOpenCv: () => void;
  onOpenContact: () => void;
}

interface FolderMeta {
  id: FolderId;
  number: string;
  tabLabel: string;
  title: string;
  countLabel: string;
  icon: typeof User;
  sheets: [string, string, string];
  accent: 'orange' | 'charcoal';
}

interface DeckCardItem {
  id: string;
  badge: string;
  title: string;
  renderBody: () => ReactNode;
}

const FOLDERS: FolderMeta[] = [
  {
    id: 'bio',
    number: '01',
    tabLabel: 'PROFILE',
    title: 'Profile & Bio',
    countLabel: 'Summary · CV · Contact',
    icon: User,
    sheets: [PROFILE.name, 'Developer Bio', 'Curriculum Vitae'],
    accent: 'orange',
  },
  {
    id: 'experience',
    number: '02',
    tabLabel: 'WORK',
    title: 'Work Experience',
    countLabel: `${EXPERIENCES.length} Roles · 2025–Present`,
    icon: Briefcase,
    sheets: ['Mobile & Web Dev', 'ML Exploration', 'Project Delivery'],
    accent: 'charcoal',
  },
  {
    id: 'education',
    number: '03',
    tabLabel: 'STUDY',
    title: 'Education',
    countLabel: `${EDUCATION.length} Credentials`,
    icon: GraduationCap,
    sheets: ['DP Education IT', 'Noob Dev · ML', 'Aquinas & Nalanda'],
    accent: 'orange',
  },
  {
    id: 'skills',
    number: '04',
    tabLabel: 'STACK',
    title: 'Technical Skills',
    countLabel: `${SKILL_GROUPS.length} Skill Groups`,
    icon: Award,
    sheets: ['Flutter & Dart', 'Python & ML', 'Web & Git Tools'],
    accent: 'charcoal',
  },
];

export function AboutFolders({onOpenCv, onOpenContact}: AboutFoldersProps) {
  const [selectedFolderId, setSelectedFolderId] = useState<FolderId | null>(null);
  const [exitingFolderId, setExitingFolderId] = useState<FolderId | null>(null);
  const [phase, setPhase] = useState<StagePhase>('grid');
  const [gridReveal, setGridReveal] = useState(true);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const activeFolder = useMemo(
    () => FOLDERS.find((f) => f.id === selectedFolderId) ?? null,
    [selectedFolderId],
  );

  const deckCards = useMemo<DeckCardItem[]>(() => {
    if (!selectedFolderId) return [];

    if (selectedFolderId === 'bio') {
      return [
        {
          id: 'bio-summary',
          badge: '01 · DEVELOPER BIO',
          title: PROFILE.name,
          renderBody: () => (
            <div className="space-y-4">
              <p className="font-sans text-sm sm:text-base leading-relaxed text-zinc-200">
                &ldquo;{PROFILE.summary}&rdquo;
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-meta text-[11px] text-zinc-400">
                <span className="inline-flex items-center gap-1.5 text-zinc-200">
                  <MapPin className="h-3.5 w-3.5 text-[#F26522]" />
                  {PROFILE.location}
                </span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.role}</span>
              </div>
            </div>
          ),
        },
        {
          id: 'bio-focus',
          badge: '02 · PHILOSOPHY & FOCUS',
          title: 'Craft & Discipline',
          renderBody: () => (
            <div className="space-y-4">
              <p className="font-sans text-sm sm:text-base leading-relaxed text-zinc-200 italic">
                &ldquo;{PROFILE.quote}&rdquo;
              </p>
              <div className="flex flex-wrap gap-2">
                {PROFILE.focusTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F26522]/12 px-3 py-1 font-sans text-xs font-semibold text-orange-200"
                  >
                    <Sparkles className="h-3 w-3 text-[#F26522]" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ),
        },
        {
          id: 'bio-actions',
          badge: '03 · CURRICULUM VITAE',
          title: 'Resume & Direct Contact',
          renderBody: () => (
            <div className="space-y-4">
              <p className="font-sans text-sm text-zinc-300 leading-relaxed">
                Preview or download my full CV PDF, or open the contact panel to reach out directly via email, phone, or GitHub.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenCv();
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F26522] px-4 py-2.5 font-sans text-xs font-semibold text-white hover:bg-[#e64a19] transition-colors"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Open Full CV
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenContact();
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-white/8 px-4 py-2.5 font-sans text-xs font-medium text-white hover:bg-white/14 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[#F26522]" />
                  Contact Me
                </button>
              </div>
            </div>
          ),
        },
      ];
    }

    if (selectedFolderId === 'experience') {
      return [
        ...EXPERIENCES.map((exp, idx) => ({
          id: `exp-${idx}`,
          badge: `${String(idx + 1).padStart(2, '0')} · ${exp.period}`,
          title: exp.role,
          renderBody: () => (
            <ul className="space-y-2.5 text-sm text-zinc-300 leading-relaxed">
              {exp.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#F26522] shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          ),
        })),
        {
          id: 'exp-workflow',
          badge: ABOUT_WORKFLOW_CARD.badge,
          title: ABOUT_WORKFLOW_CARD.title,
          renderBody: () => (
            <ul className="space-y-2.5 text-sm text-zinc-300 leading-relaxed">
              {ABOUT_WORKFLOW_CARD.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#F26522] shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          ),
        },
      ];
    }

    if (selectedFolderId === 'education') {
      return EDUCATION.map((edu, idx) => ({
        id: `edu-${idx}`,
        badge: `${String(idx + 1).padStart(2, '0')} · ${edu.period}`,
        title: edu.institution,
        renderBody: () => (
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full bg-[#F26522]/12 px-3 py-1 font-meta text-[10px] font-semibold text-orange-200">
              {edu.status}
            </span>
            <p className="font-sans text-sm sm:text-base text-zinc-200 leading-relaxed">
              {edu.program}
            </p>
          </div>
        ),
      }));
    }

    return SKILL_GROUPS.map((group, idx) => ({
      id: `skill-${idx}`,
      badge: `${String(idx + 1).padStart(2, '0')} · SKILL STACK`,
      title: group.group,
      renderBody: () => (
        <div className="flex flex-wrap gap-2 pt-1">
          {group.items.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D0D0D] px-3 py-1.5 font-sans text-xs font-medium text-zinc-200"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#F26522] shrink-0" />
              {item}
            </span>
          ))}
        </div>
      ),
    }));
  }, [selectedFolderId, onOpenCv, onOpenContact]);

  // Cleanup pending timers
  useEffect(() => {
    return () => {
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleClose = useCallback(() => {
    if (!selectedFolderId || phase === 'closing') return;
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    setPhase('closing');

    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setSelectedFolderId(null);
      setExitingFolderId(null);
      setPhase('grid');
      setGridReveal(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setGridReveal(true));
      });
    }, 300);
  }, [selectedFolderId, phase]);

  // Escape key closes open folder
  useEffect(() => {
    if (!selectedFolderId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedFolderId, handleClose]);

  const handleOpenFolder = (id: FolderId) => {
    if (phase !== 'grid') return;
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);

    setExitingFolderId(id);
    setPhase('grid-exiting');

    openTimerRef.current = window.setTimeout(() => {
      setSelectedFolderId(id);
      setPhase('entering');

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setPhase('open');
          if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTop = 0;
          }
          stageRef.current?.scrollIntoView({behavior: 'smooth', block: 'nearest'});
        });
      });
    }, 180);
  };

  const isFolderOpenStage = selectedFolderId !== null;
  const ActiveFolderIcon = activeFolder?.icon ?? FolderOpen;
  const isOrangeActive = activeFolder?.accent === 'orange';

  return (
    <div className="space-y-8">
      {/* Section Heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-meta text-[11px] font-semibold text-[#F26522]">
            Interactive Dossier
          </p>
          <CartoonHeadline
            text="About Files"
            as="h2"
            useGradient={false}
            viewportTrigger
            staggerDelay={0.025}
            className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white"
          />
        </div>
        <p className="font-meta text-[11px] font-medium text-zinc-400">
          {isFolderOpenStage ? (
            <>
              <span className="lg:hidden">Scroll down to read · Tap × to close</span>
              <span className="hidden lg:inline">
                Scroll down on the right · Click folder to close
              </span>
            </>
          ) : (
            'Hover a folder to peek · Click to pull files out'
          )}
        </p>
      </div>

      {/* State A: 4 Tactile Folders Grid */}
      {!isFolderOpenStage && (
        <div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 pt-4 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: gridReveal ? 1 : 0,
            transform: gridReveal ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(0, 16px, 0) scale(0.97)',
          }}
        >
          {FOLDERS.map((folder) => {
            const Icon = folder.icon;
            const isOrange = folder.accent === 'orange';
            const isGridExiting = phase === 'grid-exiting';
            const isClickedFolder = exitingFolderId === folder.id;

            return (
              <button
                key={folder.id}
                type="button"
                aria-expanded={false}
                onClick={() => handleOpenFolder(folder.id)}
                style={{
                  opacity: isGridExiting ? (isClickedFolder ? 0.35 : 0) : 1,
                  transform: isGridExiting
                    ? isClickedFolder
                      ? 'translate3d(0, 56px, 0) scale(0.92)'
                      : 'translate3d(0, 0, 0) scale(0.92)'
                    : 'translate3d(0, 0, 0) scale(1)',
                  transition: 'transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms ease',
                  willChange: isGridExiting ? 'transform, opacity' : 'auto',
                }}
                className="group relative flex flex-col text-left pt-9 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] rounded-3xl"
              >
                {/* Folder Back Plate + Top-Left Tab */}
                <div className="relative w-full h-[255px]">
                  {/* Top-Left Folder Tab */}
                  <div
                    className={`absolute -top-6 left-0 h-7 w-28 rounded-t-2xl px-3.5 flex items-center gap-1.5 transition-colors duration-300 ${
                      isOrange
                        ? 'bg-[#26160F]'
                        : 'bg-[#1C1C22]'
                    }`}
                  >
                    <span className="font-meta text-[9px] font-semibold text-[#F26522] tabular-nums">
                      {folder.number}
                    </span>
                    <span className="font-meta text-[9px] font-semibold text-zinc-300">
                      {folder.tabLabel}
                    </span>
                  </div>

                  {/* Folder Rear Wall */}
                  <div
                    className={`absolute inset-0 rounded-2xl rounded-tl-none transition-colors duration-300 ${
                      isOrange
                        ? 'bg-[#1A1310]'
                        : 'bg-[#141419]'
                    }`}
                  />

                  {/* Tucked File Sheets Inside Folder (Rise & Fan on Hover) */}
                  <div className="pointer-events-none absolute inset-x-3 top-2 bottom-10 z-10">
                    {/* Sheet 3 (Back-most sheet) */}
                    <div className="absolute inset-x-3 top-1 h-36 rounded-xl bg-[#25252D] p-3 shadow-[0_-4px_12px_rgba(0,0,0,0.3)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-5 -rotate-1 group-hover:-translate-y-7 group-hover:-rotate-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="h-1.5 w-8 rounded-full bg-zinc-500/70" />
                        <span className="font-meta text-[8px] text-zinc-400 truncate">
                          {folder.sheets[2]}
                        </span>
                      </div>
                    </div>

                    {/* Sheet 2 (Middle sheet) */}
                    <div className="absolute inset-x-1.5 top-2 h-36 rounded-xl bg-[#2E2623] p-3 shadow-[0_-4px_12px_rgba(0,0,0,0.35)] transition-transform duration-300 delay-[35ms] ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-6 rotate-1 group-hover:-translate-y-5 group-hover:rotate-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="h-1.5 w-10 rounded-full bg-[#F26522]/80" />
                        <span className="font-meta text-[8px] text-orange-200/80 truncate">
                          {folder.sheets[1]}
                        </span>
                      </div>
                    </div>

                    {/* Sheet 1 (Front-most peeking file card) */}
                    <div className="absolute inset-x-0 top-3 h-40 rounded-xl bg-[#F4F4F5] p-3.5 text-[#121212] shadow-[0_-4px_12px_rgba(0,0,0,0.35)] transition-transform duration-300 delay-[60ms] ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-7 rotate-0 group-hover:-translate-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-block h-2 w-10 rounded-full bg-[#F26522]" />
                        <span className="font-meta text-[9px] font-bold text-[#121212]/70 truncate">
                          {folder.sheets[0]}
                        </span>
                      </div>
                      <div className="mt-2.5 space-y-1.5">
                        <div className="h-1.5 w-4/5 rounded-full bg-[#121212]/20" />
                        <div className="h-1.5 w-3/5 rounded-full bg-[#121212]/12" />
                      </div>
                    </div>
                  </div>

                  {/* Folder Front Pocket Lip */}
                  <div
                    className={`absolute inset-x-0 bottom-0 z-20 h-[158px] rounded-2xl p-5 flex flex-col justify-between shadow-[0_-6px_20px_rgba(0,0,0,0.35)] transition-colors duration-250 ${
                      isOrange
                        ? 'bg-[linear-gradient(155deg,#341C11_0%,#1C120E_55%,#101014_100%)]'
                        : 'bg-[linear-gradient(155deg,#25252C_0%,#16161C_55%,#0E0E12_100%)]'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    />

                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/8 text-[#F26522] transition-colors group-hover:bg-[#F26522] group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </span>

                      <span className="inline-flex items-center gap-1 rounded-full bg-white/8 px-2.5 py-0.5 font-meta text-[9px] font-semibold text-zinc-300 transition-colors group-hover:bg-[#F26522]/20 group-hover:text-white">
                        Open
                        <ChevronRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-bold tracking-tight text-white">
                        {folder.title}
                      </h3>
                      <p className="mt-0.5 font-sans text-xs text-zinc-400">
                        {folder.countLabel}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* State B: Open Folder (Left) + Vertical Scrollable Cards (Right Side) */}
      {isFolderOpenStage && activeFolder && (
        <section
          ref={stageRef}
          aria-label={`${activeFolder.title} scrollable file viewer`}
          className="relative overflow-hidden rounded-[28px] bg-[radial-gradient(circle_at_50%_20%,rgba(242,101,34,0.12),rgba(13,13,13,0.96)_72%)] px-4 pt-5 pb-6 sm:px-8 sm:pt-7 sm:pb-8"
        >
          {/* Top Bar: Active Folder Meta + Close (×) Button */}
          <div
            className="flex items-center justify-between gap-4 pb-5 transition-opacity duration-250"
            style={{opacity: phase === 'closing' ? 0 : 1}}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F26522]/15 text-[#F26522]">
                <ActiveFolderIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="font-meta text-[10px] font-semibold text-[#F26522]">
                  Folder {activeFolder.number} · {activeFolder.tabLabel}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white truncate">
                  {activeFolder.title}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close open folder"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#161616] text-zinc-200 transition-colors hover:bg-[#F26522] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Two-Column Split: Open Folder on Left, Vertical Scrollable Stack on Right */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[200px_1fr] lg:items-start lg:gap-8">
            {/* Left Side (Desktop only): Open Mini Folder (Click to close) + Quick Folder Tabs */}
            <div className="hidden lg:flex flex-col gap-4">
              <button
                type="button"
                onClick={handleClose}
                aria-label={`Close ${activeFolder.title} folder`}
                style={{
                  transform:
                    phase === 'open'
                      ? 'translate3d(0, 0, 0) scale(1)'
                      : 'translate3d(0, 18px, 0) scale(0.92)',
                  opacity: phase === 'open' ? 1 : phase === 'closing' ? 0.8 : 0,
                  transition: 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1), opacity 260ms ease',
                }}
                className="group relative w-[166px] sm:w-[190px] pt-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] rounded-2xl"
              >
                {/* Open Folder Top-Left Tab */}
                <div
                  className={`absolute top-0 left-0 h-6 w-20 rounded-t-xl px-2.5 flex items-center gap-1 ${
                    isOrangeActive ? 'bg-[#3A1C0E]' : 'bg-[#1F1F26]'
                  }`}
                >
                  <span className="font-meta text-[9px] font-semibold text-[#F26522] tabular-nums">
                    {activeFolder.number}
                  </span>
                  <span className="font-meta text-[9px] font-semibold text-zinc-200 truncate">
                    {activeFolder.tabLabel}
                  </span>
                </div>

                {/* Open Empty Folder Cavity */}
                <div className="relative h-[130px] sm:h-[140px] w-full">
                  <div
                    className={`absolute inset-0 rounded-2xl rounded-tl-none ${
                      isOrangeActive ? 'bg-[#120B08]' : 'bg-[#0D0D11]'
                    }`}
                  >
                    <div className="mx-3 mt-3 h-3.5 rounded-full bg-black/65" />
                  </div>

                  <div
                    style={{
                      transform: 'perspective(650px) rotateX(-16deg)',
                      transformOrigin: 'bottom center',
                    }}
                    className={`absolute inset-x-0 bottom-0 z-10 h-[102px] sm:h-[110px] rounded-2xl p-3.5 flex flex-col justify-between shadow-[0_-6px_18px_rgba(0,0,0,0.45)] transition-colors ${
                      isOrangeActive
                        ? 'bg-[linear-gradient(155deg,rgba(242,101,34,0.32)_0%,rgba(28,17,12,0.96)_60%,#141418_100%)]'
                        : 'bg-[linear-gradient(155deg,rgba(255,255,255,0.12)_0%,rgba(24,24,30,0.96)_60%,#121216_100%)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F26522] text-white">
                        <FolderOpen className="h-4 w-4" />
                      </span>
                      <X className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-white transition-colors" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-white truncate">
                        {activeFolder.title}
                      </p>
                      <p className="font-meta text-[9px] font-medium text-orange-200/80">
                        Click to close
                      </p>
                    </div>
                  </div>
                </div>
              </button>

              {/* Quick Folder Switcher on Left Side */}
              <div className="hidden lg:flex flex-col gap-1.5 pt-2">
                {FOLDERS.map((f) => {
                  const isCurrent = f.id === activeFolder.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        setSelectedFolderId(f.id);
                        if (scrollContainerRef.current) {
                          scrollContainerRef.current.scrollTo({top: 0, behavior: 'smooth'});
                        }
                      }}
                      className={`flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                        isCurrent
                          ? 'bg-[#F26522] text-white'
                          : 'bg-white/[0.04] text-zinc-400 hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      <span className="truncate">{f.title}</span>
                      <span className="font-meta text-[9px] opacity-75 tabular-nums">
                        {f.number}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Vertical Scrollable File Cards */}
            <div
              ref={scrollContainerRef}
              className="max-h-[430px] sm:max-h-[470px] overflow-y-auto pr-2 sm:pr-3 space-y-4 scroll-smooth"
            >
              {deckCards.map((card, idx) => (
                <article
                  key={card.id}
                  style={{
                    opacity: phase === 'open' ? 1 : 0,
                    transform:
                      phase === 'open'
                        ? 'translate3d(0, 0, 0)'
                        : phase === 'entering'
                          ? 'translate3d(0, 24px, 0)'
                          : 'translate3d(0, 12px, 0)',
                    transition: `transform 360ms cubic-bezier(0.16, 1, 0.3, 1) ${
                      phase === 'open' ? idx * 55 : 0
                    }ms, opacity 280ms ease ${phase === 'open' ? idx * 55 : 0}ms`,
                  }}
                  className="relative rounded-[22px] bg-[linear-gradient(160deg,#1F1A17_0%,#161616_58%,#121214_100%)] p-6 sm:p-7 shadow-[0_14px_32px_rgba(0,0,0,0.45)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />

                  <div className="flex items-center justify-between gap-2 pb-2">
                    <span className="font-meta text-[10px] font-semibold text-[#F26522]">
                      {card.badge}
                    </span>
                    <span className="font-meta text-[10px] font-medium text-zinc-500 tabular-nums">
                      {String(idx + 1).padStart(2, '0')} / {String(deckCards.length).padStart(2, '0')}
                    </span>
                  </div>

                  <h4 className="mt-2 font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {card.title}
                  </h4>

                  <div className="mt-4">{card.renderBody()}</div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
