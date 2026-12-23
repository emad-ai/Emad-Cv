export type CvDownloadResult =
  | { ok: true }
  | { ok: false; reason: 'not_pdf' | 'http_error' | 'network_error'; status?: number };

const PDF_SIGNATURE = [0x25, 0x50, 0x44, 0x46, 0x2d]; // "%PDF-"

function hasPdfSignature(bytes: Uint8Array): boolean {
  if (bytes.length < PDF_SIGNATURE.length) return false;
  return PDF_SIGNATURE.every((byte, idx) => bytes[idx] === byte);
}

/**
 * Fetches a real static PDF file with same-origin credentials and no stale cache,
 * verifies its binary "%PDF-" magic header, and triggers a clean browser download.
 * Never saves an HTML fallback or auth redirect page disguised as a .pdf file.
 */
export async function downloadVerifiedPdf(
  relativeUrl: string,
  fileName: string
): Promise<CvDownloadResult> {
  try {
    const resolvedUrl = new URL(relativeUrl, document.baseURI).toString();
    const response = await fetch(resolvedUrl, {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
    });

    if (!response.ok) {
      return { ok: false, reason: 'http_error', status: response.status };
    }

    const buffer = await response.arrayBuffer();
    const bytes = new Uint8Array(buffer);

    if (!hasPdfSignature(bytes)) {
      return { ok: false, reason: 'not_pdf' };
    }

    const blob = new Blob([bytes], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = blobUrl;
    anchor.download = fileName;
    anchor.rel = 'noopener';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    window.setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 10000);

    return { ok: true };
  } catch {
    return { ok: false, reason: 'network_error' };
  }
}
