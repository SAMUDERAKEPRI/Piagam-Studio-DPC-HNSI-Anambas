import React, { useState } from 'react';
import {
  FileText,
  Palette,
  Stamp,
  RotateCcw,
  Upload,
  Plus,
  Trash2,
  Check,
  Users,
} from 'lucide-react';
import {
  CertificateData,
  CertificateDesignSettings,
  CertificateThemeId,
  OverlayTransform,
  SavedRecipient,
  THEME_PALETTES,
} from '../types/certificate';
import { ActiveOverlayKey } from './CertificateCanvas';

type InspectorTab = 'content' | 'stamp' | 'design';

interface StudioSidebarProps {
  data: CertificateData;
  design: CertificateDesignSettings;
  activeOverlay: ActiveOverlayKey;
  recipients: SavedRecipient[];
  onChangeData: (patch: Partial<CertificateData>) => void;
  onChangeDesign: (patch: Partial<CertificateDesignSettings>) => void;
  onUpdateTransform: (target: 'stamp' | 'signature', next: OverlayTransform) => void;
  onSelectOverlay: (key: ActiveOverlayKey) => void;
  onResetOverlay: (target: 'stamp' | 'signature') => void;
  onSaveRecipient: () => void;
  onLoadRecipient: (item: SavedRecipient) => void;
  onDeleteRecipient: (id: string) => void;
  onResetAll: () => void;
}

