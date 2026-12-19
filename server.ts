import express from 'express';
import fs from 'fs';
import path from 'path';
import {Readable} from 'stream';
import {fileURLToPath} from 'url';
import {createServer as createViteServer} from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const DRIVE_ID_REGEX = /^[a-zA-Z0-9_-]{10,120}$/;

const IMAGE_EXT_RE = /\.(webp|png|jpe?g|gif|avif|bmp)$/i;
const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v|ogg)$/i;
const PDF_EXT_RE = /\.pdf$/i;

function resolveBaseUrl(req: express.Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured) {
    try {
      return new URL(configured).origin;
    } catch {
      // Fallback to request origin
    }
  }
  const forwardedProto = req.get('x-forwarded-proto')?.split(',')[0]?.trim().toLowerCase();
  const proto = forwardedProto === 'https' || forwardedProto === 'http' ? forwardedProto : req.protocol === 'https' ? 'https' : 'http';
  const rawHost = req.get('x-forwarded-host')?.split(',')[0]?.trim() || req.get('host') || '';
  const safeHost = /^[a-zA-Z0-9.-]+(?::\d{1,5})?$/.test(rawHost) ? rawHost : '';
  return safeHost ? `${proto}://${safeHost}` : `http://localhost:${PORT}`;
}

function injectSeoUrls(html: string, baseUrl: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const ogImagePath = '/assets/aistudio/Gemini_Generated_Image_y3v6uy3v6uy3v6uy_56936a14.webp';
  const ogImageAbs = `${cleanBase}${ogImagePath}`;

  return html
    .replace(
      '<!-- seo-canonical-placeholder -->',
      `<link rel="canonical" href="${cleanBase}/" />`,
    )
    .replace('<meta property="og:url" content="" />', `<meta property="og:url" content="${cleanBase}/" />`)
    .replaceAll(`content="${ogImagePath}"`, `content="${ogImageAbs}"`)
    .replaceAll(`"image": "${ogImagePath}"`, `"image": "${ogImageAbs}"`);
}

interface ParsedFolderItem {
  id: string;
  name: string;
}

interface FolderCacheEntry {
  expiresAt: number;
  payload: {
    folderId: string;
    mainImage: string | null;
    images: {id: string; name: string; url: string; fallbackUrl: string}[];
    videos: {id: string; name: string; url: string; embedUrl: string}[];
    pdfs: {id: string; name: string; url: string}[];
  };
}

const folderCache = new Map<string, FolderCacheEntry>();

function extractFolderId(raw: string): string | null {
  const trimmed = raw.trim();
  if (DRIVE_ID_REGEX.test(trimmed)) return trimmed;
  const match = trimmed.match(/\/folders\/([a-zA-Z0-9_-]{10,120})/i);
  return match ? match[1] : null;
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function parseEmbeddedFolderHtml(html: string): ParsedFolderItem[] {
  const items: ParsedFolderItem[] = [];
  const seenIds = new Set<string>();

  // Pattern 1: Google Drive embeddedfolderview flip-entry blocks
  const entryRe =
    /<div[^>]+class="[^"]*flip-entry[^"]*"[^>]+id="entry-([a-zA-Z0-9_-]{10,120})"[^>]*>[\s\S]*?<div[^>]+class="[^"]*flip-entry-title[^"]*"[^>]*>([\s\S]*?)<\/div>/gi;

  let m: RegExpExecArray | null;
  while ((m = entryRe.exec(html)) !== null) {
    const id = m[1];
    const name = decodeHtmlEntities(m[2].replace(/<[^>]+>/g, '').trim());
    if (DRIVE_ID_REGEX.test(id) && name && !seenIds.has(id)) {
      seenIds.add(id);
      items.push({id, name});
    }
  }

  // Pattern 2: Fallback link + title scan if class layout differs
  if (items.length === 0) {
    const linkTitleRe =
      /href="https:\/\/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{10,120})\/[^"]*"[\s\S]{0,400}?class="[^"]*flip-entry-title[^"]*"[^>]*>([\s\S]*?)<\/div>/gi;
    while ((m = linkTitleRe.exec(html)) !== null) {
      const id = m[1];
      const name = decodeHtmlEntities(m[2].replace(/<[^>]+>/g, '').trim());
      if (DRIVE_ID_REGEX.test(id) && name && !seenIds.has(id)) {
        seenIds.add(id);
        items.push({id, name});
      }
    }
  }

  return items;
}

