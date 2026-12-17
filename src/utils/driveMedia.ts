/**
 * Utilities for resolving Google Drive share links (files & folders) as well as
 * regular URLs / local assets into browser-ready image, video, and PDF sources.
 */

const DRIVE_ID_PATTERN = /^[a-zA-Z0-9_-]{10,120}$/;

/**
 * Extracts a Google Drive File ID from URLs like:
 * - https://drive.google.com/file/d/FILE_ID/view?usp=sharing
 * - https://drive.google.com/open?id=FILE_ID
 * - https://drive.google.com/uc?id=FILE_ID&export=download
 * - https://lh3.googleusercontent.com/d/FILE_ID
 */
export function extractDriveFileId(input?: string): string | null {
  if (!input) return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  // Ignore folder links when looking for a file ID
  if (/\/folders\//i.test(trimmed)) return null;

  if (DRIVE_ID_PATTERN.test(trimmed)) {
    return trimmed;
  }

  const fileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]{10,120})/i);
  if (fileMatch) return fileMatch[1];

  const lh3Match = trimmed.match(/googleusercontent\.com\/d\/([a-zA-Z0-9_-]{10,120})/i);
  if (lh3Match) return lh3Match[1];

  const proxyMatch = trimmed.match(/\/api\/gdrive\/file\/([a-zA-Z0-9_-]{10,120})/i);
  if (proxyMatch) return proxyMatch[1];

  try {
    const parsed = new URL(trimmed);
    const idParam = parsed.searchParams.get('id');
    if (idParam && DRIVE_ID_PATTERN.test(idParam)) {
      return idParam;
    }
  } catch {
    // Not a full URL
  }

  return null;
}

/**
 * Extracts a Google Drive Folder ID from URLs like:
 * - https://drive.google.com/drive/folders/FOLDER_ID?usp=sharing
 * - https://drive.google.com/drive/u/0/folders/FOLDER_ID
 */
export function extractDriveFolderId(input?: string): string | null {
  if (!input) return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  const folderMatch = trimmed.match(/\/folders\/([a-zA-Z0-9_-]{10,120})/i);
  if (folderMatch) return folderMatch[1];

  return null;
}

export function isDriveVideoUrl(input?: string): boolean {
  if (!input) return false;
  return Boolean(extractDriveFileId(input)) || /\.(mp4|webm|mov|m4v)(\?|$)/i.test(input);
}

/**
 * Converts a Google Drive image link into a fast direct CDN image URL.
 * Local paths and standard URLs pass through unchanged.
 */
export function resolveDriveImageUrl(input?: string, width = 1800): string {
  if (!input) return '';
  if (extractDriveFolderId(input)) return '';
  const id = extractDriveFileId(input);
  if (id) {
    return `https://lh3.googleusercontent.com/d/${id}=w${width}`;
  }
  return input;
}

/**
 * Same-origin proxy fallback if direct Google CDN image URL is blocked by browser privacy rules.
 */
export function getDriveImageProxyFallback(input?: string): string | null {
  if (!input) return null;
  const id = extractDriveFileId(input);
  return id ? `/api/gdrive/file/${id}` : null;
}

/**
 * Converts a Google Drive PDF link into our same-origin streaming proxy URL so
 * pdfjs-dist can fetch bytes cleanly without CORS errors.
 */
export function resolveDrivePdfUrl(input?: string): string {
  if (!input) return '';
  if (extractDriveFolderId(input)) return '';
  const id = extractDriveFileId(input);
  if (id) {
    return `/api/gdrive/file/${id}`;
  }
  return input;
}

/**
 * Converts a Google Drive video link into our Range-capable same-origin streaming URL.
 */
export function resolveDriveVideoUrl(input?: string): string {
  if (!input) return '';
  const id = extractDriveFileId(input);
  if (id) {
    return `/api/gdrive/file/${id}`;
  }
  return input;
}

/**
 * Optional Google Drive embedded player fallback URL for very large videos.
 */
export function getDriveVideoEmbedFallback(input?: string): string | null {
  if (!input) return null;
  const id = extractDriveFileId(input);
  return id ? `https://drive.google.com/file/d/${id}/preview` : null;
}

export interface DriveFolderMedia {
  folderId: string;
  mainImage: string | null;
  images: {id: string; name: string; url: string; fallbackUrl: string}[];
  videos: {id: string; name: string; url: string; embedUrl: string}[];
  pdfs: {id: string; name: string; url: string}[];
}

export async function fetchDriveFolderMedia(
  driveFolderUrl: string,
): Promise<DriveFolderMedia | null> {
  try {
    const res = await fetch(`/api/gdrive/folder?url=${encodeURIComponent(driveFolderUrl)}`);
    if (!res.ok) return null;
    return (await res.json()) as DriveFolderMedia;
  } catch {
    return null;
  }
}
