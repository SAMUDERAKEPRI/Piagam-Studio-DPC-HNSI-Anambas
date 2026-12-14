import React, { useId } from 'react';
import { ThemePalette } from '../types/certificate';

const OFFICIAL_HNSI_LOGO_URL =
  './assets/aistudio/Logo_hnsi-removebg-preview__2__12a377e8.png';

/**
 * Official HNSI (Himpunan Nelayan Seluruh Indonesia) emblem image
 */
export const HnsiEmblem: React.FC<{
  className?: string;
  highlightHalo?: boolean;
}> = ({ className = 'w-44 h-44', highlightHalo = false }) => {
  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={
        highlightHalo
          ? { filter: 'drop-shadow(0 6px 18px rgba(4, 18, 38, 0.45))' }
          : undefined
      }
    >
      <img
        src={OFFICIAL_HNSI_LOGO_URL}
        alt="Logo Resmi Himpunan Nelayan Seluruh Indonesia (HNSI)"
        referrerPolicy="no-referrer"
        draggable={false}
        className="h-full w-full scale-[1.34] object-contain pointer-events-none select-none"
      />
    </div>
  );
};

/**
 * Crisp Vector Replica of the official DPC HNSI Kabupaten Kepulauan Anambas rubber stamp
 * Matching every detail of stempel_hnsi_kka_60fc393b.jpeg without typos or scan artifacts.
 */
export const HnsiVectorStamp: React.FC<{
  color?: string;
  className?: string;
}> = ({ color = '#1D499F', className = 'w-full h-full' }) => {
  const uid = useId().replace(/:/g, '');
  const topArcId = `stamp-top-arc-${uid}`;
  const bottomArcId = `stamp-bottom-arc-${uid}`;
  const innerClipId = `stamp-inner-clip-${uid}`;

  // 15 vertical hatching lines across inner circle
  const hatchLines = Array.from({ length: 15 }, (_, i) => 44 + i * 8);

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label="Stempel Resmi DPC HNSI Kabupaten Kepulauan Anambas"
    >
      <defs>
        {/* Top circular text path (radius 75, left-to-right clockwise) */}
        <path id={topArcId} d="M 24,100 A 76,76 0 1,1 176,100" />
        {/* Bottom circular text path (radius 79, left-to-right counter-clockwise so upright) */}
        <path id={bottomArcId} d="M 20,103 A 80,80 0 0,0 180,103" />
        <clipPath id={innerClipId}>
          <circle cx="100" cy="100" r="61" />
        </clipPath>
      </defs>

      {/* Outer ring double border */}
      <circle cx="100" cy="100" r="94" fill="none" stroke={color} strokeWidth="2.6" />
      <circle cx="100" cy="100" r="61.5" fill="none" stroke={color} strokeWidth="2.2" />

      {/* Top curved title */}
      <text
        fill={color}
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontWeight="700"
        fontSize="14.2"
        letterSpacing="1.6"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          HIMPUNAN NELAYAN
        </textPath>
      </text>

      {/* Bottom curved title */}
      <text
        fill={color}
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontWeight="700"
        fontSize="13.8"
        letterSpacing="1.5"
      >
        <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
          SELURUH INDONESIA
        </textPath>
      </text>

      {/* Left & Right 5-pointed stars */}
      <g fill={color}>
        <polygon
          points="20,94 21.6,98.2 26,98.3 22.5,101 23.7,105.3 20,102.8 16.3,105.3 17.5,101 14,98.3 18.4,98.2"
        />
        <polygon
          points="180,94 181.6,98.2 186,98.3 182.5,101 183.7,105.3 180,102.8 176.3,105.3 177.5,101 174,98.3 178.4,98.2"
        />
      </g>

      {/* Inner circle vertical hatching (top and bottom segments only) */}
      <g clipPath={`url(#${innerClipId})`}>
        {hatchLines.map((x) => (
          <g key={x} stroke={color} strokeWidth="1.45" opacity="0.85">
            <line x1={x} y1="36" x2={x} y2="79" />
            <line x1={x} y1="121" x2={x} y2="164" />
          </g>
        ))}

        {/* Horizontal center divider lines */}
        <line x1="36" y1="79" x2="164" y2="79" stroke={color} strokeWidth="2.1" />
        <line x1="36" y1="121" x2="164" y2="121" stroke={color} strokeWidth="2.1" />
      </g>

      {/* Center institutional text */}
      <text
        x="100"
        y="96.5"
        textAnchor="middle"
        fill={color}
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontWeight="700"
        fontSize="9.3"
        letterSpacing="0.35"
      >
        DEWAN PIMPINAN CABANG
      </text>
      <text
        x="100"
        y="112.5"
        textAnchor="middle"
        fill={color}
        fontFamily="Plus Jakarta Sans, Arial, sans-serif"
        fontWeight="700"
        fontSize="10.2"
        letterSpacing="0.55"
      >
        KAB. KEP. ANAMBAS
      </text>
    </svg>
  );
};

