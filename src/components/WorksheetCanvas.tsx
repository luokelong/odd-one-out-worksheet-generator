import React from 'react';
import type {
  HostTier,
  PaperConfig,
  ThemeId,
  ThemeOption,
  WorksheetPageData,
} from '../types/print';
import { formatOddCoordinates, getIconName } from '../utils/puzzleGenerator';
import { type IconThemeColors, VectorIcon } from './VectorIcons';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white line art for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#737373]'],
  },
  {
    id: 'warm-peach',
    name: 'Warm Peach',
    description: 'Cheerful coral-peach & fresh green picture-book tones',
    isPro: true,
    swatchClasses: ['bg-[#FFFDF9]', 'bg-[#E96E42]', 'bg-[#7CB342]'],
  },
  {
    id: 'pastel-classroom',
    name: 'Pastel Classroom',
    description: 'Soft sky, mint & coral macaron classroom palette',
    isPro: true,
    swatchClasses: ['bg-[#F8FBFF]', 'bg-[#6C8EAD]', 'bg-[#EE8F7C]'],
  },
  {
    id: 'classic-storybook',
    name: 'Classic Storybook',
    description: 'Warm ivory paper with navy serif headings & ochre accents',
    isPro: true,
    swatchClasses: ['bg-[#FBF8F1]', 'bg-[#243B53]', 'bg-[#C68B49]'],
  },
];

interface SheetThemePalette {
  pageFill: string;
  outerBorderStroke: string | null;
  outerBorderWidth: number;
  headerBandFill: string | null;
  gridFrameFill: string;
  gridFrameStroke: string;
  gridFrameStrokeWidth: number;
  headingFill: string;
  subtitleFill: string;
  metaFill: string;
  ruleStroke: string;
  answerRingStroke: string;
  answerBadgeFill: string;
  answerBadgeText: string;
  miniDotFill: string;
  titleFont: string;
  bodyFont: string;
  metaFont: string;
  icons: IconThemeColors;
}

