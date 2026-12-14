import React, { useRef, useState } from 'react';
import {
  CertificateData,
  CertificateDesignSettings,
  OverlayTransform,
  THEME_PALETTES,
} from '../types/certificate';
import {
  GoldOrnamentalDivider,
  HnsiEmblem,
  HnsiVectorStamp,
  MaritimeCertificateBackground,
} from './CertificateArtwork';

export type ActiveOverlayKey = 'stamp' | 'signature' | null;

interface CertificateCanvasProps {
  data: CertificateData;
  design: CertificateDesignSettings;
  processedStampUrl: string | null;
  processedSignatureUrl: string | null;
  zoom: number;
  interactive?: boolean;
  activeOverlay: ActiveOverlayKey;
  onSelectOverlay: (key: ActiveOverlayKey) => void;
  onUpdateTransform: (key: 'stamp' | 'signature', next: OverlayTransform) => void;
  canvasRef?: React.RefObject<HTMLDivElement | null>;
}

const STAMP_COLOR_HEX: Record<CertificateDesignSettings['inkTone'], string> = {
  original: '#1E4EA3',
  royal: '#1D499F',
  navy: '#122E6E',
  black: '#1A2233',
  white: '#FFFFFF',
  ice: '#D8F0FF',
  gold: '#F6D97E',
};

