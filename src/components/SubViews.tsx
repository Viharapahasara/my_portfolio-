import {
  Download,
  ExternalLink,
  FileText,
  Github,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {
  PROJECTS,
  type PortfolioSection,
  type ProjectItem,
} from '../data/portfolioData';
import {
  extractDriveFolderId,
  fetchDriveFolderMedia,
  getDriveImageProxyFallback,
  resolveDriveImageUrl,
} from '../utils/driveMedia';
import {AboutFolders} from './AboutFolders';
import {CartoonHeadline} from './CartoonHeadline';
import {SubpageHeroBanner} from './SubpageHeroBanner';

interface AboutViewProps {
  onOpenCv: () => void;
  onOpenContact: () => void;
}

export function AboutView({onOpenCv, onOpenContact}: AboutViewProps) {
  return (
    <div className="mx-auto max-w-[1280px] px-6 pt-8 pb-6 space-y-12">
      {/* Layered Sub-Page Hero Banner */}
      <SubpageHeroBanner section="about" />

      {/* Interactive Folder Shelf with Hover-Peeking Cards & Click-to-Read Drawer */}
      <AboutFolders onOpenCv={onOpenCv} onOpenContact={onOpenContact} />
    </div>
  );
}

function ProjectCoverBackdrop({project}: {project: ProjectItem}) {
  const folderHint =
    extractDriveFolderId(project.coverImage) ? project.coverImage : project.driveFolderUrl;

  const [folderMainImage, setFolderMainImage] = useState<string>('');
  const directCoverSrc = resolveDriveImageUrl(project.coverImage, 1400);
  const rawCover = directCoverSrc ? project.coverImage : folderMainImage;
  const resolvedSrc = resolveDriveImageUrl(rawCover, 1400) || rawCover || '';
  const fallbackSrc = getDriveImageProxyFallback(rawCover);

  const [imgSrc, setImgSrc] = useState(resolvedSrc);
  const [triedFallback, setTriedFallback] = useState(false);
  const [failedAll, setFailedAll] = useState(false);

  useEffect(() => {
    if (directCoverSrc || !folderHint) {
      setFolderMainImage('');
      return;
    }
    let cancelled = false;
    fetchDriveFolderMedia(folderHint).then((data) => {
      if (!cancelled && data?.mainImage) {
        setFolderMainImage(data.mainImage);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [directCoverSrc, folderHint]);

  useEffect(() => {
    setImgSrc(resolvedSrc);
    setTriedFallback(false);
    setFailedAll(false);
  }, [resolvedSrc]);

  if (imgSrc && !failedAll) {
    return (
      <img
        src={imgSrc}
        alt={`${project.title} visual preview`}
        referrerPolicy="no-referrer"
        decoding="async"
        onError={() => {
          if (!triedFallback && fallbackSrc && imgSrc !== fallbackSrc) {
            setTriedFallback(true);
            setImgSrc(fallbackSrc);
          } else {
            setFailedAll(true);
          }
        }}
        className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
      />
    );
  }

  if (project.coverVariant === 'uiux-tokens') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_68%_24%,rgba(242,101,34,0.22),#0E0E12_68%)] p-6">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative mx-auto mt-6 max-w-md space-y-3 transition-transform duration-300 group-hover:scale-[1.02]">
          <div className="flex items-center justify-between rounded-2xl bg-[#16161B]/95 p-4">
            <div>
              <p className="font-meta text-[9px] text-[#F26522]">Design System · Tokens</p>
              <p className="mt-1 font-display text-sm font-bold text-white">Obsidian &amp; Ember UI</p>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-5 w-5 rounded-full bg-[#F26522]" />
              <span className="h-5 w-5 rounded-full bg-[#FB923C]" />
              <span className="h-5 w-5 rounded-full bg-[#1C1C22]" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {['16px Radius', 'Grid 12-Col', '60fps Motion'].map((item) => (
              <div
                key={item}
                className="rounded-xl bg-[#141418]/90 px-3 py-2.5 text-center"
              >
                <div className="mx-auto mb-1.5 h-1.5 w-8 rounded-full bg-[#F26522]/85" />
                <span className="font-meta text-[9px] text-zinc-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.coverVariant === 'ml-matrix' || project.category === 'ml') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_68%_24%,rgba(242,101,34,0.22),#0E0E12_68%)] p-6">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative mx-auto mt-6 max-w-md space-y-3 transition-transform duration-300 group-hover:scale-[1.02]">
          <div className="rounded-2xl bg-[#15151A]/95 p-4">
            <div className="flex items-center justify-between font-meta text-[9px] text-[#F26522]">
              <span>Scikit-Learn Pipeline</span>
              <span className="text-zinc-400">80 / 20 Stratified</span>
            </div>
            <div className="mt-3 grid grid-cols-6 gap-1.5 items-end h-14">
              {[38, 62, 85, 54, 94, 72].map((h, i) => (
                <div
                  key={i}
                  className="rounded-t bg-gradient-to-t from-[#EA580C] to-[#FB923C]"
                  style={{height: `${h}%`}}
                />
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-[#141418]/90 px-3 py-2 font-mono text-[10px] text-zinc-300 truncate">
              OneHotEncoder(drop=&quot;first&quot;)
            </div>
            <div className="rounded-xl bg-[#141418]/90 px-3 py-2 font-mono text-[10px] text-orange-200 truncate">
              StandardScaler().fit_transform
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_72%_20%,rgba(242,101,34,0.28),#0E0E12_68%)] p-6">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="relative mx-auto mt-6 max-w-md rounded-2xl bg-[#15151A]/90 p-5 transition-transform duration-300 group-hover:scale-[1.02]">
        <p className="font-meta text-[10px] text-[#F26522]">{project.kindLabel}</p>
        <p className="mt-1.5 font-display text-lg font-bold text-white truncate">{project.title}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-lg bg-white/5 px-2.5 py-1 font-meta text-[9px] text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

interface DisciplineViewProps {
  section: Exclude<PortfolioSection, 'home' | 'about'>;
  onReadPdf: (project: ProjectItem) => void;
}

export function DisciplineView({
  section,
  onReadPdf,
}: DisciplineViewProps) {
  const sectionProjects = PROJECTS.filter((p) => p.category === section);
  const [fannedOut, setFannedOut] = useState(true);

  return (
    <div className="mx-auto max-w-[1280px] px-6 pt-8 pb-6 space-y-12">
      {/* Layered Sub-Page Hero Banner with Giant Background Typography & Overlapping 3D Cutout */}
      <SubpageHeroBanner section={section} />

      {/* Selected Projects Grid */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <CartoonHeadline
              text="Selected Projects"
              as="h2"
              useGradient={false}
              viewportTrigger
              staggerDelay={0.025}
              className="font-display text-2xl sm:text-3xl font-bold text-white"
            />
            <p className="mt-1 text-sm text-zinc-400">
              Visual showcase cards — visit live builds, download apps, check GitHub, or read the attached project PDF right inside the site.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFannedOut((v) => !v)}
            className="rounded-xl bg-white/8 px-4 py-2 text-xs font-semibold text-white hover:bg-[#F26522] transition-colors whitespace-nowrap"
          >
            {fannedOut ? 'Stack Preview' : 'Spread All Cards'}
          </button>
        </div>

        {/* Image Overlay Project Cards with Bottom Black Gradient Shadow */}
        <div
          className={
            fannedOut
              ? 'grid grid-cols-1 lg:grid-cols-2 gap-6'
              : 'flex flex-col lg:flex-row flex-wrap items-center justify-center gap-4 py-4'
          }
        >
          {sectionProjects.map((project, idx) => {
            const stackTilt = fannedOut ? 0 : idx % 2 === 0 ? -2.2 : 2.2;

            return (
              <motion.article
                key={project.id}
                animate={{rotate: stackTilt}}
                transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                className={`group relative flex min-h-[430px] sm:min-h-[465px] w-full flex-col justify-between overflow-hidden rounded-[24px] bg-[#0B0B0E] shadow-[0_14px_34px_rgba(0,0,0,0.45)] ${
                  !fannedOut ? 'max-w-lg' : ''
                }`}
              >
                {/* Full-Bleed Cover Visual Background */}
                <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                  <ProjectCoverBackdrop project={project} />
                  {/* Deep Black Shadow Gradient at Bottom for Crisp Title, Description & Action Contrast */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,10,0.22)_0%,rgba(8,8,10,0.32)_32%,rgba(8,8,10,0.88)_62%,#08080A_86%,#08080A_100%)]"
                  />
                </div>

                {/* Top Meta Row */}
                <div className="relative z-10 flex items-center justify-between gap-2 p-5 sm:p-6">
                  <span className="inline-flex items-center rounded-full bg-black/65 px-3 py-1 font-meta text-[10px] font-semibold text-zinc-100">
                    {project.kindLabel}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-black/65 px-3 py-1 font-meta text-[10px] font-medium text-zinc-300 tabular-nums">
                    {project.year}
                  </span>
                </div>

                {/* Bottom Content Block Over Black Shadow */}
                <div className="relative z-10 mt-auto flex flex-col gap-3 p-5 pt-28 sm:p-6 sm:pt-32">
                  <p className="font-meta text-[10px] font-semibold text-[#F26522]">
                    {project.stack.join(' · ')}
                  </p>

                  <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-zinc-300 line-clamp-3">
                    {project.summary}
                  </p>

                  {/* Contextual Project Action Buttons */}
                  <div className="mt-1 flex flex-wrap items-center gap-2 pt-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#F26522] px-3.5 py-2 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#e64a19] whitespace-nowrap"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Visit Website
                      </a>
                    )}

                    {project.downloadUrl && (
                      <a
                        href={project.downloadUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#F26522] px-3.5 py-2 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#e64a19] whitespace-nowrap"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download App
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white/8 px-3.5 py-2 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#F26522]/25 whitespace-nowrap"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => onReadPdf(project)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#F26522]/15 px-3.5 py-2 font-sans text-xs font-semibold text-orange-100 transition-colors hover:bg-[#F26522] hover:text-white whitespace-nowrap"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Read PDF
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