async function fetchDriveDownloadResponse(fileId: string, rangeHeader?: string) {
  const headers: Record<string, string> = {
    'User-Agent': 'Mozilla/5.0 (compatible; PortfolioMediaProxy/1.0)',
  };
  if (rangeHeader) {
    headers.Range = rangeHeader;
  }

  const initialUrl = `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}`;
  let response = await fetch(initialUrl, {headers, redirect: 'follow'});
  let contentType = response.headers.get('content-type') || '';

  // Handle Google Drive virus-scan / large-file confirmation HTML page automatically
  if (contentType.includes('text/html')) {
    const html = await response.text();
    const actionMatch = html.match(/action="([^"]*usercontent\.google\.com\/download[^"]*)"/i);

    if (actionMatch) {
      const url = new URL(decodeHtmlEntities(actionMatch[1]));
      url.searchParams.set('id', fileId);
      url.searchParams.set('export', 'download');

      const inputTags = html.match(/<input\b[^>]*>/gi) || [];
      for (const tag of inputTags) {
        const nameMatch = tag.match(/\bname="([^"]+)"/i);
        const valMatch = tag.match(/\bvalue="([^"]*)"/i);
        if (nameMatch && valMatch && nameMatch[1] !== 'id' && nameMatch[1] !== 'export') {
          url.searchParams.set(nameMatch[1], decodeHtmlEntities(valMatch[1]));
        }
      }

      response = await fetch(url.toString(), {headers, redirect: 'follow'});
      contentType = response.headers.get('content-type') || '';
    } else {
      const fallbackConfirm = html.match(/confirm=([0-9A-Za-z_-]+)/);
      if (fallbackConfirm) {
        const confirmUrl = `https://drive.google.com/uc?export=download&confirm=${encodeURIComponent(
          fallbackConfirm[1],
        )}&id=${encodeURIComponent(fileId)}`;
        response = await fetch(confirmUrl, {headers, redirect: 'follow'});
        contentType = response.headers.get('content-type') || '';
      }
    }

    if (contentType.includes('text/html')) {
      const directUserContentUrl = `https://drive.usercontent.google.com/download?id=${encodeURIComponent(
        fileId,
      )}&export=download&confirm=t`;
      response = await fetch(directUserContentUrl, {headers, redirect: 'follow'});
    }
  }

  return response;
}

