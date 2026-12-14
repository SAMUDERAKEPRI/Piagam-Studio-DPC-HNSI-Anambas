export type InkTone =
  | 'original'
  | 'navy'
  | 'royal'
  | 'black'
  | 'white'
  | 'ice'
  | 'gold';

export interface InkExtractionOptions {
  /** Sensitivity threshold 0..100 (higher = keeps lighter ink strokes, lower = cleaner paper removal) */
  sensitivity: number;
  /** Target ink tint color or 'original' to preserve authentic blue ink tones */
  inkColor?: InkTone;
  /** Boost contrast of extracted ink */
  contrastBoost?: number;
}

const INK_PALETTES: Record<string, [number, number, number]> = {
  navy: [15, 42, 110],
  royal: [24, 68, 168],
  black: [18, 24, 38],
  white: [255, 255, 255],
  ice: [216, 240, 255],
  gold: [246, 217, 126],
};

/**
 * Extracts pen signature or rubber stamp ink from a paper photo onto a clean
 * alpha-transparent PNG data URL and auto-trims empty margins.
 */
export async function extractTransparentInk(
  src: string,
  options: InkExtractionOptions
): Promise<string> {
  const { sensitivity = 55, inkColor = 'royal', contrastBoost = 1.25 } = options;

  const img = await loadImage(src);
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth || img.width;
  canvas.height = img.naturalHeight || img.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return src;

  ctx.drawImage(img, 0, 0);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  // Estimate background paper luminance from border pixels (median-like average of bright pixels)
  let bgR = 0;
  let bgG = 0;
  let bgB = 0;
  let bgCount = 0;
  const w = canvas.width;
  const h = canvas.height;
  const step = Math.max(1, Math.floor(Math.min(w, h) / 40));

  for (let x = 0; x < w; x += step) {
    for (const y of [2, Math.max(2, h - 3)]) {
      const idx = (y * w + x) * 4;
      bgR += data[idx];
      bgG += data[idx + 1];
      bgB += data[idx + 2];
      bgCount++;
    }
  }
  const paperR = bgCount ? bgR / bgCount : 225;
  const paperG = bgCount ? bgG / bgCount : 225;
  const paperB = bgCount ? bgB / bgCount : 225;
  const paperLum = 0.299 * paperR + 0.587 * paperG + 0.114 * paperB;

  // Map sensitivity (10..95) to luminance & chroma cutoffs
  const threshold = Math.max(18, Math.min(115, 18 + (sensitivity / 100) * 85));

  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const lumDrop = paperLum - lum;
      // Blue ink has higher B relative to R/G; neutral smudges have near-zero blue dominance
      const blueChroma = Math.max(0, b - (r * 0.65 + g * 0.35));
      const colorDist = Math.sqrt(
        (paperR - r) ** 2 + (paperG - g) ** 2 + (paperB - b) ** 2
      );

      // Ink score combines luminance drop, blue chroma, and distance from paper background
      const inkSignal = lumDrop * 0.65 + blueChroma * 1.45 + colorDist * 0.35;
      const cutoff = 125 - threshold;

      if (inkSignal <= cutoff) {
        data[i + 3] = 0;
        continue;
      }

      // Smooth alpha ramp for anti-aliased edges
      const normalized = Math.min(1, ((inkSignal - cutoff) / 55) * contrastBoost);
      const alpha = Math.round(Math.pow(normalized, 0.85) * 255);

      if (alpha < 14) {
        data[i + 3] = 0;
        continue;
      }

      if (inkColor !== 'original' && INK_PALETTES[inkColor]) {
        const [tr, tg, tb] = INK_PALETTES[inkColor];
        const isLightInk =
          inkColor === 'white' || inkColor === 'ice' || inkColor === 'gold';
        const depth = isLightInk ? 1 : Math.max(0.7, 1 - normalized * 0.25);
        data[i] = Math.round(tr * depth);
        data[i + 1] = Math.round(tg * depth);
        data[i + 2] = Math.round(tb * depth);
      } else {
        // Deepen original blue ink saturation while keeping authentic stroke shading
        data[i] = Math.max(0, Math.round(r * 0.72));
        data[i + 1] = Math.max(0, Math.round(g * 0.78));
        data[i + 2] = Math.min(255, Math.round(b * 1.05));
      }
      data[i + 3] = alpha;

      if (alpha > 28) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);

  // Auto-trim transparent margins with small breathing room
  if (maxX > minX && maxY > minY) {
    const pad = 10;
    const sx = Math.max(0, minX - pad);
    const sy = Math.max(0, minY - pad);
    const sw = Math.min(w - sx, maxX - minX + pad * 2);
    const sh = Math.min(h - sy, maxY - minY + pad * 2);

    const trimmed = document.createElement('canvas');
    trimmed.width = sw;
    trimmed.height = sh;
    const tCtx = trimmed.getContext('2d');
    if (tCtx) {
      tCtx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh);
      return trimmed.toDataURL('image/png');
    }
  }

  return canvas.toDataURL('image/png');
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}