export const StudioSidebar: React.FC<StudioSidebarProps> = ({
  data,
  design,
  activeOverlay,
  recipients,
  onChangeData,
  onChangeDesign,
  onUpdateTransform,
  onSelectOverlay,
  onResetOverlay,
  onSaveRecipient,
  onLoadRecipient,
  onDeleteRecipient,
  onResetAll,
}) => {
  const [tab, setTab] = useState<InspectorTab>('content');
  const [justSaved, setJustSaved] = useState(false);

  const handleUploadFile = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'customStampSrc' | 'customSignatureSrc'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        if (field === 'customStampSrc') {
          onChangeDesign({ customStampSrc: reader.result, stampMode: 'scan' });
        } else {
          onChangeDesign({ customSignatureSrc: reader.result, signatureMode: 'scan' });
        }
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSaveClick = () => {
    onSaveRecipient();
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1600);
  };

  return (
    <aside className="no-print flex h-full w-full flex-col border-r border-slate-200 bg-white lg:w-[356px] lg:shrink-0">
      {/* Studio Tab Switcher */}
      <div className="border-b border-slate-200 px-4 pt-3 pb-3">
        <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setTab('content')}
            className={`flex items-center justify-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              tab === 'content'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Teks</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('stamp')}
            className={`flex items-center justify-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              tab === 'stamp'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Stamp className="h-3.5 w-3.5" />
            <span>Stempel & TTD</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('design')}
            className={`flex items-center justify-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              tab === 'design'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Palette className="h-3.5 w-3.5" />
            <span>Tema & Daftar</span>
          </button>
        </div>
      </div>

      {/* Scrollable Inspector Body */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {tab === 'content' && (
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Judul Piagam
              </label>
              <input
                type="text"
                value={data.title}
                onChange={(e) => onChangeData({ title: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Deskripsi / Instansi di Bawah Judul
              </label>
              <textarea
                rows={2}
                value={data.titleSubtitle}
                onChange={(e) => onChangeData({ titleSubtitle: e.target.value })}
                className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2 text-xs leading-relaxed text-slate-900 focus:border-slate-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Nomor Surat / Piagam
              </label>
              <input
                type="text"
                value={data.certificateNumber}
                onChange={(e) => onChangeData({ certificateNumber: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none"
              />
            </div>

            <div className="border-t border-slate-100 pt-3">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Kalimat Pengantar
              </label>
              <input
                type="text"
                value={data.recipientIntro}
                onChange={(e) => onChangeData({ recipientIntro: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700">
                  Nama Penerima
                </label>
                <span className="font-mono text-xs tabular-nums text-slate-500">
                  {design.recipientNameSize}px
                </span>
              </div>
              <input
                type="text"
                value={data.recipientName}
                onChange={(e) => onChangeData({ recipientName: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-900 focus:border-slate-400 focus:outline-none"
              />
              <input
                type="range"
                min={26}
                max={48}
                step={1}
                value={design.recipientNameSize}
                onChange={(e) =>
                  onChangeDesign({ recipientNameSize: Number(e.target.value) })
                }
                aria-label="Ukuran huruf nama penerima"
                className="mt-2 w-full accent-slate-800"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Jabatan / Instansi Penerima
              </label>
              <input
                type="text"
                value={data.recipientRole}
                onChange={(e) => onChangeData({ recipientRole: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700">
                  Uraian Penghargaan
                </label>
                <span className="font-mono text-xs tabular-nums text-slate-500">
                  {design.citationSize}px
                </span>
              </div>
              <textarea
                rows={3}
                value={data.citationBody}
                onChange={(e) => onChangeData({ citationBody: e.target.value })}
                className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm leading-relaxed text-slate-900 focus:border-slate-400 focus:outline-none"
              />
              <input
                type="range"
                min={14}
                max={21}
                step={0.5}
                value={design.citationSize}
                onChange={(e) =>
                  onChangeDesign({ citationSize: Number(e.target.value) })
                }
                aria-label="Ukuran huruf uraian penghargaan"
                className="mt-1.5 w-full accent-slate-800"
              />
            </div>

            <div className="border-t border-slate-100 pt-3 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Tempat & Tanggal
                </label>
                <input
                  type="text"
                  value={data.placeAndDate}
                  onChange={(e) => onChangeData({ placeAndDate: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Kop Penandatangan (3 Baris)
                </label>
                <div className="space-y-1.5">
                  <input
                    type="text"
                    value={data.orgLine1}
                    onChange={(e) => onChangeData({ orgLine1: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-900 focus:border-slate-400 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={data.orgLine2}
                    onChange={(e) => onChangeData({ orgLine2: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-900 focus:border-slate-400 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={data.orgLine3}
                    onChange={(e) => onChangeData({ orgLine3: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-900 focus:border-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Jabatan Atas
                  </label>
                  <input
                    type="text"
                    value={data.signerTitleTop}
                    onChange={(e) => onChangeData({ signerTitleTop: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Nama Ketua
                  </label>
                  <input
                    type="text"
                    value={data.signerName}
                    onChange={(e) => onChangeData({ signerName: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              <label className="flex items-center justify-between pt-1 text-xs font-medium text-slate-700">
                <span>Garis bawah tanda tangan</span>
                <input
                  type="checkbox"
                  checked={data.showSignatureLine}
                  onChange={(e) =>
                    onChangeData({ showSignatureLine: e.target.checked })
                  }
                  className="h-4 w-4 rounded accent-slate-800"
                />
              </label>

              <label className="flex items-center justify-between text-xs font-medium text-slate-700">
                <span>Tampilkan jabatan di bawah nama</span>
                <input
                  type="checkbox"
                  checked={data.showSignerTitleBottom}
                  onChange={(e) =>
                    onChangeData({ showSignerTitleBottom: e.target.checked })
                  }
                  className="h-4 w-4 rounded accent-slate-800"
                />
              </label>

              {data.showSignerTitleBottom && (
                <input
                  type="text"
                  value={data.signerTitleBottom}
                  onChange={(e) => onChangeData({ signerTitleBottom: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-slate-400 focus:outline-none"
                />
              )}
            </div>
          </div>
        )}

        {tab === 'stamp' && (
          <div className="space-y-5">
            <p className="text-xs leading-relaxed text-slate-500">
              Seret langsung stempel atau tanda tangan di atas kanvas, atau atur posisi presisinya di bawah ini.
            </p>

            {/* Stamp Section */}
            <section className="space-y-3 border-b border-slate-200 pb-5">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onSelectOverlay('stamp')}
                  className={`text-sm font-semibold ${
                    activeOverlay === 'stamp' ? 'text-sky-700' : 'text-slate-900'
                  }`}
                >
                  Stempel DPC HNSI
                </button>
                <button
                  type="button"
                  onClick={() => onResetOverlay('stamp')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
                {(
                  [
                    { id: 'vector', label: 'Vektor Tajam' },
                    { id: 'scan', label: 'Scan Asli' },
                    { id: 'none', label: 'Sembunyi' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeDesign({ stampMode: item.id })}
                    className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      design.stampMode === item.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {design.stampMode === 'scan' && (
                <div className="space-y-2.5 pt-1">
                  <div>
                    <div className="mb-1 flex justify-between text-xs text-slate-600">
                      <span>Hapus latar kertas stempel</span>
                      <span className="font-mono tabular-nums">
                        {design.stampSensitivity}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={90}
                      value={design.stampSensitivity}
                      onChange={(e) =>
                        onChangeDesign({ stampSensitivity: Number(e.target.value) })
                      }
                      className="w-full accent-slate-800"
                    />
                  </div>
                  <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Unggah Gambar Stempel Lain</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleUploadFile(e, 'customStampSrc')}
                      className="hidden"
                    />
                  </label>
                </div>
              )}

              {design.stampMode !== 'none' && (
                <TransformControls
                  transform={design.stampTransform}
                  onChange={(next) => onUpdateTransform('stamp', next)}
                />
              )}
            </section>

            {/* Signature Section */}
            <section className="space-y-3 pb-2">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onSelectOverlay('signature')}
                  className={`text-sm font-semibold ${
                    activeOverlay === 'signature' ? 'text-sky-700' : 'text-slate-900'
                  }`}
                >
                  Tanda Tangan Ketua
                </button>
                <button
                  type="button"
                  onClick={() => onResetOverlay('signature')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => onChangeDesign({ signatureMode: 'scan' })}
                  className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${
                    design.signatureMode === 'scan'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Tampilkan TTD
                </button>
                <button
                  type="button"
                  onClick={() => onChangeDesign({ signatureMode: 'none' })}
                  className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${
                    design.signatureMode === 'none'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Sembunyikan
                </button>
              </div>

              {design.signatureMode === 'scan' && (
                <div className="space-y-3">
                  <div>
                    <div className="mb-1 flex justify-between text-xs text-slate-600">
                      <span>Ketajaman tinta (hapus latar kertas)</span>
                      <span className="font-mono tabular-nums">
                        {design.signatureSensitivity}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={90}
                      value={design.signatureSensitivity}
                      onChange={(e) =>
                        onChangeDesign({ signatureSensitivity: Number(e.target.value) })
                      }
                      className="w-full accent-slate-800"
                    />
                  </div>

                  <div>
                    <span className="mb-1.5 block text-xs font-medium text-slate-700">
                      Warna Tinta Stempel & TTD
                    </span>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(
                        [
                          { id: 'ice', label: 'Biru Es' },
                          { id: 'white', label: 'Putih' },
                          { id: 'gold', label: 'Emas' },
                          { id: 'royal', label: 'Royal' },
                          { id: 'navy', label: 'Navy' },
                          { id: 'original', label: 'Asli' },
                          { id: 'black', label: 'Hitam' },
                        ] as const
                      ).map((tone) => (
                        <button
                          key={tone.id}
                          type="button"
                          onClick={() => onChangeDesign({ inkTone: tone.id })}
                          className={`rounded-md border px-2 py-1.5 text-xs font-medium transition-colors ${
                            design.inkTone === tone.id
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {tone.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {THEME_PALETTES[design.theme].isDarkPaper && (
                    <label className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700">
                      <span>Alas putih di belakang stempel & TTD</span>
                      <input
                        type="checkbox"
                        checked={design.showSignaturePlaque}
                        onChange={(e) => {
                          const nextPlaque = e.target.checked;
                          onChangeDesign({
                            showSignaturePlaque: nextPlaque,
                            inkTone: nextPlaque ? 'royal' : 'ice',
                          });
                        }}
                        className="h-4 w-4 rounded accent-slate-800"
                      />
                    </label>
                  )}

                  <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Unggah Tanda Tangan Lain</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleUploadFile(e, 'customSignatureSrc')}
                      className="hidden"
                    />
                  </label>

                  <TransformControls
                    transform={design.signatureTransform}
                    onChange={(next) => onUpdateTransform('signature', next)}
                  />
                </div>
              )}
            </section>
          </div>
        )}

        {tab === 'design' && (
          <div className="space-y-5">
            {/* Orientation */}
            <section className="space-y-2">
              <h3 className="text-xs font-semibold text-slate-700">
                Orientasi Halaman (A4)
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onChangeDesign({ orientation: 'portrait' })}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    design.orientation === 'portrait'
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Potret (210 × 297)
                </button>
                <button
                  type="button"
                  onClick={() => onChangeDesign({ orientation: 'landscape' })}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    design.orientation === 'landscape'
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Lanskap (297 × 210)
                </button>
              </div>
            </section>

            {/* Theme Presets */}
            <section className="space-y-2 border-t border-slate-200 pt-4">
              <h3 className="text-xs font-semibold text-slate-700">
                Tema Kertas & Bingkai
              </h3>
              <div className="space-y-2">
                {(Object.keys(THEME_PALETTES) as CertificateThemeId[]).map((id) => {
                  const p = THEME_PALETTES[id];
                  const active = design.theme === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() =>
                        onChangeDesign({
                          theme: id,
                          inkTone:
                            p.isDarkPaper && design.showSignaturePlaque
                              ? 'royal'
                              : p.defaultInkTone,
                        })
                      }
                      className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-slate-900 bg-slate-50'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className="h-7 w-7 shrink-0 rounded-md border border-slate-300"
                        style={{
                          background: `linear-gradient(135deg, ${p.paperBg} 45%, ${p.borderBandColor} 45%, ${p.borderBandColor} 75%, ${p.goldPrimary} 75%)`,
                        }}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-slate-900">{p.label}</p>
                        <p className="truncate text-[11px] text-slate-500">
                          {p.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Ornaments */}
            <section className="space-y-2.5 border-t border-slate-200 pt-4">
              <h3 className="text-xs font-semibold text-slate-700">
                Ornamen Maritim Latar
              </h3>
              <label className="flex items-center justify-between text-xs text-slate-700">
                <span>Kompas Maritim (kanan atas)</span>
                <input
                  type="checkbox"
                  checked={design.showCompass}
                  onChange={(e) => onChangeDesign({ showCompass: e.target.checked })}
                  className="h-4 w-4 rounded accent-slate-800"
                />
              </label>
              <label className="flex items-center justify-between text-xs text-slate-700">
                <span>Ombak Samudera (kiri bawah)</span>
                <input
                  type="checkbox"
                  checked={design.showWaves}
                  onChange={(e) => onChangeDesign({ showWaves: e.target.checked })}
                  className="h-4 w-4 rounded accent-slate-800"
                />
              </label>
              <label className="flex items-center justify-between text-xs text-slate-700">
                <span>Garis Gelombang Halus</span>
                <input
                  type="checkbox"
                  checked={design.showWatermarks}
                  onChange={(e) =>
                    onChangeDesign({ showWatermarks: e.target.checked })
                  }
                  className="h-4 w-4 rounded accent-slate-800"
                />
              </label>
            </section>

            {/* Saved Recipients */}
            <section className="space-y-2.5 border-t border-slate-200 pt-4">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <Users className="h-3.5 w-3.5" />
                  <span>Daftar Penerima Tersimpan</span>
                </h3>
                <button
                  type="button"
                  onClick={handleSaveClick}
                  className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-slate-800"
                >
                  {justSaved ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>Tersimpan</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3 w-3" />
                      <span>Simpan Penerima</span>
                    </>
                  )}
                </button>
              </div>

              {recipients.length === 0 ? (
                <p className="rounded-lg border border-dashed border-slate-200 px-3 py-3 text-center text-xs text-slate-500">
                  Belum ada daftar penerima. Klik Simpan Penerima untuk membuat daftar piagam.
                </p>
              ) : (
                <ul className="space-y-1.5">
                  {recipients.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 px-3 py-2 hover:bg-slate-50"
                    >
                      <button
                        type="button"
                        onClick={() => onLoadRecipient(item)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="truncate text-xs font-semibold text-slate-900">
                          {item.recipientName}
                        </p>
                        <p className="truncate text-[11px] text-slate-500">
                          {item.certificateNumber} · {item.recipientRole}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRecipient(item.id)}
                        aria-label={`Hapus ${item.recipientName}`}
                        className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}
      </div>

      {/* Footer Reset Action */}
      <div className="border-t border-slate-200 px-4 py-3">
        <button
          type="button"
          onClick={onResetAll}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Kembalikan Desain Awal HNSI</span>
        </button>
      </div>
    </aside>
  );
};

const TransformControls: React.FC<{
  transform: OverlayTransform;
  onChange: (next: OverlayTransform) => void;
}> = ({ transform, onChange }) => {
  return (
    <div className="space-y-2 pt-1">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="mb-0.5 flex justify-between text-[11px] text-slate-600">
            <span>Geser X</span>
            <span className="font-mono tabular-nums">{transform.x}px</span>
          </div>
          <input
            type="range"
            min={-150}
            max={150}
            value={transform.x}
            onChange={(e) => onChange({ ...transform, x: Number(e.target.value) })}
            className="w-full accent-slate-800"
          />
        </div>
        <div>
          <div className="mb-0.5 flex justify-between text-[11px] text-slate-600">
            <span>Geser Y</span>
            <span className="font-mono tabular-nums">{transform.y}px</span>
          </div>
          <input
            type="range"
            min={-100}
            max={100}
            value={transform.y}
            onChange={(e) => onChange({ ...transform, y: Number(e.target.value) })}
            className="w-full accent-slate-800"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="mb-0.5 flex justify-between text-[11px] text-slate-600">
            <span>Ukuran</span>
            <span className="font-mono tabular-nums">
              {Math.round(transform.scale * 100)}%
            </span>
          </div>
          <input
            type="range"
            min={0.6}
            max={1.6}
            step={0.02}
            value={transform.scale}
            onChange={(e) =>
              onChange({ ...transform, scale: Number(e.target.value) })
            }
            className="w-full accent-slate-800"
          />
        </div>
        <div>
          <div className="mb-0.5 flex justify-between text-[11px] text-slate-600">
            <span>Rotasi</span>
            <span className="font-mono tabular-nums">{transform.rotation}°</span>
          </div>
          <input
            type="range"
            min={-30}
            max={30}
            step={1}
            value={transform.rotation}
            onChange={(e) =>
              onChange({ ...transform, rotation: Number(e.target.value) })
            }
            className="w-full accent-slate-800"
          />
        </div>
      </div>

      <div>
        <div className="mb-0.5 flex justify-between text-[11px] text-slate-600">
          <span>Ketebalan Tinta</span>
          <span className="font-mono tabular-nums">
            {Math.round(transform.opacity * 100)}%
          </span>
        </div>
        <input
          type="range"
          min={0.35}
          max={1}
          step={0.02}
          value={transform.opacity}
          onChange={(e) =>
            onChange({ ...transform, opacity: Number(e.target.value) })
          }
          className="w-full accent-slate-800"
        />
      </div>
    </div>
  );
};
