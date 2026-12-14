// Photos are served from Cloudflare R2, which has no download charges; Supabase
// Storage stays the upload target and every new file is mirrored to R2 within
// seconds (edge function mirror-to-r2). Listing photos use the small WebP copies
// (scripts/make-photo-sizes.mjs). If an R2 copy is missing, the image falls back
// to the original Supabase URL (fallbackImageToOriginal / installR2Fallback).
const SUPABASE_PUBLIC = "https://eitpwcnsoshweoqzusdk.supabase.co/storage/v1/object/public/";
export const R2_PUBLIC = "https://pub-dc26277784714bb891bd85b006a5c038.r2.dev/";
const STORED_WIDTHS = [320, 900, 1600];
const LISTING = "property-images/";

export function img(url: string | null | undefined, width?: number): string {
  if (!url) return "";
  if (!url.startsWith(SUPABASE_PUBLIC)) return url;
  const path = url.slice(SUPABASE_PUBLIC.length);
  if (width && path.startsWith(LISTING) && !path.startsWith(LISTING + "resized/")) {
    const w = STORED_WIDTHS.find((s) => s >= width) ?? STORED_WIDTHS[STORED_WIDTHS.length - 1];
    return `${R2_PUBLIC}${LISTING}resized/${w}/${path.slice(LISTING.length)}.webp`;
  }
  return R2_PUBLIC + path;
}

export function imgSet(url: string | null | undefined, widths = [320, 480, 640, 900]): { src: string; srcSet?: string } {
  const src = img(url, widths[widths.length - 1]);
  if (!src.startsWith(R2_PUBLIC + LISTING + "resized/")) return { src };
  const srcSet = STORED_WIDTHS.map((w) => `${img(url, w)} ${w}w`).join(", ");
  return { src, srcSet };
}

/** The Supabase URL a (possibly resized) R2 photo URL was made from. */
export function r2ToOriginal(url: string): string {
  if (!url.startsWith(R2_PUBLIC)) return url;
  const path = url.slice(R2_PUBLIC.length);
  const resized = path.match(/^property-images\/resized\/\d+\/(.+)\.webp$/);
  return SUPABASE_PUBLIC + (resized ? LISTING + resized[1] : path);
}

/**
 * Images rendered without their own onError still get the fallback: if an R2
 * photo fails and no component handled it, load the original from Supabase.
 * Runs after React's handlers so it never fights a component's own fallback.
 */
export function installR2Fallback(): void {
  document.addEventListener("error", (event) => {
    const el = event.target;
    if (!(el instanceof HTMLImageElement)) return;
    const failed = el.currentSrc || el.src;
    if (!failed.startsWith(R2_PUBLIC)) return;
    setTimeout(() => {
      if (el.dataset.originalFallbackAttempted === "true") return;
      el.dataset.originalFallbackAttempted = "true";
      el.removeAttribute("srcset");
      el.removeAttribute("sizes");
      el.src = r2ToOriginal(failed);
    }, 0);
  }, true);
}

/**
 * Recover the original photo URL from a Vercel optimizer request.
 * Older deployed pages and cached bundles can still contain /_vercel/image
 * URLs even though new renders use the public storage URL directly.
 */
export function originalImageUrl(url: string | null | undefined): string {
  if (!url) return "";
  if (url.startsWith(R2_PUBLIC)) return r2ToOriginal(url);

  try {
    const parsed = new URL(url, typeof window === "undefined" ? "https://wayzyy.com" : window.location.origin);
    if (parsed.pathname === "/_vercel/image") {
      return parsed.searchParams.get("url") || url;
    }
  } catch {
    // Keep the supplied URL if it cannot be parsed.
  }

  return url;
}

/**
 * Retry a failed optimized image once using its original public URL.
 * Returns true when a retry was started, allowing callers to defer their
 * broken-image UI until the direct request also fails.
 */
export function fallbackImageToOriginal(element: HTMLImageElement, originalUrl?: string | null): boolean {
  if (element.dataset.originalFallbackAttempted === "true") return false;

  const fallback = originalImageUrl(originalUrl || element.currentSrc || element.src);
  const failed = originalImageUrl(element.currentSrc || element.src);
  const current = element.currentSrc || element.src;
  const wasOptimized = current.includes("/_vercel/image?") || current.startsWith(R2_PUBLIC);

  if (!fallback || (!wasOptimized && fallback === failed)) return false;

  element.dataset.originalFallbackAttempted = "true";
  element.removeAttribute("srcset");
  element.removeAttribute("sizes");
  element.src = fallback;
  return true;
}