export const CertificateCanvas: React.FC<CertificateCanvasProps> = ({
  data,
  design,
  processedStampUrl,
  processedSignatureUrl,
  zoom,
  interactive = true,
  activeOverlay,
  onSelectOverlay,
  onUpdateTransform,
  canvasRef,
}) => {
  const isPortrait = design.orientation === 'portrait';
  const baseWidth = isPortrait ? 794 : 1123;
  const baseHeight = isPortrait ? 1123 : 794;
  const palette = THEME_PALETTES[design.theme];

  const dragStateRef = useRef<{
    target: 'stamp' | 'signature';
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    target: 'stamp' | 'signature'
  ) => {
    if (!interactive) return;
    e.stopPropagation();
    onSelectOverlay(target);
    const current =
      target === 'stamp' ? design.stampTransform : design.signatureTransform;
    dragStateRef.current = {
      target,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: current.x,
      origY: current.y,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current) return;
    const { target, startClientX, startClientY, origX, origY } =
      dragStateRef.current;
    const dx = (e.clientX - startClientX) / zoom;
    const dy = (e.clientY - startClientY) / zoom;
    const current =
      target === 'stamp' ? design.stampTransform : design.signatureTransform;
    onUpdateTransform(target, {
      ...current,
      x: Math.round(origX + dx),
      y: Math.round(origY + dy),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current) return;
    dragStateRef.current = null;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      ref={canvasRef}
      onClick={() => interactive && onSelectOverlay(null)}
      className="print-only-canvas relative select-none overflow-hidden shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)]"
      style={{
        width: `${baseWidth}px`,
        height: `${baseHeight}px`,
        background: palette.paperGradient,
      }}
    >
      {/* Ornate Maritime Border, Rope, Compass Rose & Wave Watermarks */}
      <MaritimeCertificateBackground
        width={baseWidth}
        height={baseHeight}
        palette={palette}
        showWatermarks={design.showWatermarks}
        showCompass={design.showCompass}
        showWaves={design.showWaves}
      />

      {/* Inner Certificate Content Grid */}
      <div
        className={`relative z-10 flex h-full w-full flex-col items-center justify-between ${
          isPortrait ? 'px-[72px] pt-[66px] pb-[62px]' : 'px-[84px] pt-[52px] pb-[48px]'
        }`}
      >
        {/* Top Emblem + Title + Certificate Number */}
        <div className="flex w-full flex-col items-center text-center">
          <HnsiEmblem
            className={
              isPortrait
                ? 'h-[164px] w-[176px] -mt-2 -mb-1'
                : 'h-[120px] w-[128px] -mt-2 -mb-1'
            }
            highlightHalo={palette.isDarkPaper}
          />

          <h1
            className={`font-display font-bold tracking-[0.06em] ${
              isPortrait ? 'mt-3.5 text-[36px] leading-[1.12]' : 'mt-2 text-[32px] leading-[1.1]'
            }`}
            style={{
              color: palette.titleColor,
              textShadow: palette.isDarkPaper
                ? '0 2px 10px rgba(4, 18, 38, 0.45)'
                : '0 1px 0 rgba(255, 255, 255, 0.55)',
            }}
          >
            {data.title || 'PIAGAM PENGHARGAAN'}
          </h1>

          {data.titleSubtitle && (
            <p
              className={`font-sans whitespace-pre-line font-bold uppercase tracking-[0.065em] leading-[1.45] ${
                isPortrait ? 'mt-1.5 text-[12.5px]' : 'mt-1 text-[11px]'
              }`}
              style={{ color: palette.orgTextColor }}
            >
              {data.titleSubtitle}
            </p>
          )}

          <p
            className={`font-sans font-semibold tracking-[0.01em] ${
              isPortrait ? 'mt-2 text-[16.5px]' : 'mt-1 text-[15px]'
            }`}
            style={{ color: palette.bodyTextColor }}
          >
            {data.certificateNumber}
          </p>
        </div>

        {/* Center Recipient & Citation Block */}
        <div
          className={`flex w-full flex-col items-center text-center ${
            isPortrait ? '-mt-2' : '-mt-1'
          }`}
        >
          <p
            className={`font-sans font-medium ${
              isPortrait ? 'text-[17px]' : 'text-[15.5px]'
            }`}
            style={{ color: palette.mutedTextColor }}
          >
            {data.recipientIntro}
          </p>

          <h2
            className="font-serif mt-2.5 font-bold italic leading-[1.16] tracking-[0.005em]"
            style={{
              color: palette.recipientColor,
              fontSize: `${isPortrait ? design.recipientNameSize : Math.round(design.recipientNameSize * 0.9)}px`,
              textWrap: 'balance',
              maxWidth: isPortrait ? '610px' : '820px',
            }}
          >
            {data.recipientName}
          </h2>

          <GoldOrnamentalDivider
            color={palette.ornamentColor}
            className={isPortrait ? 'mt-2.5 h-6 w-[340px]' : 'mt-1.5 h-5 w-[310px]'}
          />

          <p
            className={`font-sans font-semibold ${
              isPortrait ? 'mt-2.5 text-[18.5px]' : 'mt-1.5 text-[17px]'
            }`}
            style={{ color: palette.bodyTextColor }}
          >
            {data.recipientRole}
          </p>

          <p
            className="font-sans mt-4 font-normal leading-[1.62]"
            style={{
              color: palette.bodyTextColor,
              fontSize: `${isPortrait ? design.citationSize : Math.max(14.5, design.citationSize - 1)}px`,
              maxWidth: isPortrait ? '560px' : '760px',
              textWrap: 'balance',
            }}
          >
            {data.citationBody}
          </p>
        </div>

        {/* Bottom Signature & Official Stamp Block */}
        <div
          className={`flex w-full ${
            isPortrait ? 'justify-end pr-2' : 'justify-end pr-4'
          }`}
        >
          <div className="relative flex w-[340px] flex-col items-center text-center">
            <p
              className="font-sans text-[13.5px] font-medium"
              style={{ color: palette.bodyTextColor }}
            >
              {data.placeAndDate}
            </p>
            <div
              className="mt-1 space-y-[1px] font-sans text-[12px] font-bold uppercase tracking-[0.03em]"
              style={{ color: palette.orgTextColor }}
            >
              {data.orgLine1 && <p>{data.orgLine1}</p>}
              {data.orgLine2 && <p>{data.orgLine2}</p>}
              {data.orgLine3 && <p>{data.orgLine3}</p>}
            </div>
            <p
              className="mt-1 font-sans text-[13px] font-semibold"
              style={{ color: palette.bodyTextColor }}
            >
              {data.signerTitleTop}
            </p>

            {/* Draggable Stamp + Signature Stage */}
            <div
              className={`relative w-full ${
                isPortrait ? 'h-[104px]' : 'h-[86px]'
              }`}
            >
              {palette.isDarkPaper && design.showSignaturePlaque && (
                <div
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-amber-200/70 bg-white/95 shadow-sm"
                  style={{
                    width: '286px',
                    height: isPortrait ? '96px' : '82px',
                    zIndex: 5,
                  }}
                />
              )}

              {/* Stamp Layer */}
              {design.stampMode !== 'none' && (
                <div
                  onPointerDown={(e) => handlePointerDown(e, 'stamp')}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  title={interactive ? 'Seret untuk menggeser stempel' : undefined}
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${
                    interactive
                      ? isDragging && activeOverlay === 'stamp'
                        ? 'cursor-grabbing'
                        : 'cursor-grab'
                      : ''
                  }`}
                  style={{
                    width: '132px',
                    height: '132px',
                    transform: `translate(calc(-50% + ${design.stampTransform.x}px), calc(-50% + ${design.stampTransform.y}px)) scale(${design.stampTransform.scale}) rotate(${design.stampTransform.rotation}deg)`,
                    opacity: design.stampTransform.opacity,
                    mixBlendMode:
                      palette.isDarkPaper && !design.showSignaturePlaque
                        ? 'normal'
                        : 'multiply',
                    zIndex: 15,
                  }}
                >
                  {interactive && activeOverlay === 'stamp' && (
                    <div className="no-print pointer-events-none absolute -inset-1.5 rounded-full border-2 border-dashed border-sky-400 bg-sky-400/10" />
                  )}
                  {design.stampMode === 'vector' ? (
                    <HnsiVectorStamp
                      color={STAMP_COLOR_HEX[design.inkTone]}
                      className="h-full w-full"
                    />
                  ) : processedStampUrl ? (
                    <img
                      src={processedStampUrl}
                      alt="Stempel DPC HNSI Kabupaten Kepulauan Anambas"
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className="h-full w-full object-contain"
                    />
                  ) : null}
                </div>
              )}

              {/* Signature Layer */}
              {design.signatureMode !== 'none' && processedSignatureUrl && (
                <div
                  onPointerDown={(e) => handlePointerDown(e, 'signature')}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  title={interactive ? 'Seret untuk menggeser tanda tangan' : undefined}
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${
                    interactive
                      ? isDragging && activeOverlay === 'signature'
                        ? 'cursor-grabbing'
                        : 'cursor-grab'
                      : ''
                  }`}
                  style={{
                    width: '164px',
                    height: '96px',
                    transform: `translate(calc(-50% + ${design.signatureTransform.x}px), calc(-50% + ${design.signatureTransform.y}px)) scale(${design.signatureTransform.scale}) rotate(${design.signatureTransform.rotation}deg)`,
                    opacity: design.signatureTransform.opacity,
                    mixBlendMode:
                      palette.isDarkPaper && !design.showSignaturePlaque
                        ? 'normal'
                        : 'multiply',
                    zIndex: 20,
                  }}
                >
                  {interactive && activeOverlay === 'signature' && (
                    <div className="no-print pointer-events-none absolute -inset-1.5 rounded border-2 border-dashed border-sky-400 bg-sky-400/10" />
                  )}
                  <img
                    src={processedSignatureUrl}
                    alt="Tanda tangan Ketua DPC HNSI Kabupaten Kepulauan Anambas"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
            </div>

            {/* Signer Name & Optional Bottom Title */}
            <div className="relative z-10 flex flex-col items-center">
              {data.showSignatureLine && (
                <div
                  className="mb-1.5 h-[1px] w-48 opacity-65"
                  style={{
                    backgroundColor: palette.isDarkPaper
                      ? palette.goldLight
                      : palette.navy,
                  }}
                />
              )}
              <p
                className="font-sans text-[15.5px] font-bold tracking-[0.01em]"
                style={{
                  color: palette.isDarkPaper ? '#FFFFFF' : palette.navy,
                }}
              >
                {data.signerName}
              </p>
              {data.showSignerTitleBottom && data.signerTitleBottom && (
                <p
                  className="mt-0.5 font-sans text-[12px] font-medium"
                  style={{ color: palette.mutedTextColor }}
                >
                  {data.signerTitleBottom}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
