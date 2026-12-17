import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Github,
  Maximize2,
  X,
} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {PROJECTS, type ProjectItem} from '../data/portfolioData';
import {
  extractDriveFileId,
  extractDriveFolderId,
  getDriveImageProxyFallback,
  getDriveVideoEmbedFallback,
  resolveDriveImageUrl,
  resolveDrivePdfUrl,
  resolveDriveVideoUrl,
  type DriveFolderMedia,
} from '../utils/driveMedia';
import {CanvasPdfViewer} from './CanvasPdfViewer';
import {CartoonHeadline} from './CartoonHeadline';
import {SubpageHeroBanner} from './SubpageHeroBanner';

interface ResolvedImageEntry {
  key: string;
  src: string;
  fallbackSrc: string | null;
  label: string;
}

interface ResolvedVideoEntry {
  key: string;
  src: string;
  embedUrl: string | null;
  label: string;
}

function useDriveFolderMedia(driveFolderUrl?: string) {
  const [folderData, setFolderData] = useState<DriveFolderMedia | null>(null);
  const [loadingFolder, setLoadingFolder] = useState(Boolean(driveFolderUrl));

  useEffect(() => {
    if (!driveFolderUrl) {
      setFolderData(null);
      setLoadingFolder(false);
      return;
    }

    let cancelled = false;
    setLoadingFolder(true);

    fetch(`/api/gdrive/folder?url=${encodeURIComponent(driveFolderUrl)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: DriveFolderMedia | null) => {
        if (!cancelled) {
          setFolderData(data);
          setLoadingFolder(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFolderData(null);
          setLoadingFolder(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [driveFolderUrl]);

  return {folderData, loadingFolder};
}

function DriveImage({
  src,
  fallbackSrc,
  alt,
  className = '',
}: {
  src: string;
  fallbackSrc?: string | null;
  alt: string;
  className?: string;
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [triedFallback, setTriedFallback] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setTriedFallback(false);
  }, [src]);

  if (!currentSrc) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#141418] text-xs text-zinc-500">
        No preview image
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      decoding="async"
      onError={() => {
        if (!triedFallback && fallbackSrc && currentSrc !== fallbackSrc) {
          setTriedFallback(true);
          setCurrentSrc(fallbackSrc);
        }
      }}
      className={className}
    />
  );
}

function GridVideoCard({video, title}: {video: ResolvedVideoEntry; title: string}) {
  const [useEmbed, setUseEmbed] = useState(false);

  useEffect(() => {
    setUseEmbed(false);
  }, [video.src]);

  return (
    <div className="group relative overflow-hidden rounded-[20px] bg-[#0B0B0E]">
      <div className="relative aspect-[16/10] w-full bg-black">
        {!useEmbed ? (
          <video
            src={video.src}
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="auto"
            onError={() => {
              if (video.embedUrl) setUseEmbed(true);
            }}
            className="h-full w-full object-cover"
          />
        ) : (
          <iframe
            src={video.embedUrl || video.src}
            title={`${title} — ${video.label}`}
            allow="autoplay; fullscreen"
            allowFullScreen
            className="h-full w-full border-0"
          />
        )}
      </div>
    </div>
  );
}

function UiUxProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  const coverIsFolder = Boolean(extractDriveFolderId(project.coverImage));
  const folderHint = coverIsFolder
    ? project.coverImage
    : !project.coverImage
      ? project.driveFolderUrl
      : undefined;

  const {folderData} = useDriveFolderMedia(folderHint);

  const rawCover =
    (!coverIsFolder ? project.coverImage : undefined) || folderData?.mainImage || '';
  const coverSrc = resolveDriveImageUrl(rawCover, 1400);
  const coverFallback = getDriveImageProxyFallback(rawCover);

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group relative block w-full overflow-hidden rounded-[24px] bg-[#0B0B0D] text-left transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
    >
      {/* Main Cover Image (main.webp) with Title + Short Description over Soft Bottom Blur */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0B0D]">
        {coverSrc ? (
          <DriveImage
            src={coverSrc}
            fallbackSrc={coverFallback}
            alt={project.title}
            className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_60%_30%,rgba(242,101,34,0.25),#0E0E12_70%)] p-6" />
        )}

        {/* Smooth Blur + Dark Scrim Behind Title & Description */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#08090D]/92 via-[#08090D]/62 to-transparent backdrop-blur-md [mask-image:linear-gradient(to_bottom,transparent_0%,black_42%)]"
        />

        {/* Title & Short Description Only */}
        <div className="absolute inset-x-0 bottom-0 z-10 space-y-1.5 p-5 sm:p-6">
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-[#F26522]">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-zinc-200 line-clamp-2">
            {project.summary}
          </p>
        </div>
      </div>
    </button>
  );
}

export function UiUxListView({
  onSelectProject,
}: {
  onSelectProject: (project: ProjectItem) => void;
}) {
  const uiuxProjects = PROJECTS.filter((p) => p.category === 'uiux');

  return (
    <div className="mx-auto max-w-[1280px] px-6 pt-8 pb-6 space-y-12">
      <SubpageHeroBanner section="uiux" />

      <section className="space-y-6">
        <div>
          <CartoonHeadline
            text="UI & UX Case Studies"
            as="h2"
            useGradient={false}
            viewportTrigger
            staggerDelay={0.025}
            className="font-display text-2xl sm:text-3xl font-bold text-white"
          />
          <p className="mt-1 text-sm text-zinc-400">
            Select any project card to explore its full image gallery, video previews, and case study PDF.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {uiuxProjects.map((project) => (
            <UiUxProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export function UiUxDetailView({
  project,
  onBack,
}: {
  project: ProjectItem;
  onBack: () => void;
}) {
  const {folderData, loadingFolder} = useDriveFolderMedia(project.driveFolderUrl);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Merge main.webp + galleryImages + Google Drive folder images without duplicates
  const images = useMemo<ResolvedImageEntry[]>(() => {
    const entries: ResolvedImageEntry[] = [];
    const seenKeys = new Set<string>();

    const addImage = (rawUrl: string | undefined, label: string, explicitFallback?: string | null) => {
      if (!rawUrl) return;
      const fileId = extractDriveFileId(rawUrl);
      const dedupeKey = fileId || rawUrl;
      if (seenKeys.has(dedupeKey)) return;
      seenKeys.add(dedupeKey);

      entries.push({
        key: dedupeKey,
        src: resolveDriveImageUrl(rawUrl, 1800),
        fallbackSrc: explicitFallback ?? getDriveImageProxyFallback(rawUrl),
        label,
      });
    };

    // 1. Always put main.webp / coverImage first
    if (project.coverImage) {
      addImage(project.coverImage, `${project.title} — Main Visual`);
    } else if (folderData?.mainImage) {
      addImage(
        folderData.mainImage,
        folderData.images[0]?.name || 'main.webp',
        folderData.images[0]?.fallbackUrl ?? null,
      );
    }

    // 2. Add explicit galleryImages from portfolioData.ts
    project.galleryImages?.forEach((url, idx) => {
      addImage(url, `Screen ${idx + 1}`);
    });

    // 3. Add any additional images auto-discovered inside the Google Drive folder
    folderData?.images.forEach((item) => {
      addImage(item.url, item.name, item.fallbackUrl);
    });

    return entries;
  }, [project, folderData]);

  // Merge explicit galleryVideos + auto-discovered Drive folder videos
  const videos = useMemo<ResolvedVideoEntry[]>(() => {
    const list: ResolvedVideoEntry[] = [];
    const seenKeys = new Set<string>();

    const addVideo = (rawUrl: string, label: string, embedOverride?: string) => {
      if (!rawUrl) return;
      const fileId = extractDriveFileId(rawUrl);
      const dedupeKey = fileId || rawUrl;
      if (seenKeys.has(dedupeKey)) return;
      seenKeys.add(dedupeKey);

      list.push({
        key: dedupeKey,
        src: resolveDriveVideoUrl(rawUrl),
        embedUrl: embedOverride ?? getDriveVideoEmbedFallback(rawUrl),
        label,
      });
    };

    project.galleryVideos?.forEach((url, idx) => {
      addVideo(url, `Video Preview ${idx + 1}`);
    });

    folderData?.videos.forEach((vid) => {
      addVideo(vid.url, vid.name, vid.embedUrl);
    });

    return list;
  }, [project.galleryVideos, folderData]);

  // Resolve PDF URL (prefer explicit project.pdfUrl, fallback to first PDF inside Drive folder)
  const effectiveRawPdf = project.pdfUrl || folderData?.pdfs[0]?.url || '';
  const resolvedPdfUrl = resolveDrivePdfUrl(effectiveRawPdf);
  const pdfDownloadName = `${project.title.replace(/\s+/g, '_')}.pdf`;

  // Keyboard navigation for Fullscreen Image Lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % images.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, images.length]);

  const activeLightbox = lightboxIdx !== null ? images[lightboxIdx] ?? null : null;

  return (
    <div className="mx-auto max-w-[1280px] px-6 pt-8 pb-6 space-y-10">
      {/* Top Back Navigation + External Links */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full bg-white/8 px-4 py-2 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#F26522]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to UI &amp; UX
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F26522] px-4 py-2 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#e64a19]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Visit Website
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/8 px-4 py-2 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#F26522]/25"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}
        </div>
      </div>

      {/* Project Intro Banner */}
      <section className="rounded-[24px] bg-[#121216] p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2 font-meta text-[11px] text-zinc-400">
          <span className="font-semibold text-[#F26522]">{project.kindLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{project.year}</span>
          <span aria-hidden="true">·</span>
          <span>{project.stack.join(' · ')}</span>
        </div>

        <CartoonHeadline
          text={project.title}
          as="h1"
          useGradient={false}
          staggerDelay={0.02}
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
        />

        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-zinc-300">
          {project.summary}
        </p>
      </section>

      {/* Media Grid View (All Drive Images + Auto-Loaded Videos) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Visual Gallery
          </h2>
          <p className="font-meta text-[11px] text-zinc-400 tabular-nums">
            {loadingFolder
              ? 'Loading Drive media...'
              : `${images.length} ${images.length === 1 ? 'Image' : 'Images'}${
                  videos.length > 0 ? ` · ${videos.length} ${videos.length === 1 ? 'Video' : 'Videos'}` : ''
                }`}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {images.map((img, idx) => (
            <button
              key={img.key}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              aria-label={`Open ${project.title} image ${idx + 1}`}
              className="group relative overflow-hidden rounded-[20px] bg-[#0B0B0E] text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0E12]">
                <DriveImage
                  src={img.src}
                  fallbackSrc={img.fallbackSrc}
                  alt={`${project.title} — ${img.label}`}
                  className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <span className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          ))}

          {videos.map((vid) => (
            <GridVideoCard key={vid.key} video={vid} title={project.title} />
          ))}
        </div>
      </section>

      {/* Embedded Project PDF Document Section */}
      {resolvedPdfUrl && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F26522]/15 text-[#F26522]">
                <FileText className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Case Study PDF
                </h2>
                <p className="font-meta text-[10px] text-zinc-400">
                  {project.title} · Document Viewer
                </p>
              </div>
            </div>

            <a
              href={resolvedPdfUrl}
              download={pdfDownloadName}
              aria-label={`Download ${project.title} PDF`}
              title="Download PDF"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F26522] text-white transition-colors hover:bg-[#e64a19]"
            >
              <Download className="h-4 w-4" />
            </a>
          </div>

          <div className="relative h-[74vh] min-h-[520px] w-full overflow-hidden rounded-[24px] bg-[#0B0B0D] shadow-2xl">
            <CanvasPdfViewer
              url={resolvedPdfUrl}
              title={`${project.title} PDF`}
              folderHint={effectiveRawPdf}
              contentPaddingTopClass="pt-6"
              contentPaddingBottomClass="pb-16"
            />
          </div>
        </section>
      )}

      {/* Fullscreen Image Lightbox */}
      {activeLightbox && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} image preview`}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] max-w-5xl flex-col items-center gap-3"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close image preview"
              className="absolute -top-2 right-0 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#141418] text-white hover:bg-[#F26522]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative overflow-hidden rounded-2xl bg-[#0D0D10]">
              <DriveImage
                src={activeLightbox.src}
                fallbackSrc={activeLightbox.fallbackSrc}
                alt={`${project.title} — ${activeLightbox.label}`}
                className="max-h-[78vh] w-auto max-w-full object-contain"
              />
            </div>

            {images.length > 1 && (
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx - 1 + images.length) % images.length)
                  }
                  aria-label="Previous image"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#141418] text-white hover:bg-[#F26522]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="font-meta text-xs text-zinc-300 tabular-nums">
                  {lightboxIdx + 1} / {images.length} · {activeLightbox.label}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % images.length)}
                  aria-label="Next image"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#141418] text-white hover:bg-[#F26522]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