const SHEET_THEMES: Record<ThemeId, SheetThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    outerBorderStroke: null,
    outerBorderWidth: 0,
    headerBandFill: null,
    gridFrameFill: '#FFFFFF',
    gridFrameStroke: '#CCCCCC',
    gridFrameStrokeWidth: 0.9,
    headingFill: '#111111',
    subtitleFill: '#4A4A4A',
    metaFill: '#555555',
    ruleStroke: '#888888',
    answerRingStroke: '#111111',
    answerBadgeFill: '#111111',
    answerBadgeText: '#FFFFFF',
    miniDotFill: '#D4D4D4',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    icons: {
      isMonochrome: true,
      ink: '#111111',
      outline: '#111111',
      outlineWidth: 2.5,
      peachBody: '#FFFFFF',
      peachAlt: '#F3F3F3',
      leaf: '#FFFFFF',
      stem: '#111111',
      berryBody: '#FFFFFF',
      berryAlt: '#F3F3F3',
      appleBody: '#FFFFFF',
      appleAlt: '#F3F3F3',
      frosting: '#FFFFFF',
      frostingAlt: '#F3F3F3',
      wrapper: '#FFFFFF',
      bearBody: '#FFFFFF',
      bearAlt: '#F3F3F3',
      bearMuzzle: '#FFFFFF',
      catBody: '#FFFFFF',
      catAlt: '#F3F3F3',
      catInnerEar: '#E5E5E5',
      bunnyBody: '#FFFFFF',
      bunnyAlt: '#F3F3F3',
      bunnyInnerEar: '#E5E5E5',
      owlBody: '#FFFFFF',
      owlAlt: '#F3F3F3',
      owlBelly: '#FFFFFF',
      sunBody: '#FFFFFF',
      sunAlt: '#F3F3F3',
      sunRay: '#FFFFFF',
      starBody: '#FFFFFF',
      starAlt: '#F3F3F3',
      flowerPetal: '#FFFFFF',
      flowerAlt: '#F3F3F3',
      flowerCenter: '#FFFFFF',
      cloudBody: '#FFFFFF',
      cloudAlt: '#F3F3F3',
      raindrop: '#FFFFFF',
      blush: '#D4D4D4',
      eyeHighlight: '#FFFFFF',
      accentStripe: '#111111',
    },
  },
  'warm-peach': {
    pageFill: '#FFFDF9',
    outerBorderStroke: null,
    outerBorderWidth: 0,
    headerBandFill: null,
    gridFrameFill: '#FFFFFF',
    gridFrameStroke: '#EDE0D4',
    gridFrameStrokeWidth: 1.1,
    headingFill: '#2F251E',
    subtitleFill: '#786051',
    metaFill: '#8A7162',
    ruleStroke: '#D6C2B2',
    answerRingStroke: '#D9532F',
    answerBadgeFill: '#E96E42',
    answerBadgeText: '#FFFFFF',
    miniDotFill: '#F2DDD0',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    icons: {
      isMonochrome: false,
      ink: '#2F251E',
      outline: 'none',
      outlineWidth: 0,
      peachBody: '#E96E42',
      peachAlt: '#F2A93B',
      leaf: '#7CB342',
      stem: '#6D4226',
      berryBody: '#E34E55',
      berryAlt: '#F28E42',
      appleBody: '#DF5047',
      appleAlt: '#82B944',
      frosting: '#F48FA2',
      frostingAlt: '#7CC0DD',
      wrapper: '#E6B97A',
      bearBody: '#C48554',
      bearAlt: '#8D9FB3',
      bearMuzzle: '#F6E2CB',
      catBody: '#F2A452',
      catAlt: '#95A5B5',
      catInnerEar: '#F7BFB2',
      bunnyBody: '#F4EFE8',
      bunnyAlt: '#EAD9EA',
      bunnyInnerEar: '#F4A2B0',
      owlBody: '#768FAE',
      owlAlt: '#BA8862',
      owlBelly: '#F6EFE3',
      sunBody: '#F7BD3E',
      sunAlt: '#EE8242',
      sunRay: '#F39832',
      starBody: '#F6C23E',
      starAlt: '#75B4D9',
      flowerPetal: '#F28998',
      flowerAlt: '#85B5E6',
      flowerCenter: '#F6C445',
      cloudBody: '#B8DCF2',
      cloudAlt: '#D8C7EB',
      raindrop: '#579AD4',
      blush: '#F7B093',
      eyeHighlight: '#FFFFFF',
      accentStripe: '#FFFDF9',
    },
  },
  'pastel-classroom': {
    pageFill: '#F8FBFF',
    outerBorderStroke: null,
    outerBorderWidth: 0,
    headerBandFill: '#EBF3FA',
    gridFrameFill: '#FFFFFF',
    gridFrameStroke: '#CFE0EE',
    gridFrameStrokeWidth: 1.1,
    headingFill: '#233345',
    subtitleFill: '#566E85',
    metaFill: '#6B8299',
    ruleStroke: '#BCCFE0',
    answerRingStroke: '#4D7BA1',
    answerBadgeFill: '#5C7FA3',
    answerBadgeText: '#FFFFFF',
    miniDotFill: '#D7E5F2',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    icons: {
      isMonochrome: false,
      ink: '#233345',
      outline: '#364A5E',
      outlineWidth: 1.6,
      peachBody: '#F19480',
      peachAlt: '#F4C76E',
      leaf: '#6EB596',
      stem: '#61534C',
      berryBody: '#E77B84',
      berryAlt: '#F3B073',
      appleBody: '#E57A76',
      appleAlt: '#88C48B',
      frosting: '#F4A9BC',
      frostingAlt: '#8FC7E8',
      wrapper: '#EAD0A3',
      bearBody: '#CCA07A',
      bearAlt: '#95AEC9',
      bearMuzzle: '#F7EBDC',
      catBody: '#F4BE7C',
      catAlt: '#A3B4C7',
      catInnerEar: '#F7C9C4',
      bunnyBody: '#F6F3EF',
      bunnyAlt: '#E6DCF2',
      bunnyInnerEar: '#F4B4C2',
      owlBody: '#86A3C2',
      owlAlt: '#C49F84',
      owlBelly: '#F7F3EB',
      sunBody: '#F7CE68',
      sunAlt: '#F29D78',
      sunRay: '#F4B262',
      starBody: '#F6D16B',
      starAlt: '#8EC2E2',
      flowerPetal: '#F4A6B4',
      flowerAlt: '#97C0E8',
      flowerCenter: '#F7D26C',
      cloudBody: '#C7E2F5',
      cloudAlt: '#DFD4F2',
      raindrop: '#6DA9D6',
      blush: '#F7C0B8',
      eyeHighlight: '#FFFFFF',
      accentStripe: '#FFFFFF',
    },
  },
  'classic-storybook': {
    pageFill: '#FBF8F1',
    outerBorderStroke: '#D9CEBC',
    outerBorderWidth: 1,
    headerBandFill: null,
    gridFrameFill: '#FFFDF8',
    gridFrameStroke: '#E3D9C7',
    gridFrameStrokeWidth: 1,
    headingFill: '#243B53',
    subtitleFill: '#556575',
    metaFill: '#6B7785',
    ruleStroke: '#C8BDA9',
    answerRingStroke: '#B86B35',
    answerBadgeFill: '#243B53',
    answerBadgeText: '#FBF8F1',
    miniDotFill: '#E3DACB',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    metaFont: '"Times", Georgia, serif',
    icons: {
      isMonochrome: false,
      ink: '#243B53',
      outline: '#243B53',
      outlineWidth: 1.7,
      peachBody: '#D97B54',
      peachAlt: '#D8A24A',
      leaf: '#6F906E',
      stem: '#5C4535',
      berryBody: '#C45B5B',
      berryAlt: '#D68C49',
      appleBody: '#C65B52',
      appleAlt: '#789962',
      frosting: '#DC959E',
      frostingAlt: '#7FA5BC',
      wrapper: '#D6B687',
      bearBody: '#B4845C',
      bearAlt: '#7A8EA3',
      bearMuzzle: '#EFE0CA',
      catBody: '#D89E5D',
      catAlt: '#8798A8',
      catInnerEar: '#E6B7A9',
      bunnyBody: '#F2ECE1',
      bunnyAlt: '#DFD4E3',
      bunnyInnerEar: '#DF9EA6',
      owlBody: '#5E7891',
      owlAlt: '#A87D5A',
      owlBelly: '#F2EAE0',
      sunBody: '#E2B24C',
      sunAlt: '#D67F4B',
      sunRay: '#D89640',
      starBody: '#E0B44E',
      starAlt: '#6E9AB5',
      flowerPetal: '#DA8D94',
      flowerAlt: '#7A9EC0',
      flowerCenter: '#E2B550',
      cloudBody: '#BDD4E3',
      cloudAlt: '#D1C7DE',
      raindrop: '#5C89AB',
      blush: '#E6B09D',
      eyeHighlight: '#FFFFFF',
      accentStripe: '#FBF8F1',
    },
  },
};

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

