export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId =
  | 'ink-saver'
  | 'warm-peach'
  | 'pastel-classroom'
  | 'classic-storybook';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export type IconId =
  | 'peach'
  | 'strawberry'
  | 'apple'
  | 'cupcake'
  | 'bear'
  | 'cat'
  | 'bunny'
  | 'owl'
  | 'sun'
  | 'star'
  | 'flower'
  | 'cloud';

export type IconCategory = 'fruits' | 'animals' | 'nature';

export interface IconMeta {
  id: IconId;
  name: string;
  category: IconCategory;
}

export type GridPresetId = '4x5' | '5x6' | '6x7' | '7x8';

export interface GridPresetConfig {
  id: GridPresetId;
  label: string;
  cols: number;
  rows: number;
  ageHint: string;
}

export type DifficultyLevel = 'easy' | 'medium' | 'hard' | 'mixed';

export type DifferenceVariant = 'missing-face' | 'accent-swap' | 'subtle-flip';

export interface OddCellEntry {
  index: number;
  row: number; // 1-indexed
  col: number; // 1-indexed
  variant: DifferenceVariant;
}

export interface WorksheetPageData {
  worksheetNumber: number; // 1-indexed
  iconId: IconId;
  cols: number;
  rows: number;
  oddCells: OddCellEntry[];
}

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
  requestId?: string;
}

export interface ExportPayload extends ExportMeta {
  requestId: string;
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  requestId: string;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export type ExportCompleteStatus = 'success' | 'error' | 'cancelled';

export interface ExportCompleteEvent {
  requestId?: string;
  status: ExportCompleteStatus;
  message?: string;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}