/**
 * Gold ornamental filigree divider placed beneath the recipient name
 */
export const GoldOrnamentalDivider: React.FC<{ color: string; className?: string }> = ({
  color,
  className = 'w-80 h-6',
}) => (
  <svg viewBox="0 0 360 28" className={className} aria-hidden="true">
    <line x1="12" y1="14" x2="132" y2="14" stroke={color} strokeWidth="1.3" opacity="0.7" />
    <line x1="228" y1="14" x2="348" y2="14" stroke={color} strokeWidth="1.3" opacity="0.7" />
    <circle cx="132" cy="14" r="2.2" fill={color} />
    <circle cx="228" cy="14" r="2.2" fill={color} />
    <path
      d="M 142 14 C 150 5, 162 5, 168 14 C 162 22, 152 22, 150 15"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M 218 14 C 210 5, 198 5, 192 14 C 198 22, 208 22, 210 15"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <polygon points="180,6 186,14 180,22 174,14" fill="none" stroke={color} strokeWidth="1.5" />
    <circle cx="180" cy="14" r="2.1" fill={color} />
  </svg>
);

/**
 * Ornate Maritime Rope, Navy Scrollwork, Compass Rose Corners & Subtle Watermark Layer
 */
export const MaritimeCertificateBackground: React.FC<{
  width: number;
  height: number;
  palette: ThemePalette;
  showWatermarks: boolean;
  showCompass: boolean;
  showWaves: boolean;
}> = ({ width, height, palette, showWatermarks, showCompass, showWaves }) => {
  const uid = useId().replace(/:/g, '');
  const goldGradId = `frame-gold-${uid}`;
  const ropePatHId = `rope-h-${uid}`;
  const ropePatVId = `rope-v-${uid}`;

  const pad = 22;
  const bandW = 24;
  const innerX = pad + bandW;
  const innerY = pad + bandW;
  const innerW = width - innerX * 2;
  const innerH = height - innerY * 2;

  const corners = [
    { x: pad + 32, y: pad + 32, rot: 0 },
    { x: width - pad - 32, y: pad + 32, rot: 90 },
    { x: width - pad - 32, y: height - pad - 32, rot: 180 },
    { x: pad + 32, y: height - pad - 32, rot: 270 },
  ];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.goldLight} />
          <stop offset="45%" stopColor={palette.goldPrimary} />
          <stop offset="100%" stopColor={palette.goldDark} />
        </linearGradient>

        {/* Horizontal twisted maritime rope pattern */}
        <pattern id={ropePatHId} width="16" height="10" patternUnits="userSpaceOnUse">
          <rect width="16" height="10" fill={palette.goldDark} opacity="0.25" />
          <path
            d="M 0 9 C 4 1, 10 1, 14 9"
            fill="none"
            stroke={palette.goldLight}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M 4 9 C 8 1, 14 1, 18 9"
            fill="none"
            stroke={palette.goldPrimary}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </pattern>

        {/* Vertical twisted maritime rope pattern */}
        <pattern id={ropePatVId} width="10" height="16" patternUnits="userSpaceOnUse">
          <rect width="10" height="16" fill={palette.goldDark} opacity="0.25" />
          <path
            d="M 1 0 C 9 4, 9 10, 1 14"
            fill="none"
            stroke={palette.goldLight}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M 1 4 C 9 8, 9 14, 1 18"
            fill="none"
            stroke={palette.goldPrimary}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </pattern>
      </defs>

      {/* Subtle Guilloche Wave Linework Watermarks (Top Left & Bottom Right) */}
      {showWatermarks && (
        <g
          opacity={palette.isDarkPaper ? '0.16' : '0.22'}
          stroke={palette.watermarkColor}
          fill="none"
          strokeWidth="1.2"
        >
          {Array.from({ length: 14 }, (_, i) => (
            <path
              key={`tl-${i}`}
              d={`M ${innerX} ${innerY + 18 + i * 11} C ${innerX + 90} ${innerY + i * 11 - 12}, ${innerX + 190} ${innerY + 34 + i * 11}, ${innerX + 310} ${innerY + 14 + i * 11}`}
            />
          ))}
          {Array.from({ length: 14 }, (_, i) => (
            <path
              key={`br-${i}`}
              d={`M ${width - innerX - 310} ${height - innerY - 14 - i * 11} C ${width - innerX - 190} ${height - innerY - 34 - i * 11}, ${width - innerX - 90} ${height - innerY + 12 - i * 11}, ${width - innerX} ${height - innerY - 18 - i * 11}`}
            />
          ))}
        </g>
      )}

      {/* Top-Right Compass Rose Watermark */}
      {showCompass && (
        <g
          transform={`translate(${width - innerX - 128}, ${innerY + 124})`}
          opacity={palette.isDarkPaper ? '0.22' : '0.32'}
          stroke={palette.watermarkColor}
          fill="none"
        >
          <circle cx="0" cy="0" r="82" strokeWidth="1.6" />
          <circle cx="0" cy="0" r="74" strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="0" cy="0" r="46" strokeWidth="1.2" />
          {/* 4 secondary diagonal rays */}
          {[45, 135, 225, 315].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <polygon points="0,-64 7,-14 0,0" fill={palette.watermarkColor} opacity="0.55" />
              <polygon points="0,-64 -7,-14 0,0" strokeWidth="1.1" />
            </g>
          ))}
          {/* 4 cardinal rays */}
          {[0, 90, 180, 270].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <polygon points="0,-98 11,-16 0,0" fill={palette.watermarkColor} opacity="0.65" />
              <polygon points="0,-98 -11,-16 0,0" fill="#FFFFFF" opacity="0.35" strokeWidth="1.2" />
            </g>
          ))}
          <circle cx="0" cy="0" r="10" fill={palette.paperBg} strokeWidth="1.8" />
          <circle cx="0" cy="0" r="4" fill={palette.watermarkColor} />
          {/* Scroll flourishes around compass */}
          <path
            d="M -92 -42 C -122 -55, -142 -78, -168 -74 C -185 -72, -182 -52, -166 -54"
            strokeWidth="1.4"
          />
          <path
            d="M 55 96 C 68 124, 52 152, 68 176 C 78 192, 92 184, 86 168"
            strokeWidth="1.4"
          />
        </g>
      )}

      {/* Bottom-Left Cresting Maritime Waves Watermark */}
      {showWaves && (
        <g
          transform={`translate(${innerX}, ${height - innerY})`}
          opacity={palette.isDarkPaper ? '0.24' : '0.36'}
          fill="none"
          stroke={palette.watermarkColor}
        >
          <path
            d="M 0 -220 C 26 -208, 42 -170, 22 -144 C 8 -126, 36 -110, 58 -124 C 84 -140, 114 -116, 102 -88 C 90 -62, 128 -44, 162 -64 C 194 -82, 238 -62, 244 -28 C 250 -6, 286 0, 326 0 L 0 0 Z"
            fill={palette.watermarkColor}
            opacity="0.22"
            stroke="none"
          />
          <path
            d="M 10 -240 C 38 -220, 56 -172, 28 -142 C 12 -124, 42 -100, 74 -118 C 102 -134, 134 -108, 116 -78 C 100 -52, 144 -34, 180 -56 C 214 -76, 256 -52, 266 -18"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 18 -182 C 42 -164, 48 -134, 28 -114 C 14 -98, 48 -78, 86 -94 C 118 -108, 146 -80, 132 -52 C 120 -30, 166 -14, 208 -34"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M 24 -120 C 52 -106, 60 -82, 42 -66 C 28 -52, 64 -38, 104 -52 C 138 -64, 166 -38, 152 -14"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Outer crisp gold & navy hairline trim */}
      <rect
        x={pad - 8}
        y={pad - 8}
        width={width - (pad - 8) * 2}
        height={height - (pad - 8) * 2}
        fill="none"
        stroke={palette.borderBandColor}
        strokeWidth="1.4"
      />
      <rect
        x={pad - 3}
        y={pad - 3}
        width={width - (pad - 3) * 2}
        height={height - (pad - 3) * 2}
        fill="none"
        stroke={`url(#${goldGradId})`}
        strokeWidth="2"
      />

      {/* Main Navy Border Frame */}
      <rect
        x={pad}
        y={pad}
        width={width - pad * 2}
        height={height - pad * 2}
        fill="none"
        stroke={palette.borderBandColor}
        strokeWidth={bandW}
      />

      {/* Rope Strip Borders along 4 sides */}
      <rect x={pad + 56} y={pad + 4} width={width - (pad + 56) * 2} height="9" fill={`url(#${ropePatHId})`} />
      <rect
        x={pad + 56}
        y={height - pad - 13}
        width={width - (pad + 56) * 2}
        height="9"
        fill={`url(#${ropePatHId})`}
      />
      <rect x={pad + 4} y={pad + 56} width="9" height={height - (pad + 56) * 2} fill={`url(#${ropePatVId})`} />
      <rect
        x={width - pad - 13}
        y={pad + 56}
        width="9"
        height={height - (pad + 56) * 2}
        fill={`url(#${ropePatVId})`}
      />

      {/* Inner Crisp Gold & Trim Border Lines */}
      <rect
        x={innerX}
        y={innerY}
        width={innerW}
        height={innerH}
        fill="none"
        stroke={`url(#${goldGradId})`}
        strokeWidth="2.5"
      />
      <rect
        x={innerX + 6}
        y={innerY + 6}
        width={innerW - 12}
        height={innerH - 12}
        fill="none"
        stroke={palette.innerBorderAccent}
        strokeWidth="1"
        opacity="0.45"
      />

      {/* Center Side Medallions (Top, Bottom, Left, Right) */}
      {[
        { cx: width / 2, cy: pad + bandW / 2 - 4, rot: 0 },
        { cx: width / 2, cy: height - pad - bandW / 2 + 4, rot: 180 },
        { cx: pad + bandW / 2 - 4, cy: height / 2, rot: -90 },
        { cx: width - pad - bandW / 2 + 4, cy: height / 2, rot: 90 },
      ].map((m, idx) => (
        <g key={idx} transform={`translate(${m.cx}, ${m.cy}) rotate(${m.rot})`}>
          <rect x="-46" y="-8" width="92" height="16" rx="8" fill={palette.borderBandColor} stroke={`url(#${goldGradId})`} strokeWidth="1.5" />
          <polygon points="0,-10 10,0 0,10 -10,0" fill={palette.borderBandColor} stroke={`url(#${goldGradId})`} strokeWidth="1.8" />
          <circle cx="0" cy="0" r="3" fill={palette.goldLight} />
          <path d="M -14 0 C -22 -7, -34 -7, -38 0 C -34 7, -22 7, -14 0 Z" fill="none" stroke={palette.goldLight} strokeWidth="1.2" />
          <path d="M 14 0 C 22 -7, 34 -7, 38 0 C 34 7, 22 7, 14 0 Z" fill="none" stroke={palette.goldLight} strokeWidth="1.2" />
        </g>
      ))}

      {/* 4 Corner Compass Rose + Scrollwork Medallions */}
      {corners.map((c, idx) => (
        <g key={idx} transform={`translate(${c.x}, ${c.y}) rotate(${c.rot})`}>
          {/* Backing disc */}
          <circle cx="0" cy="0" r="31" fill={palette.paperBg} stroke={`url(#${goldGradId})`} strokeWidth="2.2" />
          <circle cx="0" cy="0" r="24" fill="none" stroke={palette.navy} strokeWidth="1.2" opacity="0.65" />
          {/* Scrollwork curls */}
          <path
            d="M 28 -10 C 46 -12, 58 -24, 68 -14 C 76 -6, 68 6, 56 2"
            fill="none"
            stroke={`url(#${goldGradId})`}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M -10 28 C -12 46, -24 58, -14 68 C -6 76, 6 68, 2 56"
            fill="none"
            stroke={`url(#${goldGradId})`}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* 8-point corner compass rose */}
          {[45, 135, 225, 315].map((a) => (
            <polygon
              key={a}
              points="0,-24 4.5,-6 0,0 -4.5,-6"
              fill={palette.goldDark}
              transform={`rotate(${a})`}
            />
          ))}
          {[0, 90, 180, 270].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <polygon points="0,-36 6.5,-7 0,0" fill={palette.goldPrimary} />
              <polygon points="0,-36 -6.5,-7 0,0" fill={palette.goldLight} />
            </g>
          ))}
          <circle cx="0" cy="0" r="6" fill={palette.navy} stroke={palette.goldLight} strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  );
};
