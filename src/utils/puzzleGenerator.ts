import type {
  DifficultyLevel,
  DifferenceVariant,
  GridPresetConfig,
  GridPresetId,
  IconId,
  IconMeta,
  OddCellEntry,
  WorksheetPageData,
} from '../types/print';

export const ICON_CATALOG: IconMeta[] = [
  // Fruits & Treats
  { id: 'peach', name: 'Peach', category: 'fruits' },
  { id: 'strawberry', name: 'Strawberry', category: 'fruits' },
  { id: 'apple', name: 'Apple', category: 'fruits' },
  { id: 'cupcake', name: 'Cupcake', category: 'fruits' },
  // Cute Animals
  { id: 'bear', name: 'Bear', category: 'animals' },
  { id: 'cat', name: 'Cat', category: 'animals' },
  { id: 'bunny', name: 'Bunny', category: 'animals' },
  { id: 'owl', name: 'Owl', category: 'animals' },
  // Sky & Nature
  { id: 'sun', name: 'Sun', category: 'nature' },
  { id: 'star', name: 'Star', category: 'nature' },
  { id: 'flower', name: 'Flower', category: 'nature' },
  { id: 'cloud', name: 'Cloud', category: 'nature' },
];

export const VALID_ICON_IDS = new Set<IconId>(ICON_CATALOG.map((icon) => icon.id));

export const GRID_PRESETS: Record<GridPresetId, GridPresetConfig> = {
  '4x5': {
    id: '4x5',
    label: '4 × 5',
    cols: 4,
    rows: 5,
    ageHint: '20 items · Ages 3–4',
  },
  '5x6': {
    id: '5x6',
    label: '5 × 6',
    cols: 5,
    rows: 6,
    ageHint: '30 items · Ages 4–6',
  },
  '6x7': {
    id: '6x7',
    label: '6 × 7',
    cols: 6,
    rows: 7,
    ageHint: '42 items · Ages 6–8',
  },
  '7x8': {
    id: '7x8',
    label: '7 × 8',
    cols: 7,
    rows: 8,
    ageHint: '56 items · Challenge',
  },
};

export const GRID_PRESET_LIST: GridPresetConfig[] = [
  GRID_PRESETS['4x5'],
  GRID_PRESETS['5x6'],
  GRID_PRESETS['6x7'],
  GRID_PRESETS['7x8'],
];

export const DIFFICULTY_OPTIONS: {
  id: DifficultyLevel;
  label: string;
  description: string;
}[] = [
  {
    id: 'easy',
    label: 'Easy',
    description: 'Missing face & accent detail for quick visual recognition.',
  },
  {
    id: 'medium',
    label: 'Medium',
    description: 'Distinct pattern or color-accent cue (also clear in B&W).',
  },
  {
    id: 'hard',
    label: 'Hard',
    description: 'Subtle wink, expression, or flipped leaf/ear direction.',
  },
  {
    id: 'mixed',
    label: 'Mixed',
    description: 'Blends all difference styles across odd items and pages.',
  },
];

const MIXED_VARIANTS: DifferenceVariant[] = [
  'missing-face',
  'accent-swap',
  'subtle-flip',
];

/**
 * Fast, deterministic PRNG (Mulberry32) so puzzles remain reproducible across reloads,
 * paper switches, and theme previews until the user clicks Shuffle.
 */
function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function resolveVariant(
  difficulty: DifficultyLevel,
  pageIndex: number,
  oddIdx: number,
  rng: () => number
): DifferenceVariant {
  if (difficulty === 'easy') return 'missing-face';
  if (difficulty === 'medium') return 'accent-swap';
  if (difficulty === 'hard') return 'subtle-flip';
  // Mixed: deterministically rotate & jitter so multi-odd / multi-page sets cover variety
  const offset = Math.floor(rng() * MIXED_VARIANTS.length);
  return MIXED_VARIANTS[(pageIndex + oddIdx + offset) % MIXED_VARIANTS.length];
}

export function createRandomSeed(excludeSeed?: number): number {
  let candidate = 1;
  for (let attempt = 0; attempt < 6; attempt += 1) {
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const buf = new Uint32Array(1);
      crypto.getRandomValues(buf);
      candidate = (buf[0] % 8999999) + 1;
    } else {
      candidate = Math.floor(Math.random() * 8999999) + 1;
    }
    if (candidate !== excludeSeed) {
      return candidate;
    }
  }
  return ((excludeSeed ?? 1) % 8999998) + 1;
}

