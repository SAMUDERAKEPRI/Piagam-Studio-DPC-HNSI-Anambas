import { useCallback, useEffect, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import {
  Download,
  Maximize2,
  Minimize2,
  Printer,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react';
import {
  ActiveOverlayKey,
  CertificateCanvas,
} from './components/CertificateCanvas';
import { StudioSidebar } from './components/StudioSidebar';
import {
  CertificateData,
  CertificateDesignSettings,
  DEFAULT_CERTIFICATE_DATA,
  DEFAULT_DESIGN_SETTINGS,
  OverlayTransform,
  SavedRecipient,
} from './types/certificate';
import { extractTransparentInk } from './utils/inkExtractor';
import { getEmbeddedCertificateFontsCss } from './utils/fontEmbedder';

const SIGNATURE_ASSET_URL = './assets/aistudio/tt_agustar_16c95df8.jpeg';
const STAMP_ASSET_URL = './assets/aistudio/stempel_hnsi_kka_60fc393b.jpeg';

const STORAGE_KEY_STATE = 'piagam_hnsi_studio_state_v3';
const STORAGE_KEY_RECIPIENTS = 'piagam_hnsi_recipients_v1';

function loadSavedState(): {
  data: CertificateData;
  design: CertificateDesignSettings;
} {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_STATE);
    if (!raw) {
      return {
        data: DEFAULT_CERTIFICATE_DATA,
        design: DEFAULT_DESIGN_SETTINGS,
      };
    }
    const parsed = JSON.parse(raw);
    return {
      data: { ...DEFAULT_CERTIFICATE_DATA, ...(parsed.data || {}) },
      design: {
        ...DEFAULT_DESIGN_SETTINGS,
        ...(parsed.design || {}),
        stampTransform: {
          ...DEFAULT_DESIGN_SETTINGS.stampTransform,
          ...(parsed.design?.stampTransform || {}),
        },
        signatureTransform: {
          ...DEFAULT_DESIGN_SETTINGS.signatureTransform,
          ...(parsed.design?.signatureTransform || {}),
        },
      },
    };
  } catch {
    return {
      data: DEFAULT_CERTIFICATE_DATA,
      design: DEFAULT_DESIGN_SETTINGS,
    };
  }
}