export interface WorksheetCanvasProps {
  title: string;
  subtitle: string;
  showStudentHeader: boolean;
  worksheets: WorksheetPageData[];
  includeAnswerKey: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function WorksheetCanvas({
  title,
  subtitle,
  showStudentHeader,
  worksheets,
  includeAnswerKey,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: WorksheetCanvasProps) {
  const palette = SHEET_THEMES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;
  const footerY = innerY + innerH - 8;

  const totalRenderedPages = worksheets.length + (includeAnswerKey ? 1 : 0);
  const displayTitle = clampText(title || 'Find and Circle the Odd One Out', 46);
  const displaySubtitle = clampText(
    subtitle || 'Look closely at each picture and circle the one that is different.',
    78
  );

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const renderFooter = (leftLabel: string, pageNumber: number) => (
    <g>
      <text
        x={innerX + 6}
        y={footerY}
        fill={palette.metaFill}
        fontFamily={palette.metaFont}
        fontSize={8}
        dominantBaseline="alphabetic"
      >
        {leftLabel}
      </text>

      {showFreeWatermark ? (
        <text
          x={centerX}
          y={footerY}
          fill="#999999"
          fontFamily={palette.bodyFont}
          fontSize={8}
          fontWeight={400}
          letterSpacing={0.4}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          PrintReadyTool.com
        </text>
      ) : null}

      <text
        x={innerX + innerW - 6}
        y={footerY}
        fill={palette.headingFill}
        fontFamily={palette.metaFont}
        fontSize={8}
        fontWeight={700}
        textAnchor="end"
        dominantBaseline="alphabetic"
      >
        {`Page ${pageNumber} of ${totalRenderedPages}`}
      </text>
    </g>
  );

  const renderPageBackdrop = () => (
    <g>
      <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />
      {palette.outerBorderStroke ? (
        <rect
          x={innerX - 6}
          y={innerY - 6}
          width={innerW + 12}
          height={innerH + 12}
          rx={6}
          fill="none"
          stroke={palette.outerBorderStroke}
          strokeWidth={palette.outerBorderWidth}
        />
      ) : null}
    </g>
  );

  const renderWorksheetGrid = (
    worksheet: WorksheetPageData,
    gridFrameX: number,
    gridFrameY: number,
    gridFrameW: number,
    gridFrameH: number,
    highlightAnswers: boolean
  ) => {
    const padX = 18;
    const padY = 18;
    const usableW = gridFrameW - padX * 2;
    const usableH = gridFrameH - padY * 2;
    const cellW = usableW / worksheet.cols;
    const cellH = usableH / worksheet.rows;
    const iconSize = Math.min(cellW, cellH) * 0.84;
    const oddMap = new Map(worksheet.oddCells.map((cell) => [cell.index, cell]));

    const totalCells = worksheet.cols * worksheet.rows;
    const cells = Array.from({ length: totalCells }, (_, idx) => idx);

    return (
      <g>
        {/* Clean rounded grid enclosure matching the reference worksheet's airy framing */}
        <rect
          x={gridFrameX}
          y={gridFrameY}
          width={gridFrameW}
          height={gridFrameH}
          rx={16}
          fill={palette.gridFrameFill}
          stroke={palette.gridFrameStroke}
          strokeWidth={palette.gridFrameStrokeWidth}
        />

        {cells.map((cellIndex) => {
          const row = Math.floor(cellIndex / worksheet.cols);
          const col = cellIndex % worksheet.cols;
          const cx = gridFrameX + padX + col * cellW + cellW / 2;
          const cy = gridFrameY + padY + row * cellH + cellH / 2;
          const oddEntry = oddMap.get(cellIndex);
          const isOdd = Boolean(oddEntry);
          const ringR = iconSize * 0.56;

          return (
            <g key={cellIndex}>
              {highlightAnswers && isOdd ? (
                <g>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={ringR}
                    fill="none"
                    stroke={palette.answerRingStroke}
                    strokeWidth={2.4}
                    strokeDasharray="6 3.5"
                  />
                  <circle
                    cx={cx + ringR * 0.72}
                    cy={cy - ringR * 0.72}
                    r={7.5}
                    fill={palette.answerBadgeFill}
                  />
                  <text
                    x={cx + ringR * 0.72}
                    y={cy - ringR * 0.72 + 2.8}
                    fill={palette.answerBadgeText}
                    fontFamily={palette.bodyFont}
                    fontSize={7.5}
                    fontWeight={700}
                    textAnchor="middle"
                  >
                    {worksheet.oddCells.findIndex((c) => c.index === cellIndex) + 1}
                  </text>
                </g>
              ) : null}

              <VectorIcon
                iconId={worksheet.iconId}
                variant={oddEntry ? oddEntry.variant : null}
                colors={palette.icons}
                x={cx - iconSize / 2}
                y={cy - iconSize / 2}
                size={iconSize}
                muted={highlightAnswers && !isOdd}
              />
            </g>
          );
        })}
      </g>
    );
  };

  const renderMultiPageAnswerKey = (pageIndex: number, pageNumber: number) => {
    const headerTopY = innerY + 12;
    const areaX = innerX + 6;
    const areaY = innerY + 72;
    const areaW = innerW - 12;
    const areaH = footerY - 24 - areaY;
    const count = worksheets.length;
    const colsLayout = 2;
    const rowsLayout = count <= 2 ? 1 : 2;
    const gap = 16;
    const cardW = (areaW - gap * (colsLayout - 1)) / colsLayout;
    const cardH =
      rowsLayout === 1
        ? Math.min(areaH * 0.72, 370)
        : (areaH - gap * (rowsLayout - 1)) / rowsLayout;
    const verticalOffset = rowsLayout === 1 ? (areaH - cardH) / 2 : 0;

    return (
      <div
        key={`${paper.id}-answer-key`}
        className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
      >
        <svg
          ref={(el) => onRegisterSvg(pageIndex, el)}
          xmlns="http://www.w3.org/2000/svg"
          width={widthPt}
          height={heightPt}
          viewBox={`0 0 ${widthPt} ${heightPt}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto block"
          role="img"
          aria-label={`${displayTitle} - Answer Key`}
        >
          {renderPageBackdrop()}

          {palette.headerBandFill ? (
            <rect
              x={innerX + 6}
              y={innerY + 4}
              width={innerW - 12}
              height={54}
              rx={12}
              fill={palette.headerBandFill}
            />
          ) : null}

          <text
            x={centerX}
            y={headerTopY + 18}
            fill={palette.headingFill}
            fontFamily={palette.titleFont}
            fontSize={19}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            Answer Key
          </text>
          <text
            x={centerX}
            y={headerTopY + 36}
            fill={palette.subtitleFill}
            fontFamily={palette.bodyFont}
            fontSize={10}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {`${displayTitle}  ·  ${worksheets.length} Worksheets`}
          </text>

          {worksheets.map((ws, idx) => {
            const cIdx = idx % colsLayout;
            const rIdx = Math.floor(idx / colsLayout);
            const cardX = areaX + cIdx * (cardW + gap);
            const cardY = areaY + verticalOffset + rIdx * (cardH + gap);

            const miniPadX = 24;
            const miniTopY = cardY + 34;
            const miniBottomPad = 32;
            const miniW = cardW - miniPadX - 14;
            const miniH = cardH - 34 - miniBottomPad;
            const cellW = miniW / ws.cols;
            const cellH = miniH / ws.rows;
            const dotR = Math.min(cellW, cellH) * 0.2;
            const oddIconSize = Math.min(cellW, cellH) * 0.88;
            const oddMap = new Map(ws.oddCells.map((cell) => [cell.index, cell]));

            return (
              <g key={ws.worksheetNumber}>
                <rect
                  x={cardX}
                  y={cardY}
                  width={cardW}
                  height={cardH}
                  rx={12}
                  fill={palette.gridFrameFill}
                  stroke={palette.gridFrameStroke}
                  strokeWidth={palette.gridFrameStrokeWidth}
                />

                <text
                  x={cardX + 14}
                  y={cardY + 20}
                  fill={palette.headingFill}
                  fontFamily={palette.titleFont}
                  fontSize={10.5}
                  fontWeight={700}
                >
                  {`Worksheet ${ws.worksheetNumber} · ${getIconName(ws.iconId)}`}
                </text>

                {/* Column numbers */}
                {Array.from({ length: ws.cols }, (_, col) => (
                  <text
                    key={`col-${col}`}
                    x={cardX + miniPadX + col * cellW + cellW / 2}
                    y={miniTopY - 3}
                    fill={palette.metaFill}
                    fontFamily={palette.metaFont}
                    fontSize={7}
                    textAnchor="middle"
                  >
                    {col + 1}
                  </text>
                ))}

                {/* Row numbers */}
                {Array.from({ length: ws.rows }, (_, row) => (
                  <text
                    key={`row-${row}`}
                    x={cardX + 13}
                    y={miniTopY + row * cellH + cellH / 2 + 2.5}
                    fill={palette.metaFill}
                    fontFamily={palette.metaFont}
                    fontSize={7}
                    textAnchor="middle"
                  >
                    {row + 1}
                  </text>
                ))}

                {/* Mini grid cells */}
                {Array.from({ length: ws.cols * ws.rows }, (_, cellIdx) => {
                  const row = Math.floor(cellIdx / ws.cols);
                  const col = cellIdx % ws.cols;
                  const cx = cardX + miniPadX + col * cellW + cellW / 2;
                  const cy = miniTopY + row * cellH + cellH / 2;
                  const oddEntry = oddMap.get(cellIdx);

                  if (oddEntry) {
                    return (
                      <g key={cellIdx}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={Math.min(cellW, cellH) * 0.48}
                          fill="none"
                          stroke={palette.answerRingStroke}
                          strokeWidth={1.8}
                        />
                        <VectorIcon
                          iconId={ws.iconId}
                          variant={oddEntry.variant}
                          colors={palette.icons}
                          x={cx - oddIconSize / 2}
                          y={cy - oddIconSize / 2}
                          size={oddIconSize}
                        />
                      </g>
                    );
                  }

                  return (
                    <circle
                      key={cellIdx}
                      cx={cx}
                      cy={cy}
                      r={dotR}
                      fill={palette.miniDotFill}
                    />
                  );
                })}

                {/* Coordinate summary */}
                <text
                  x={cardX + cardW / 2}
                  y={cardY + cardH - 12}
                  fill={palette.headingFill}
                  fontFamily={palette.metaFont}
                  fontSize={8}
                  fontWeight={700}
                  textAnchor="middle"
                >
                  {formatOddCoordinates(ws.oddCells)}
                </text>
              </g>
            );
          })}

          {renderFooter('Answer Key', pageNumber)}
        </svg>
      </div>
    );
  };

  return (
    <>
      {worksheets.map((ws, idx) => {
        const pageNumber = idx + 1;
        const headerTopY = innerY + 12;
        const studentRowY = innerY + 74;
        const gridFrameX = innerX + 6;
        const gridFrameW = innerW - 12;
        const gridFrameY = showStudentHeader ? innerY + 94 : innerY + 66;
        const gridFrameH = footerY - 22 - gridFrameY;
        const oddWord = ws.oddCells.length === 1 ? '1 odd picture' : `${ws.oddCells.length} odd pictures`;
        const footerLeft =
          worksheets.length > 1
            ? `Worksheet ${ws.worksheetNumber} · ${getIconName(ws.iconId)} · ${ws.cols}×${ws.rows} · ${oddWord}`
            : `${getIconName(ws.iconId)} · ${ws.cols}×${ws.rows} Grid · ${oddWord}`;

        return (
          <div
            key={`${paper.id}-ws-${ws.worksheetNumber}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(idx, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`${displayTitle} - Worksheet ${ws.worksheetNumber}`}
            >
              {renderPageBackdrop()}

              {/* Subtle Pastel Classroom header tint */}
              {palette.headerBandFill ? (
                <rect
                  x={innerX + 6}
                  y={innerY + 4}
                  width={innerW - 12}
                  height={54}
                  rx={12}
                  fill={palette.headerBandFill}
                />
              ) : null}

              {/* Centered Header Title & Instruction */}
              <text
                x={centerX}
                y={headerTopY + 19}
                fill={palette.headingFill}
                fontFamily={palette.titleFont}
                fontSize={19.5}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {displayTitle}
              </text>
              <text
                x={centerX}
                y={headerTopY + 37}
                fill={palette.subtitleFill}
                fontFamily={palette.bodyFont}
                fontSize={10.5}
                fontWeight={400}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {displaySubtitle}
              </text>

              {/* Optional Minimalist Student Name / Date / Found Strip */}
              {showStudentHeader ? (
                <g>
                  <text
                    x={gridFrameX + 4}
                    y={studentRowY + 8}
                    fill={palette.headingFill}
                    fontFamily={palette.bodyFont}
                    fontSize={9.5}
                    fontWeight={700}
                  >
                    Name:
                  </text>
                  <line
                    x1={gridFrameX + 40}
                    y1={studentRowY + 10}
                    x2={gridFrameX + 235}
                    y2={studentRowY + 10}
                    stroke={palette.ruleStroke}
                    strokeWidth={0.9}
                  />

                  <text
                    x={gridFrameX + 255}
                    y={studentRowY + 8}
                    fill={palette.headingFill}
                    fontFamily={palette.bodyFont}
                    fontSize={9.5}
                    fontWeight={700}
                  >
                    Date:
                  </text>
                  <line
                    x1={gridFrameX + 286}
                    y1={studentRowY + 10}
                    x2={gridFrameX + 400}
                    y2={studentRowY + 10}
                    stroke={palette.ruleStroke}
                    strokeWidth={0.9}
                  />

                  <text
                    x={gridFrameX + gridFrameW - 4}
                    y={studentRowY + 8}
                    fill={palette.headingFill}
                    fontFamily={palette.bodyFont}
                    fontSize={9.5}
                    fontWeight={700}
                    textAnchor="end"
                  >
                    {`Found: _____ / ${ws.oddCells.length}`}
                  </text>
                </g>
              ) : null}

              {/* Main Pure-Vector Icon Puzzle Grid */}
              {renderWorksheetGrid(ws, gridFrameX, gridFrameY, gridFrameW, gridFrameH, false)}

              {/* Crisp Footer */}
              {renderFooter(footerLeft, pageNumber)}
            </svg>
          </div>
        );
      })}

      {/* Optional Answer Key Page */}
      {includeAnswerKey
        ? worksheets.length === 1
          ? (() => {
              const ws = worksheets[0];
              const pageIndex = worksheets.length;
              const pageNumber = totalRenderedPages;
              const headerTopY = innerY + 12;
              const gridFrameX = innerX + 6;
              const gridFrameW = innerW - 12;
              const gridFrameY = innerY + 68;
              const gridFrameH = footerY - 46 - gridFrameY;

              return (
                <div
                  key={`${paper.id}-answer-key-single`}
                  className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
                >
                  <svg
                    ref={(el) => onRegisterSvg(pageIndex, el)}
                    xmlns="http://www.w3.org/2000/svg"
                    width={widthPt}
                    height={heightPt}
                    viewBox={`0 0 ${widthPt} ${heightPt}`}
                    preserveAspectRatio="xMidYMid meet"
                    className="w-full h-auto block"
                    role="img"
                    aria-label={`${displayTitle} - Answer Key`}
                  >
                    {renderPageBackdrop()}

                    {palette.headerBandFill ? (
                      <rect
                        x={innerX + 6}
                        y={innerY + 4}
                        width={innerW - 12}
                        height={54}
                        rx={12}
                        fill={palette.headerBandFill}
                      />
                    ) : null}

                    <text
                      x={centerX}
                      y={headerTopY + 19}
                      fill={palette.headingFill}
                      fontFamily={palette.titleFont}
                      fontSize={19.5}
                      fontWeight={700}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      Answer Key
                    </text>
                    <text
                      x={centerX}
                      y={headerTopY + 37}
                      fill={palette.subtitleFill}
                      fontFamily={palette.bodyFont}
                      fontSize={10.5}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      {displayTitle}
                    </text>

                    {renderWorksheetGrid(
                      ws,
                      gridFrameX,
                      gridFrameY,
                      gridFrameW,
                      gridFrameH,
                      true
                    )}

                    {/* Exact Row/Col Coordinate Callout */}
                    <text
                      x={centerX}
                      y={footerY - 24}
                      fill={palette.headingFill}
                      fontFamily={palette.metaFont}
                      fontSize={9.5}
                      fontWeight={700}
                      textAnchor="middle"
                    >
                      {`Location: ${formatOddCoordinates(ws.oddCells)}`}
                    </text>

                    {renderFooter(`Answer Key · ${getIconName(ws.iconId)}`, pageNumber)}
                  </svg>
                </div>
              );
            })()
          : renderMultiPageAnswerKey(worksheets.length, totalRenderedPages)
        : null}
    </>
  );
}