function pickWellSpacedIndices(
  cols: number,
  rows: number,
  count: number,
  rng: () => number,
  avoidIndices: Set<number>
): number[] {
  const total = cols * rows;
  const clampedCount = Math.max(1, Math.min(count, total));
  const chosen: number[] = [];

  // Attempt to pick cells that are well spaced and distinct from the previous page's odd cells
  let attempts = 0;
  while (chosen.length < clampedCount && attempts < 240) {
    attempts += 1;
    const candidate = Math.floor(rng() * total);
    if (chosen.includes(candidate)) {
      continue;
    }

    if (attempts < 100 && avoidIndices.has(candidate)) {
      continue;
    }

    const candRow = Math.floor(candidate / cols);
    const candCol = candidate % cols;
    const tooClose =
      attempts < 140 &&
      chosen.some((existing) => {
        const exRow = Math.floor(existing / cols);
        const exCol = existing % cols;
        return Math.abs(exRow - candRow) + Math.abs(exCol - candCol) < 2;
      });

    if (!tooClose) {
      chosen.push(candidate);
    }
  }

  // Fallback linear fill if random loop somehow stopped early
  for (let i = 0; chosen.length < clampedCount && i < total; i += 1) {
    if (!chosen.includes(i)) {
      chosen.push(i);
    }
  }

  return chosen.sort((a, b) => a - b);
}

export function getIconName(iconId: IconId): string {
  return ICON_CATALOG.find((item) => item.id === iconId)?.name ?? 'Peach';
}

export function formatOddCoordinates(oddCells: OddCellEntry[]): string {
  return oddCells.map((cell) => `Row ${cell.row}, Col ${cell.col}`).join('  ·  ');
}

export interface GenerateWorksheetsParams {
  iconId: IconId;
  varyIconsPerPage: boolean;
  gridPreset: GridPresetId;
  difficulty: DifficultyLevel;
  oddCount: number;
  worksheetPages: number;
  seed: number;
}

export function generateWorksheetPages(
  params: GenerateWorksheetsParams
): WorksheetPageData[] {
  const {
    iconId,
    varyIconsPerPage,
    gridPreset,
    difficulty,
    oddCount,
    worksheetPages,
    seed,
  } = params;

  const grid = GRID_PRESETS[gridPreset];
  const safePageCount = Math.max(1, Math.min(4, Math.round(worksheetPages)));
  const safeOddCount = Math.max(1, Math.min(3, Math.round(oddCount)));

  const iconRng = mulberry32((seed * 2654435761) >>> 0);

  // Build non-repeating icon list starting with user's chosen icon when varying per page
  const otherIcons = ICON_CATALOG.map((item) => item.id).filter((id) => id !== iconId);
  for (let i = otherIcons.length - 1; i > 0; i -= 1) {
    const j = Math.floor(iconRng() * (i + 1));
    [otherIcons[i], otherIcons[j]] = [otherIcons[j], otherIcons[i]];
  }
  const pageIconOrder: IconId[] = [iconId, ...otherIcons];

  const pages: WorksheetPageData[] = [];
  let prevPageIndices = new Set<number>();

  for (let pageIdx = 0; pageIdx < safePageCount; pageIdx += 1) {
    const pageRng = mulberry32(
      ((seed * 2246822519) ^ ((pageIdx + 1) * 3266489917) ^ (grid.cols * 668265263)) >>> 0
    );
    const pageIconId = varyIconsPerPage
      ? pageIconOrder[pageIdx % pageIconOrder.length]
      : iconId;

    const indices = pickWellSpacedIndices(
      grid.cols,
      grid.rows,
      safeOddCount,
      pageRng,
      prevPageIndices
    );
    prevPageIndices = new Set(indices);

    const oddCells: OddCellEntry[] = indices.map((cellIndex, oddIdx) => ({
      index: cellIndex,
      row: Math.floor(cellIndex / grid.cols) + 1,
      col: (cellIndex % grid.cols) + 1,
      variant: resolveVariant(difficulty, pageIdx, oddIdx, pageRng),
    }));

    pages.push({
      worksheetNumber: pageIdx + 1,
      iconId: pageIconId,
      cols: grid.cols,
      rows: grid.rows,
      oddCells,
    });
  }

  return pages;
}