async function startServer() {
  const app = express();

  // API 1: List public Google Drive folder contents (main.webp, gallery images, videos, PDFs)
  app.get('/api/gdrive/folder', async (req, res) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    const folderId = extractFolderId(rawUrl);

    if (!folderId || !DRIVE_ID_REGEX.test(folderId)) {
      res.status(400).json({error: 'Invalid Google Drive folder URL or ID.'});
      return;
    }

    const cached = folderCache.get(folderId);
    if (cached && cached.expiresAt > Date.now()) {
      res.json(cached.payload);
      return;
    }

    try {
      const embedUrl = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}#list`;
      const driveRes = await fetch(embedUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; PortfolioFolderReader/1.0)',
        },
        redirect: 'follow',
      });

      if (!driveRes.ok) {
        res.status(502).json({error: 'Unable to access public Google Drive folder.'});
        return;
      }

      const html = await driveRes.text();
      const entries = parseEmbeddedFolderHtml(html);

      const images: {id: string; name: string; url: string; fallbackUrl: string}[] = [];
      const videos: {id: string; name: string; url: string; embedUrl: string}[] = [];
      const pdfs: {id: string; name: string; url: string}[] = [];

      for (const entry of entries) {
        if (IMAGE_EXT_RE.test(entry.name)) {
          images.push({
            id: entry.id,
            name: entry.name,
            url: `https://lh3.googleusercontent.com/d/${entry.id}=w1800`,
            fallbackUrl: `/api/gdrive/file/${entry.id}`,
          });
        } else if (VIDEO_EXT_RE.test(entry.name)) {
          videos.push({
            id: entry.id,
            name: entry.name,
            url: `/api/gdrive/file/${entry.id}`,
            embedUrl: `https://drive.google.com/file/d/${entry.id}/preview`,
          });
        } else if (PDF_EXT_RE.test(entry.name)) {
          pdfs.push({
            id: entry.id,
            name: entry.name,
            url: `/api/gdrive/file/${entry.id}`,
          });
        }
      }

      // Prioritize `main.webp` (or any file starting with `main.`) first
      images.sort((a, b) => {
        const aIsMain = /^main\.webp$/i.test(a.name) ? 0 : /^main\./i.test(a.name) ? 1 : 2;
        const bIsMain = /^main\.webp$/i.test(b.name) ? 0 : /^main\./i.test(b.name) ? 1 : 2;
        if (aIsMain !== bIsMain) return aIsMain - bIsMain;
        return a.name.localeCompare(b.name, undefined, {numeric: true});
      });

      const payload = {
        folderId,
        mainImage: images[0]?.url ?? null,
        images,
        videos,
        pdfs,
      };

      folderCache.set(folderId, {
        expiresAt: Date.now() + 60_000,
        payload,
      });

      res.json(payload);
    } catch {
      res.status(502).json({error: 'Failed to read Google Drive folder.'});
    }
  });

  // API 2: Same-origin proxy for public Google Drive files (PDFs, videos with Range support, fallback images)
  app.get('/api/gdrive/file/:id', async (req, res) => {
    const fileId = req.params.id;
    if (!DRIVE_ID_REGEX.test(fileId)) {
      res.status(400).json({error: 'Invalid Google Drive file ID.'});
      return;
    }

    try {
      const rangeHeader = typeof req.headers.range === 'string' ? req.headers.range : undefined;
      const upstream = await fetchDriveDownloadResponse(fileId, rangeHeader);

      if (!upstream.ok && upstream.status !== 206) {
        res.status(upstream.status).json({error: 'Unable to fetch Google Drive file.'});
        return;
      }

      res.status(upstream.status);

      const passthroughHeaders = [
        'content-type',
        'content-length',
        'content-range',
        'accept-ranges',
        'content-disposition',
      ];
      for (const key of passthroughHeaders) {
        const val = upstream.headers.get(key);
        if (val) res.setHeader(key, val);
      }
      res.setHeader('Cache-Control', 'public, max-age=300');

      if (!upstream.body) {
        res.end();
        return;
      }

      const nodeStream = Readable.fromWeb(upstream.body as Parameters<typeof Readable.fromWeb>[0]);
      nodeStream.on('error', () => {
        if (!res.headersSent) res.status(502);
        res.end();
      });
      nodeStream.pipe(res);
    } catch {
      if (!res.headersSent) {
        res.status(502).json({error: 'Error streaming Google Drive file.'});
      }
    }
  });

  // SEO / GEO / AEO dynamic routes (absolute URLs using APP_URL or request origin)
  app.get('/robots.txt', (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    res.type('text/plain; charset=utf-8').send(
      [
        'User-agent: *',
        'Allow: /',
        '',
        '# AI & Generative Engine Crawlers (GEO / AEO)',
        'User-agent: GPTBot',
        'Allow: /',
        '',
        'User-agent: OAI-SearchBot',
        'Allow: /',
        '',
        'User-agent: ChatGPT-User',
        'Allow: /',
        '',
        'User-agent: ClaudeBot',
        'Allow: /',
        '',
        'User-agent: PerplexityBot',
        'Allow: /',
        '',
        'User-agent: Google-Extended',
        'Allow: /',
        '',
        'User-agent: Applebot-Extended',
        'Allow: /',
        '',
        `Sitemap: ${baseUrl}/sitemap.xml`,
        '',
      ].join('\n'),
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    res.type('application/xml; charset=utf-8').send(
      [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        '  <url>',
        `    <loc>${baseUrl}/</loc>`,
        '    <lastmod>2026-12-19</lastmod>',
        '    <changefreq>monthly</changefreq>',
        '    <priority>1.0</priority>',
        '  </url>',
        '</urlset>',
        '',
      ].join('\n'),
    );
  });

  app.get('/llms.txt', (_req, res) => {
    const llmsPath =
      process.env.NODE_ENV === 'production'
        ? path.resolve(__dirname, 'dist', 'llms.txt')
        : path.resolve(__dirname, 'public', 'llms.txt');
    if (fs.existsSync(llmsPath)) {
      res.type('text/plain; charset=utf-8').sendFile(llmsPath);
      return;
    }
    res.status(404).type('text/plain').send('Not found');
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath, {index: false}));
    app.use((req, res) => {
      const htmlPath = path.join(distPath, 'index.html');
      const html = fs.readFileSync(htmlPath, 'utf-8');
      res
        .status(200)
        .set({'Content-Type': 'text/html; charset=utf-8'})
        .send(injectSeoUrls(html, resolveBaseUrl(req)));
    });
  } else {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
    app.use(async (req, res, next) => {
      if (req.originalUrl.startsWith('/api/')) {
        next();
        return;
      }
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let html = fs.readFileSync(templatePath, 'utf-8');
        html = await vite.transformIndexHtml(req.originalUrl, html);
        html = injectSeoUrls(html, resolveBaseUrl(req));
        res.status(200).set({'Content-Type': 'text/html; charset=utf-8'}).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
  });
}

startServer();
