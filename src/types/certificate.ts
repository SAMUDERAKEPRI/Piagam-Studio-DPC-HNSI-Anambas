import { InkTone } from '../utils/inkExtractor';

export type CertificateThemeId =
  | 'biru-laut'
  | 'biru-laut-cerah'
  | 'maritim-klasik'
  | 'gading-eksekutif'
  | 'samudera-royal';

export type CertificateOrientation = 'portrait' | 'landscape';
export type StampMode = 'vector' | 'scan' | 'none';
export type SignatureMode = 'scan' | 'none';

export interface OverlayTransform {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  opacity: number;
}

export interface CertificateData {
  title: string;
  titleSubtitle: string;
  certificateNumber: string;
  recipientIntro: string;
  recipientName: string;
  recipientRole: string;
  citationBody: string;
  placeAndDate: string;
  orgLine1: string;
  orgLine2: string;
  orgLine3: string;
  signerTitleTop: string;
  signerName: string;
  signerTitleBottom: string;
  showSignerTitleBottom: boolean;
  showSignatureLine: boolean;
}

export interface CertificateDesignSettings {
  theme: CertificateThemeId;
  orientation: CertificateOrientation;
  recipientNameSize: number;
  citationSize: number;
  showWatermarks: boolean;
  showCompass: boolean;
  showWaves: boolean;
  showSignaturePlaque: boolean;
  stampMode: StampMode;
  signatureMode: SignatureMode;
  stampSensitivity: number;
  signatureSensitivity: number;
  inkTone: InkTone;
  customStampSrc: string | null;
  customSignatureSrc: string | null;
  stampTransform: OverlayTransform;
  signatureTransform: OverlayTransform;
}

export const DEFAULT_CERTIFICATE_DATA: CertificateData = {
  title: 'PIAGAM PENGHARGAAN',
  titleSubtitle:
    'DEWAN PIMPINAN CABANG HIMPUNAN NELAYAN SELURUH INDONESIA\nKABUPATEN KEPULAUAN ANAMBAS',
  certificateNumber: 'Nomor: 001/DPC-HNSI/KKA/XII/2026',
  recipientIntro: 'Diberikan kepada:',
  recipientName: 'Fetri Ardiansyah, S.St.Pi., M.Si.',
  recipientRole: 'Kabid Tangkap DP3 Kabupaten Kepulauan Anambas',
  citationBody:
    'Atas dedikasi, kontribusi nyata, dan sinergi dalam mendukung pemberdayaan serta perlindungan nelayan perbatasan di Kabupaten Kepulauan Anambas.',
  placeAndDate: 'Tarempa, 14 Desember 2026',
  orgLine1: 'DEWAN PIMPINAN CABANG',
  orgLine2: 'HIMPUNAN NELAYAN SELURUH INDONESIA',
  orgLine3: 'KABUPATEN KEPULAUAN ANAMBAS',
  signerTitleTop: 'Ketua,',
  signerName: 'Agustar',
  signerTitleBottom: 'Ketua DPC HNSI Kabupaten Kepulauan Anambas',
  showSignerTitleBottom: false,
  showSignatureLine: true,
};

export const DEFAULT_DESIGN_SETTINGS: CertificateDesignSettings = {
  theme: 'biru-laut',
  orientation: 'portrait',
  recipientNameSize: 40,
  citationSize: 17.5,
  showWatermarks: true,
  showCompass: true,
  showWaves: true,
  showSignaturePlaque: false,
  stampMode: 'vector',
  signatureMode: 'scan',
  stampSensitivity: 58,
  signatureSensitivity: 62,
  inkTone: 'ice',
  customStampSrc: null,
  customSignatureSrc: null,
  stampTransform: {
    x: -74,
    y: -6,
    scale: 1,
    rotation: -6,
    opacity: 0.92,
  },
  signatureTransform: {
    x: 24,
    y: -12,
    scale: 1.05,
    rotation: -2,
    opacity: 0.98,
  },
};

export interface ThemePalette {
  id: CertificateThemeId;
  label: string;
  subtitle: string;
  isDarkPaper: boolean;
  defaultInkTone: InkTone;
  paperBg: string;
  paperGradient: string;
  navy: string;
  borderBandColor: string;
  innerBorderAccent: string;
  goldPrimary: string;
  goldLight: string;
  goldDark: string;
  titleColor: string;
  recipientColor: string;
  bodyTextColor: string;
  mutedTextColor: string;
  orgTextColor: string;
  ornamentColor: string;
  watermarkColor: string;
}

