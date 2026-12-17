import {FileText, ZoomIn, ZoomOut} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {useEffect, useRef, useState, type ReactNode} from 'react';
import {resolveDrivePdfUrl} from '../utils/driveMedia';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface CanvasPdfViewerProps {
  url: string;
  title: string;
  folderHint?: string;
  contentPaddingTopClass?: string;
  contentPaddingBottomClass?: string;
  bottomLeftSlot?: ReactNode;
}

export function CanvasPdfViewer({
  url,
  title,
  contentPaddingTopClass = 'pt-4',
  contentPaddingBottomClass = 'pb-16',
  bottomLeftSlot,
}: CanvasPdfViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pagesHostRef = useRef<HTMLDivElement | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  const resolvedUrl = resolveDrivePdfUrl(url) || url;

  // Track available viewer width responsively
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const next = Math.max(260, el.clientWidth - 32);
      setContainerWidth((prev) => (Math.abs(prev - next) > 8 ? next : prev));
    };

    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Load and validate PDF bytes via fetch -> Uint8Array (no iframe/object plugin so Edge never blocks)
  useEffect(() => {
    let cancelled = false;
    let activeDoc: pdfjsLib.PDFDocumentProxy | null = null;
    let loadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;

    setLoading(true);
    setErrorMsg(null);
    setNumPages(0);
    setPdfDoc(null);

    const load = async () => {
      try {
        const res = await fetch(
          resolvedUrl,
          resolvedUrl.startsWith('blob:') || resolvedUrl.startsWith('data:')
            ? undefined
            : {cache: 'no-store'},
        );
        if (!res.ok) {
          throw new Error('NOT_FOUND');
        }
        const buffer = await res.arrayBuffer();
        const header = new Uint8Array(buffer.slice(0, 5));
        const magic = String.fromCharCode(...header);
        if (!magic.startsWith('%PDF')) {
          throw new Error('INVALID_PDF');
        }

        loadingTask = pdfjsLib.getDocument({data: new Uint8Array(buffer)});
        const doc = await loadingTask.promise;
        if (cancelled) {
          await doc.cleanup();
          return;
        }
        activeDoc = doc;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoading(false);
      } catch {
        if (!cancelled) {
          setErrorMsg('Unable to load PDF document.');
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
      if (loadingTask) {
        loadingTask.destroy().catch(() => {});
      }
      if (activeDoc) {
        activeDoc.cleanup().catch(() => {});
      }
    };
  }, [resolvedUrl]);

  // Render every page onto crisp HiDPI canvas elements
  useEffect(() => {
    const host = pagesHostRef.current;
    if (!pdfDoc || !host || containerWidth <= 0) return;

    let cancelled = false;
    const renderTasks: pdfjsLib.RenderTask[] = [];
    host.innerHTML = '';

    const renderPages = async () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
        if (cancelled) return;
        const page = await pdfDoc.getPage(pageNum);
        if (cancelled) return;

        const baseViewport = page.getViewport({scale: 1});
        const fitWidth = Math.min(containerWidth, 840);
        const cssScale = (fitWidth / baseViewport.width) * zoom;
        const viewport = page.getViewport({scale: cssScale});

        const wrapper = document.createElement('div');
        wrapper.className =
          'mx-auto overflow-hidden rounded-xl bg-white shadow-[0_12px_32px_rgba(0,0,0,0.45)]';
        wrapper.style.width = `${Math.floor(viewport.width)}px`;

        const canvas = document.createElement('canvas');
        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;
        canvas.style.display = 'block';
        canvas.setAttribute('aria-label', `${title} — Page ${pageNum}`);

        wrapper.appendChild(canvas);
        host.appendChild(wrapper);

        const ctx = canvas.getContext('2d');
        if (!ctx) continue;

        const renderContext = {
          canvasContext: ctx,
          viewport,
          transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
        };

        const task = page.render(renderContext as Parameters<typeof page.render>[0]);
        renderTasks.push(task);
        try {
          await task.promise;
        } catch {
          // Ignore cancelled render task errors when switching pages/closing modal
        }
      }
    };

    renderPages();

    return () => {
      cancelled = true;
      for (const task of renderTasks) {
        try {
          task.cancel();
        } catch {
          // Ignore cancel error
        }
      }
    };
  }, [pdfDoc, containerWidth, zoom, title]);

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0B0D]">
      {/* Scrollable Canvas Host */}
      <div
        ref={containerRef}
        className={`relative flex-1 overflow-auto px-4 ${contentPaddingTopClass} ${contentPaddingBottomClass}`}
      >
        {loading && (
          <div className="flex h-full min-h-[240px] w-full items-center justify-center text-sm text-zinc-400">
            Loading PDF...
          </div>
        )}

        {!loading && errorMsg && (
          <div className="flex h-full min-h-[240px] w-full flex-col items-center justify-center gap-3 p-6 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F26522]/15 text-[#F26522]">
              <FileText className="h-6 w-6" />
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              Document Unavailable
            </h3>
            <p className="max-w-md text-sm text-zinc-400 leading-relaxed">
              This PDF document is not available right now.
            </p>
          </div>
        )}

        <div ref={pagesHostRef} className="flex flex-col items-center gap-4" />
      </div>

      {/* Bottom Shadow Gradient + Left Meta/Links + Bottom-Right Zoom Controls */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 bg-gradient-to-t from-black/95 via-black/65 to-transparent px-4 pb-4 pt-10 sm:px-6">
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          {numPages > 0 && (
            <span className="rounded-full bg-[#141418]/90 px-3 py-1 font-meta text-[10px] font-medium text-zinc-300">
              {numPages} {numPages === 1 ? 'Page' : 'Pages'}
            </span>
          )}
          {bottomLeftSlot}
        </div>

        {/* Bottom-Right Corner Zoom Controls */}
        <div className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-[#141418]/95 p-1 shadow-[0_8px_24px_rgba(0,0,0,0.55)] shrink-0">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.15).toFixed(2)))}
            aria-label="Zoom out PDF"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-zinc-200 hover:bg-[#F26522] hover:text-white transition-colors"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[42px] text-center font-mono text-[11px] font-medium tabular-nums text-zinc-200">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.0, +(z + 0.15).toFixed(2)))}
            aria-label="Zoom in PDF"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-zinc-200 hover:bg-[#F26522] hover:text-white transition-colors"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