function loadSavedRecipients(): SavedRecipient[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_RECIPIENTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const initial = loadSavedState();
  const [data, setData] = useState<CertificateData>(initial.data);
  const [design, setDesign] = useState<CertificateDesignSettings>(initial.design);
  const [recipients, setRecipients] = useState<SavedRecipient[]>(loadSavedRecipients);

  const [processedSignatureUrl, setProcessedSignatureUrl] = useState<string | null>(
    null
  );
  const [processedStampUrl, setProcessedStampUrl] = useState<string | null>(null);

  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlayKey>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [fitZoom, setFitZoom] = useState(0.68);
  const [manualZoom, setManualZoom] = useState<number | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const certificateRef = useRef<HTMLDivElement | null>(null);

  const effectiveZoom = manualZoom ?? fitZoom;
  const baseWidth = design.orientation === 'portrait' ? 794 : 1123;
  const baseHeight = design.orientation === 'portrait' ? 1123 : 794;

  // Persist workspace state locally
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY_STATE,
        JSON.stringify({ data, design })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [data, design]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_RECIPIENTS, JSON.stringify(recipients));
    } catch {
      // Ignore storage quota errors
    }
  }, [recipients]);

  // Process signature background removal
  useEffect(() => {
    let cancelled = false;
    const src = design.customSignatureSrc || SIGNATURE_ASSET_URL;
    extractTransparentInk(src, {
      sensitivity: design.signatureSensitivity,
      inkColor: design.inkTone,
      contrastBoost: 1.35,
    })
      .then((url) => {
        if (!cancelled) setProcessedSignatureUrl(url);
      })
      .catch(() => {
        if (!cancelled) setProcessedSignatureUrl(src);
      });
    return () => {
      cancelled = true;
    };
  }, [design.customSignatureSrc, design.signatureSensitivity, design.inkTone]);

  // Process stamp background removal when scan mode is active
  useEffect(() => {
    if (design.stampMode !== 'scan') return;
    let cancelled = false;
    const src = design.customStampSrc || STAMP_ASSET_URL;
    extractTransparentInk(src, {
      sensitivity: design.stampSensitivity,
      inkColor: design.inkTone,
      contrastBoost: 1.3,
    })
      .then((url) => {
        if (!cancelled) setProcessedStampUrl(url);
      })
      .catch(() => {
        if (!cancelled) setProcessedStampUrl(src);
      });
    return () => {
      cancelled = true;
    };
  }, [
    design.stampMode,
    design.customStampSrc,
    design.stampSensitivity,
    design.inkTone,
  ]);

  // Auto-calculate best fit zoom inside artboard viewport
  const recomputeFitZoom = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const padX = 64;
    const padY = 88;
    const availW = Math.max(320, el.clientWidth - padX);
    const availH = Math.max(320, el.clientHeight - padY);
    const ratio = Math.min(availW / baseWidth, availH / baseHeight, 1);
    setFitZoom(Number(Math.max(0.28, ratio).toFixed(2)));
  }, [baseWidth, baseHeight]);

  useEffect(() => {
    recomputeFitZoom();
    const el = viewportRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => recomputeFitZoom());
    ro.observe(el);
    return () => ro.disconnect();
  }, [recomputeFitZoom, previewMode]);

  // Sync @page print orientation dynamically
  useEffect(() => {
    const styleId = 'piagam-dynamic-print-page';
    let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `@media print { @page { size: A4 ${design.orientation}; margin: 0; } }`;
  }, [design.orientation]);

  const handleChangeData = (patch: Partial<CertificateData>) => {
    setData((prev) => ({ ...prev, ...patch }));
  };

  const handleChangeDesign = (patch: Partial<CertificateDesignSettings>) => {
    setDesign((prev) => ({ ...prev, ...patch }));
  };

  const handleUpdateTransform = (
    target: 'stamp' | 'signature',
    next: OverlayTransform
  ) => {
    setDesign((prev) =>
      target === 'stamp'
        ? { ...prev, stampTransform: next }
        : { ...prev, signatureTransform: next }
    );
  };

  const handleResetOverlay = (target: 'stamp' | 'signature') => {
    setDesign((prev) =>
      target === 'stamp'
        ? { ...prev, stampTransform: DEFAULT_DESIGN_SETTINGS.stampTransform }
        : {
            ...prev,
            signatureTransform: DEFAULT_DESIGN_SETTINGS.signatureTransform,
          }
    );
  };

  const handleSaveRecipient = () => {
    const newItem: SavedRecipient = {
      id: `${Date.now()}`,
      recipientName: data.recipientName,
      recipientRole: data.recipientRole,
      certificateNumber: data.certificateNumber,
      citationBody: data.citationBody,
    };
    setRecipients((prev) => [newItem, ...prev]);
  };

  const handleLoadRecipient = (item: SavedRecipient) => {
    setData((prev) => ({
      ...prev,
      recipientName: item.recipientName,
      recipientRole: item.recipientRole,
      certificateNumber: item.certificateNumber,
      citationBody: item.citationBody || prev.citationBody,
    }));
  };

  const handleDeleteRecipient = (id: string) => {
    setRecipients((prev) => prev.filter((r) => r.id !== id));
  };

  const handleResetAll = () => {
    setData(DEFAULT_CERTIFICATE_DATA);
    setDesign(DEFAULT_DESIGN_SETTINGS);
    setActiveOverlay(null);
    setManualZoom(null);
  };

  const handleExportPng = async () => {
    if (!certificateRef.current) return;
    setExportError(null);
    setActiveOverlay(null);
    setIsExporting(true);

    try {
      // Wait two frames so selection dashed outline disappears cleanly before capture
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const fontEmbedCSS = await getEmbeddedCertificateFontsCss();
      const dataUrl = await toPng(certificateRef.current, {
        cacheBust: true,
        pixelRatio: 3,
        width: baseWidth,
        height: baseHeight,
        ...(fontEmbedCSS ? { fontEmbedCSS } : { skipFonts: true }),
        filter: (node) => {
          if (node instanceof HTMLElement && node.classList.contains('no-print')) {
            return false;
          }
          return true;
        },
      });

      const safeName = (data.recipientName || 'piagam-hnsi')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const link = document.createElement('a');
      link.download = `piagam-${safeName}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      setExportError('Gagal mengekspor PNG. Gunakan Cetak / Simpan PDF sebagai alternatif.');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    setActiveOverlay(null);
    window.setTimeout(() => {
      window.print();
    }, 60);
  };

  return (
    <div className="print-reset-layout flex h-screen w-full flex-col overflow-hidden bg-slate-100 text-slate-900">
      {/* Top Studio Header Bar (3-zone Top Bar Contract) */}
      <header className="no-print flex h-14 shrink-0 items-center justify-between gap-8 border-b border-slate-200 bg-white px-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setPreviewMode(false);
          }}
          className="font-sans text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          Piagam Studio
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => setPreviewMode(false)}
            className={`transition-colors whitespace-nowrap shrink-0 ${
              !previewMode
                ? 'text-slate-900 underline underline-offset-8 decoration-2'
                : 'hover:text-slate-900'
            }`}
          >
            Editor Desain
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveOverlay(null);
              setPreviewMode(true);
            }}
            className={`transition-colors whitespace-nowrap shrink-0 ${
              previewMode
                ? 'text-slate-900 underline underline-offset-8 decoration-2'
                : 'hover:text-slate-900'
            }`}
          >
            Pratinjau Penuh
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
          >
            Cetak / PDF
          </button>
          <button
            type="button"
            onClick={handleResetAll}
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
          >
            Reset Desain
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handleExportPng}
            disabled={isExporting}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{isExporting ? 'Memproses HD...' : 'Unduh PNG HD'}</span>
          </button>
        </div>
      </header>

      {/* Main Studio Workspace */}
      <div className="print-reset-layout flex min-h-0 flex-1 flex-col lg:flex-row">
        {!previewMode && (
          <StudioSidebar
            data={data}
            design={design}
            activeOverlay={activeOverlay}
            recipients={recipients}
            onChangeData={handleChangeData}
            onChangeDesign={handleChangeDesign}
            onUpdateTransform={handleUpdateTransform}
            onSelectOverlay={setActiveOverlay}
            onResetOverlay={handleResetOverlay}
            onSaveRecipient={handleSaveRecipient}
            onLoadRecipient={handleLoadRecipient}
            onDeleteRecipient={handleDeleteRecipient}
            onResetAll={handleResetAll}
          />
        )}

        {/* Center Artboard Canvas Viewport */}
        <main
          ref={viewportRef}
          className="print-reset-layout studio-grid-bg relative flex min-h-0 flex-1 items-center justify-center overflow-auto p-6 sm:p-8"
        >
          {exportError && (
            <div className="no-print absolute top-4 left-1/2 z-30 -translate-x-1/2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-medium text-rose-700 shadow-sm">
              {exportError}
            </div>
          )}

          {/* Scaled Certificate Wrapper */}
          <div
            className="print-reset-layout relative flex items-center justify-center transition-transform duration-150 ease-out"
            style={{
              width: `${Math.round(baseWidth * effectiveZoom)}px`,
              height: `${Math.round(baseHeight * effectiveZoom)}px`,
            }}
          >
            <div
              style={{
                width: `${baseWidth}px`,
                height: `${baseHeight}px`,
                transform: `scale(${effectiveZoom})`,
                transformOrigin: 'top left',
              }}
              className="absolute top-0 left-0 print-only-canvas"
            >
              <CertificateCanvas
                canvasRef={certificateRef}
                data={data}
                design={design}
                processedStampUrl={processedStampUrl}
                processedSignatureUrl={processedSignatureUrl}
                zoom={effectiveZoom}
                interactive={!previewMode}
                activeOverlay={activeOverlay}
                onSelectOverlay={setActiveOverlay}
                onUpdateTransform={handleUpdateTransform}
              />
            </div>
          </div>

          {/* Floating Bottom Artboard Controls */}
          <div className="no-print fixed bottom-4 right-5 z-30 flex items-center gap-1 rounded-xl border border-slate-200 bg-white/95 px-2 py-1.5 shadow-md backdrop-blur-sm">
            <button
              type="button"
              onClick={() =>
                setManualZoom(
                  Number(Math.max(0.3, effectiveZoom - 0.1).toFixed(2))
                )
              }
              aria-label="Perkecil kanvas"
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setManualZoom(null)}
              title="Sesuaikan otomatis ke layar"
              className="min-w-[54px] rounded-md px-2 py-1 font-mono text-xs font-medium tabular-nums text-slate-700 hover:bg-slate-100"
            >
              {Math.round(effectiveZoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() =>
                setManualZoom(
                  Number(Math.min(1.4, effectiveZoom + 0.1).toFixed(2))
                )
              }
              aria-label="Perbesar kanvas"
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              <ZoomIn className="h-4 w-4" />
            </button>

            <div className="mx-1 h-4 w-px bg-slate-200" />

            <button
              type="button"
              onClick={() => setManualZoom(null)}
              aria-label="Sesuaikan ukuran layar"
              title="Sesuaikan Layar"
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveOverlay(null);
                setPreviewMode((v) => !v);
              }}
              aria-label={previewMode ? 'Keluar pratinjau penuh' : 'Pratinjau penuh'}
              title={previewMode ? 'Tampilkan Editor' : 'Pratinjau Penuh'}
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              {previewMode ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              aria-label="Cetak atau Simpan PDF"
              title="Cetak / Simpan PDF"
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              <Printer className="h-4 w-4" />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
