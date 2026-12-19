import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {PROFILE, type ProjectItem} from '../data/portfolioData';
import {
  extractDriveFileId,
  extractDriveFolderId,
  fetchDriveFolderMedia,
  resolveDrivePdfUrl,
} from '../utils/driveMedia';
import {CanvasPdfViewer} from './CanvasPdfViewer';

export function ProjectPdfModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const [folderPdfUrl, setFolderPdfUrl] = useState('');

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  const pdfFolderHint = project
    ? extractDriveFolderId(project.pdfUrl)
      ? project.pdfUrl
      : !project.pdfUrl
        ? project.driveFolderUrl
        : undefined
    : undefined;

  useEffect(() => {
    if (!pdfFolderHint) {
      setFolderPdfUrl('');
      return;
    }
    let cancelled = false;
    fetchDriveFolderMedia(pdfFolderHint).then((data) => {
      if (!cancelled) {
        setFolderPdfUrl(data?.pdfs[0]?.url || '');
      }
    });
    return () => {
      cancelled = true;
    };
  }, [pdfFolderHint]);

  if (!project) return null;

  const pdfDownloadName = `${project.title.replace(/\s+/g, '_')}.pdf`;
  const rawPdfSource =
    (!extractDriveFolderId(project.pdfUrl) ? project.pdfUrl : '') || folderPdfUrl;
  const resolvedPdfUrl = resolveDrivePdfUrl(rawPdfSource);
  const isDrivePdf =
    Boolean(extractDriveFileId(rawPdfSource)) ||
    Boolean(pdfFolderHint) ||
    resolvedPdfUrl.startsWith('/api/gdrive/');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} PDF Reader`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-3 sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl h-[88vh] overflow-hidden rounded-[24px] bg-[#0B0B0D] shadow-2xl"
      >
        {/* Top Overlay Title Header Over PDF (matching main card overlay aesthetic) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-4 bg-[linear-gradient(180deg,#08080A_0%,rgba(8,8,10,0.88)_58%,transparent_100%)] px-5 pt-5 pb-10 sm:px-6 sm:pt-6">
          <div className="min-w-0">
            <p className="font-meta text-[10px] font-semibold text-[#F26522]">
              {project.kindLabel} · {project.year}
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-white truncate">
              {project.title}
            </h2>
          </div>

          <div className="pointer-events-auto flex items-center gap-2 shrink-0">
            <a
              href={resolvedPdfUrl}
              download={pdfDownloadName}
              aria-label={`Download ${project.title} PDF`}
              title="Download PDF"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F26522] text-white hover:bg-[#e64a19] transition-colors"
            >
              <Download className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project PDF viewer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#141418]/90 text-zinc-200 hover:bg-white/15 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Full-Height Edge-Safe Canvas PDF Reader */}
        <CanvasPdfViewer
          url={resolvedPdfUrl}
          title={`${project.title} PDF`}
          folderHint={isDrivePdf ? rawPdfSource || pdfFolderHint : `public${project.pdfUrl}`}
          contentPaddingTopClass="pt-24 sm:pt-28"
          contentPaddingBottomClass="pb-16"
          bottomLeftSlot={
            <>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#141418]/90 px-3 py-1 text-[11px] font-medium text-white hover:bg-[#F26522] transition-colors"
                >
                  <ExternalLink className="h-3 w-3 text-[#F26522]" />
                  Website
                </a>
              )}
              {project.downloadUrl && (
                <a
                  href={project.downloadUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#141418]/90 px-3 py-1 text-[11px] font-medium text-white hover:bg-[#F26522] transition-colors"
                >
                  <Download className="h-3 w-3 text-[#F26522]" />
                  App
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#141418]/90 px-3 py-1 text-[11px] font-medium text-white hover:bg-[#F26522] transition-colors"
                >
                  <Github className="h-3 w-3 text-[#F26522]" />
                  GitHub
                </a>
              )}
            </>
          }
        />
      </div>
    </div>
  );
}

export function ContactModal({open, onClose}: {open: boolean; onClose: () => void}) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const copyValue = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API fallback ignored safely
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Contact ${PROFILE.name}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/84 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-3xl bg-[#141418] p-6 sm:p-8 shadow-2xl space-y-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              referrerPolicy="no-referrer"
              className="h-12 w-12 rounded-2xl object-cover object-top"
            />
            <div>
              <h2 className="font-sans text-xl font-bold text-white">{PROFILE.name}</h2>
              <p className="font-meta text-[10px] font-medium text-zinc-400 mt-0.5">
                {PROFILE.role} · {PROFILE.location}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-zinc-300 hover:bg-white/15 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#0E0E11] px-4 py-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-3 text-sm text-zinc-200 hover:text-white min-w-0"
            >
              <Mail className="h-4 w-4 text-[#FF5722] shrink-0" />
              <span className="truncate">{PROFILE.email}</span>
            </a>
            <button
              type="button"
              onClick={() => copyValue(PROFILE.email, 'email')}
              aria-label={copiedField === 'email' ? 'Email copied' : 'Copy email'}
              title={copiedField === 'email' ? 'Copied' : 'Copy email'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/8 text-zinc-200 hover:bg-white/15 transition-colors shrink-0"
            >
              {copiedField === 'email' ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#0E0E11] px-4 py-3">
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-3 text-sm text-zinc-200 hover:text-white tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#FF5722] shrink-0" />
              <span>{PROFILE.phone}</span>
            </a>
            <button
              type="button"
              onClick={() => copyValue(PROFILE.phone, 'phone')}
              aria-label={copiedField === 'phone' ? 'Phone number copied' : 'Copy phone number'}
              title={copiedField === 'phone' ? 'Copied' : 'Copy phone number'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/8 text-zinc-200 hover:bg-white/15 transition-colors shrink-0"
            >
              {copiedField === 'phone' ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="me noreferrer"
            className="flex items-center justify-between rounded-2xl bg-[#0E0E11] px-4 py-3 text-sm text-zinc-200 hover:bg-[#1A1A20] hover:text-white transition-colors"
          >
            <span className="flex items-center gap-3">
              <Github className="h-4 w-4 text-[#FF5722] shrink-0" />
              <span>{PROFILE.githubHandle}</span>
            </span>
            <ExternalLink className="h-4 w-4 text-zinc-400" />
          </a>

          <div className="flex items-center gap-3 rounded-2xl bg-[#0E0E11] px-4 py-3 text-sm text-zinc-300">
            <MapPin className="h-4 w-4 text-[#FF5722] shrink-0" />
            <span>{PROFILE.location}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {/* Clean Social Media Icons matching modal theme (configured in portfolioData.ts -> PROFILE) */}
          <div className="flex items-center gap-2">
            {PROFILE.whatsappUrl && (
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat on WhatsApp"
                title="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E0E11] text-zinc-200 transition-colors duration-150 hover:bg-[#FF5722] hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.14.11-1.84-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.13.07.74-.17 1.42Z" />
                </svg>
              </a>
            )}

            {PROFILE.instagramUrl && (
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="me noreferrer"
                aria-label="Follow on Instagram"
                title="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E0E11] text-zinc-200 transition-colors duration-150 hover:bg-[#FF5722] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            )}

            {PROFILE.tiktokUrl && (
              <a
                href={PROFILE.tiktokUrl}
                target="_blank"
                rel="me noreferrer"
                aria-label="Follow on TikTok"
                title="TikTok"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E0E11] text-zinc-200 transition-colors duration-150 hover:bg-[#FF5722] hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3Z" />
                </svg>
              </a>
            )}

            {PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="me noreferrer"
                aria-label="Connect on LinkedIn"
                title="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E0E11] text-zinc-200 transition-colors duration-150 hover:bg-[#FF5722] hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
            )}

            {PROFILE.facebookUrl && (
              <a
                href={PROFILE.facebookUrl}
                target="_blank"
                rel="me noreferrer"
                aria-label="Follow on Facebook"
                title="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E0E11] text-zinc-200 transition-colors duration-150 hover:bg-[#FF5722] hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                </svg>
              </a>
            )}

            {PROFILE.xUrl && (
              <a
                href={PROFILE.xUrl}
                target="_blank"
                rel="me noreferrer"
                aria-label="Follow on X"
                title="X"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E0E11] text-zinc-200 transition-colors duration-150 hover:bg-[#FF5722] hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-[16px] w-[16px] fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            )}

            {PROFILE.youtubeUrl && (
              <a
                href={PROFILE.youtubeUrl}
                target="_blank"
                rel="me noreferrer"
                aria-label="Subscribe on YouTube"
                title="YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E0E11] text-zinc-200 transition-colors duration-150 hover:bg-[#FF5722] hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            )}
          </div>

          <a
            href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`Opportunity for ${PROFILE.name}`)}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF5722] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#e64a19] transition-colors"
          >
            <Mail className="h-4 w-4" />
            Send Email
          </a>
        </div>
      </div>
    </div>
  );
}

export function CvModal({open, onClose}: {open: boolean; onClose: () => void}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const resolvedCvUrl = resolveDrivePdfUrl(PROFILE.cvUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae PDF Viewer"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl h-[85vh] rounded-3xl bg-[#141418] p-4 sm:p-6 shadow-2xl flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-white">{PROFILE.name} — CV</h2>
            <p className="text-xs text-zinc-400">
              {PROFILE.role} · {PROFILE.subRole}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={resolvedCvUrl}
              download={PROFILE.cvDownloadName}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF5722] px-4 py-2 text-xs font-semibold text-white hover:bg-[#e64a19] transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV viewer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-zinc-300 hover:bg-white/15 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0">
          <CanvasPdfViewer
            url={resolvedCvUrl}
            title={`${PROFILE.name} Curriculum Vitae`}
            folderHint={PROFILE.cvUrl}
          />
        </div>
      </div>
    </div>
  );
}
