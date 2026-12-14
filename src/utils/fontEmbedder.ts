const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';

let cachedFontEmbedCss: string | null = null;

/**
 * Fetches Google Fonts CSS and inlines all woff2 font URLs as base64 data URIs
 * so html-to-image never reads cross-origin CSSStyleSheet.cssRules directly.
 */
export async function getEmbeddedCertificateFontsCss(): Promise<string> {
  if (cachedFontEmbedCss !== null) {
    return cachedFontEmbedCss;
  }

  try {
    const res = await fetch(GOOGLE_FONTS_URL, { mode: 'cors' });
    if (!res.ok) return '';
    let cssText = await res.text();

    const urlMatches = Array.from(
      cssText.matchAll(/url\((https:\/\/[^)]+)\)/g)
    );

    const uniqueUrls = Array.from(new Set(urlMatches.map((m) => m[1])));
    const replacements = await Promise.all(
      uniqueUrls.map(async (fontUrl) => {
        try {
          const fontRes = await fetch(fontUrl, { mode: 'cors' });
          if (!fontRes.ok) return [fontUrl, fontUrl] as const;
          const blob = await fontRes.blob();
          const dataUrl = await blobToDataUrl(blob);
          return [fontUrl, dataUrl] as const;
        } catch {
          return [fontUrl, fontUrl] as const;
        }
      })
    );

    for (const [originalUrl, dataUrl] of replacements) {
      cssText = cssText.split(originalUrl).join(dataUrl);
    }

    cachedFontEmbedCss = cssText;
    return cssText;
  } catch {
    return '';
  }
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read font blob'));
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