export const THEME_PALETTES: Record<CertificateThemeId, ThemePalette> = {
  'biru-laut': {
    id: 'biru-laut',
    label: 'Biru Laut Samudera',
    subtitle: 'Latar biru laut gradien dengan teks putih & emas',
    isDarkPaper: true,
    defaultInkTone: 'ice',
    paperBg: '#0A4B7E',
    paperGradient:
      'radial-gradient(circle at 50% 34%, #1269A6 0%, #0B4D80 48%, #07335A 82%, #052542 100%)',
    navy: '#062442',
    borderBandColor: '#05223E',
    innerBorderAccent: '#8ED0FA',
    goldPrimary: '#E3B953',
    goldLight: '#FCE79C',
    goldDark: '#A87D22',
    titleColor: '#F6D97C',
    recipientColor: '#FFFFFF',
    bodyTextColor: '#EAF5FF',
    mutedTextColor: '#CBE6FA',
    orgTextColor: '#F6D97C',
    ornamentColor: '#F3D06B',
    watermarkColor: '#8ED2FF',
  },
  'biru-laut-cerah': {
    id: 'biru-laut-cerah',
    label: 'Biru Laut Cerah',
    subtitle: 'Latar biru laut lembut dengan stempel biru asli',
    isDarkPaper: false,
    defaultInkTone: 'royal',
    paperBg: '#E6F3FB',
    paperGradient:
      'radial-gradient(circle at 50% 38%, #F4FAFE 0%, #E3F2FB 58%, #CDE6F6 100%)',
    navy: '#0A335C',
    borderBandColor: '#0A335C',
    innerBorderAccent: '#0A335C',
    goldPrimary: '#BE9438',
    goldLight: '#ECD17D',
    goldDark: '#87631A',
    titleColor: '#9E7722',
    recipientColor: '#082E54',
    bodyTextColor: '#13314F',
    mutedTextColor: '#2B5175',
    orgTextColor: '#0A335C',
    ornamentColor: '#C59C3E',
    watermarkColor: '#6EAEE0',
  },
  'maritim-klasik': {
    id: 'maritim-klasik',
    label: 'Maritim Klasik (Krem)',
    subtitle: 'Krem gading, biru navy & tali emas',
    isDarkPaper: false,
    defaultInkTone: 'royal',
    paperBg: '#FAF6EC',
    paperGradient:
      'radial-gradient(circle at 50% 42%, #FFFDF7 0%, #FAF5E8 62%, #F2EAD7 100%)',
    navy: '#0F274D',
    borderBandColor: '#0F274D',
    innerBorderAccent: '#0F274D',
    goldPrimary: '#B88E3B',
    goldLight: '#E5C675',
    goldDark: '#87631F',
    titleColor: '#A98233',
    recipientColor: '#0F274D',
    bodyTextColor: '#1E293B',
    mutedTextColor: '#334155',
    orgTextColor: '#0F274D',
    ornamentColor: '#C59D45',
    watermarkColor: '#C5B084',
  },
  'gading-eksekutif': {
    id: 'gading-eksekutif',
    label: 'Putih Gading Eksekutif',
    subtitle: 'Bersih modern ala template Canva Pro',
    isDarkPaper: false,
    defaultInkTone: 'royal',
    paperBg: '#FFFFFF',
    paperGradient: 'linear-gradient(180deg, #FFFFFF 0%, #FBFBF8 100%)',
    navy: '#102542',
    borderBandColor: '#102542',
    innerBorderAccent: '#102542',
    goldPrimary: '#C09840',
    goldLight: '#EAD18D',
    goldDark: '#8C6A22',
    titleColor: '#9C7628',
    recipientColor: '#102542',
    bodyTextColor: '#1F2937',
    mutedTextColor: '#475569',
    orgTextColor: '#102542',
    ornamentColor: '#C9A44C',
    watermarkColor: '#D6C7A3',
  },
  'samudera-royal': {
    id: 'samudera-royal',
    label: 'Samudera Royal',
    subtitle: 'Bingkai navy dalam & aksen emas foil',
    isDarkPaper: false,
    defaultInkTone: 'navy',
    paperBg: '#F6F4EE',
    paperGradient:
      'radial-gradient(circle at 50% 38%, #FCFBF7 0%, #F4EFE2 75%, #EAE1CE 100%)',
    navy: '#0A1E3D',
    borderBandColor: '#0A1E3D',
    innerBorderAccent: '#0A1E3D',
    goldPrimary: '#C9A045',
    goldLight: '#F0D589',
    goldDark: '#7E5C1B',
    titleColor: '#9E7727',
    recipientColor: '#0A1E3D',
    bodyTextColor: '#172336',
    mutedTextColor: '#334155',
    orgTextColor: '#0A1E3D',
    ornamentColor: '#C9A045',
    watermarkColor: '#BFA97E',
  },
};

export interface SavedRecipient {
  id: string;
  recipientName: string;
  recipientRole: string;
  certificateNumber: string;
  citationBody?: string;
}
