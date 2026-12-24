import React from 'react';
import type { DifferenceVariant, IconId } from '../types/print';

export interface IconThemeColors {
  isMonochrome: boolean;
  ink: string;
  outline: string;
  outlineWidth: number;
  peachBody: string;
  peachAlt: string;
  leaf: string;
  stem: string;
  berryBody: string;
  berryAlt: string;
  appleBody: string;
  appleAlt: string;
  frosting: string;
  frostingAlt: string;
  wrapper: string;
  bearBody: string;
  bearAlt: string;
  bearMuzzle: string;
  catBody: string;
  catAlt: string;
  catInnerEar: string;
  bunnyBody: string;
  bunnyAlt: string;
  bunnyInnerEar: string;
  owlBody: string;
  owlAlt: string;
  owlBelly: string;
  sunBody: string;
  sunAlt: string;
  sunRay: string;
  starBody: string;
  starAlt: string;
  flowerPetal: string;
  flowerAlt: string;
  flowerCenter: string;
  cloudBody: string;
  cloudAlt: string;
  raindrop: string;
  blush: string;
  eyeHighlight: string;
  accentStripe: string;
}

export const UI_PICKER_ICON_COLORS: IconThemeColors = {
  isMonochrome: false,
  ink: '#1E293B',
  outline: '#334155',
  outlineWidth: 2.2,
  peachBody: '#EC7649',
  peachAlt: '#F2AE44',
  leaf: '#78B342',
  stem: '#6D4428',
  berryBody: '#E2535A',
  berryAlt: '#F09348',
  appleBody: '#DF554E',
  appleAlt: '#82B94D',
  frosting: '#F497A9',
  frostingAlt: '#7CBFE0',
  wrapper: '#E6B97E',
  bearBody: '#C48A5A',
  bearAlt: '#8FA3B8',
  bearMuzzle: '#F5DFC6',
  catBody: '#F2A95B',
  catAlt: '#94A3B8',
  catInnerEar: '#F7C2B6',
  bunnyBody: '#F3EEE8',
  bunnyAlt: '#E7D5E8',
  bunnyInnerEar: '#F4A6B4',
  owlBody: '#7D95B2',
  owlAlt: '#B68964',
  owlBelly: '#F4EDE1',
  sunBody: '#F6BE42',
  sunAlt: '#EE854A',
  sunRay: '#F39B38',
  starBody: '#F5C443',
  starAlt: '#77B6D9',
  flowerPetal: '#F28E9D',
  flowerAlt: '#8BB9E8',
  flowerCenter: '#F6C64B',
  cloudBody: '#BBDDF2',
  cloudAlt: '#D7C8EC',
  raindrop: '#5C9ED6',
  blush: '#F7B49E',
  eyeHighlight: '#FFFFFF',
  accentStripe: '#FFFFFF',
};

interface RenderIconProps {
  iconId: IconId;
  variant: DifferenceVariant | null; // null = normal icon
  colors: IconThemeColors;
  x: number;
  y: number;
  size: number;
  muted?: boolean;
}

function CuteFace({
  cx = 50,
  ey = 56,
  eyeGap = 11.5,
  eyeR = 3.7,
  my = 65.5,
  blushDx = 16.5,
  blushDy = 5.5,
  colors,
  winkRight = false,
  surprisedMouth = false,
}: {
  cx?: number;
  ey?: number;
  eyeGap?: number;
  eyeR?: number;
  my?: number;
  blushDx?: number;
  blushDy?: number;
  colors: IconThemeColors;
  winkRight?: boolean;
  surprisedMouth?: boolean;
}) {
  return (
    <g>
      {/* Left eye */}
      <circle cx={cx - eyeGap} cy={ey} r={eyeR} fill={colors.ink} />
      <circle
        cx={cx - eyeGap - eyeR * 0.32}
        cy={ey - eyeR * 0.32}
        r={eyeR * 0.36}
        fill={colors.eyeHighlight}
      />

      {/* Right eye (or cheeky wink for subtle-flip) */}
      {winkRight ? (
        <path
          d={`M ${cx + eyeGap - 4.2} ${ey + 0.8} Q ${cx + eyeGap} ${ey - 4.2} ${cx + eyeGap + 4.2} ${ey + 0.8}`}
          fill="none"
          stroke={colors.ink}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
      ) : (
        <g>
          <circle cx={cx + eyeGap} cy={ey} r={eyeR} fill={colors.ink} />
          <circle
            cx={cx + eyeGap - eyeR * 0.32}
            cy={ey - eyeR * 0.32}
            r={eyeR * 0.36}
            fill={colors.eyeHighlight}
          />
        </g>
      )}

      {/* Rosy blush cheeks (skipped in pure monochrome to stay crisp) */}
      {!colors.isMonochrome ? (
        <g>
          <ellipse cx={cx - blushDx} cy={ey + blushDy} rx={4.2} ry={2.4} fill={colors.blush} />
          <ellipse cx={cx + blushDx} cy={ey + blushDy} rx={4.2} ry={2.4} fill={colors.blush} />
        </g>
      ) : null}

      {/* Cute mouth */}
      {surprisedMouth ? (
        <circle
          cx={cx}
          cy={my + 1}
          r={3.1}
          fill="none"
          stroke={colors.ink}
          strokeWidth={2.2}
        />
      ) : (
        <path
          d={`M ${cx - 4.8} ${my - 0.5} Q ${cx} ${my + 4.6} ${cx + 4.8} ${my - 0.5}`}
          fill="none"
          stroke={colors.ink}
          strokeWidth={2.2}
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

function renderIconArtwork(
  iconId: IconId,
  variant: DifferenceVariant | null,
  c: IconThemeColors
): React.ReactNode {
  const isMissing = variant === 'missing-face';
  const isAccent = variant === 'accent-swap';
  const isSubtle = variant === 'subtle-flip';
  const stroke = c.outline;
  const sw = c.outlineWidth;

  switch (iconId) {
    case 'peach': {
      // Faithfully inspired by the cheerful smiling peach in the reference worksheet
      const bodyFill = isAccent ? c.peachAlt : c.peachBody;
      const leafFill = isMissing ? bodyFill : isAccent ? c.sunBody : c.leaf;
      const flipLeaf = isSubtle;
      return (
        <g>
          {/* Leaf */}
          {flipLeaf ? (
            <path
              d="M 52 29 C 56 12 73 10 73 20 C 73 28 62 31 52 29 Z"
              fill={leafFill}
              stroke={stroke}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M 48 29 C 44 12 27 10 27 20 C 27 28 38 31 48 29 Z"
              fill={leafFill}
              stroke={stroke}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
          )}
          {/* Leaf vein in Ink Saver (removed in missing-face) */}
          {c.isMonochrome && !isMissing ? (
            <path
              d={flipLeaf ? 'M 54 27 Q 62 22 68 18' : 'M 46 27 Q 38 22 32 18'}
              fill="none"
              stroke={c.ink}
              strokeWidth={1.6}
              strokeLinecap="round"
            />
          ) : null}

          {/* Stem (omitted in missing-face just like the reference image!) */}
          {!isMissing ? (
            <path
              d={flipLeaf ? 'M 49 32 Q 47 21 43 16' : 'M 51 32 Q 53 21 57 16'}
              fill="none"
              stroke={c.stem}
              strokeWidth={3.4}
              strokeLinecap="round"
            />
          ) : null}

          {/* Heart-like plump peach body */}
          <path
            d="M 50 32 C 39 24 17 29 17 50 C 17 70 37 83 50 90 C 63 83 83 70 83 50 C 83 29 61 24 50 32 Z"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />

          {/* Monochrome-safe stripe / polka band for accent-swap */}
          {isAccent ? (
            <g>
              <path
                d="M 21 43 Q 50 37 79 43"
                fill="none"
                stroke={c.isMonochrome ? c.ink : c.accentStripe}
                strokeWidth={2.4}
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              <circle cx={33} cy={73} r={2.6} fill={c.isMonochrome ? c.ink : c.accentStripe} />
              <circle cx={50} cy={79} r={2.6} fill={c.isMonochrome ? c.ink : c.accentStripe} />
              <circle cx={67} cy={73} r={2.6} fill={c.isMonochrome ? c.ink : c.accentStripe} />
            </g>
          ) : null}

          {!isMissing ? (
            <CuteFace
              cx={50}
              ey={55}
              eyeGap={11.5}
              my={65}
              colors={c}
              winkRight={isSubtle}
              surprisedMouth={isSubtle}
            />
          ) : null}
        </g>
      );
    }

    case 'strawberry': {
      const bodyFill = isAccent ? c.berryAlt : c.berryBody;
      const crownFill = isMissing ? bodyFill : c.leaf;
      return (
        <g>
          {/* Berry body */}
          <path
            d="M 50 89 C 31 85 18 65 20 45 C 22 30 35 25 50 26 C 65 25 78 30 80 45 C 82 65 69 85 50 89 Z"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Leafy crown */}
          <path
            d={
              isSubtle
                ? 'M 30 29 L 36 16 L 47 24 L 58 13 L 64 25 L 74 22 L 66 34 Q 50 31 30 29 Z'
                : 'M 26 30 L 34 18 L 44 25 L 50 13 L 56 25 L 66 18 L 74 30 Q 50 34 26 30 Z'
            }
            fill={crownFill}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Seeds (omitted in missing-face; enlarged rings in accent-swap) */}
          {!isMissing ? (
            <g>
              {isAccent ? (
                <g>
                  <path
                    d="M 22 44 Q 50 49 78 44"
                    fill="none"
                    stroke={c.isMonochrome ? c.ink : c.accentStripe}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                  <path
                    d="M 26 72 Q 50 77 74 72"
                    fill="none"
                    stroke={c.isMonochrome ? c.ink : c.accentStripe}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                </g>
              ) : (
                <g fill={c.isMonochrome ? c.ink : c.sunBody}>
                  <ellipse cx={30} cy={44} rx={1.8} ry={2.8} />
                  <ellipse cx={70} cy={44} rx={1.8} ry={2.8} />
                  <ellipse cx={32} cy={71} rx={1.8} ry={2.8} />
                  <ellipse cx={68} cy={71} rx={1.8} ry={2.8} />
                  <ellipse cx={50} cy={79} rx={1.8} ry={2.8} />
                </g>
              )}
              <CuteFace
                cx={50}
                ey={55}
                eyeGap={10.5}
                my={64.5}
                colors={c}
                winkRight={isSubtle}
                surprisedMouth={isSubtle}
              />
            </g>
          ) : null}
        </g>
      );
    }

    case 'apple': {
      const bodyFill = isAccent ? c.appleAlt : c.appleBody;
      const leafFill = isMissing ? bodyFill : c.leaf;
      const flipLeaf = isSubtle;
      return (
        <g>
          {/* Stem */}
          {!isMissing ? (
            <path
              d="M 50 31 Q 50 18 55 13"
              fill="none"
              stroke={c.stem}
              strokeWidth={3.4}
              strokeLinecap="round"
            />
          ) : null}
          {/* Leaf */}
          <path
            d={
              flipLeaf
                ? 'M 50 27 C 44 13 28 13 29 22 C 30 29 41 30 50 27 Z'
                : 'M 50 27 C 56 13 72 13 71 22 C 70 29 59 30 50 27 Z'
            }
            fill={leafFill}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Plump apple silhouette */}
          <path
            d="M 50 33 C 39 24 18 29 17 52 C 16 74 31 88 43 87 C 47 87 49 85 50 85 C 51 85 53 87 57 87 C 69 88 84 74 83 52 C 82 29 61 24 50 33 Z"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Crisp shine oval (normal) or diagonal band (accent-swap) */}
          {isAccent ? (
            <path
              d="M 24 38 L 76 74"
              fill="none"
              stroke={c.isMonochrome ? c.ink : c.accentStripe}
              strokeWidth={3}
              strokeDasharray="5 4"
              strokeLinecap="round"
            />
          ) : !isMissing ? (
            <ellipse
              cx={flipLeaf ? 70 : 30}
              cy={44}
              rx={3.4}
              ry={6.5}
              fill={c.isMonochrome ? 'none' : c.eyeHighlight}
              stroke={c.isMonochrome ? c.ink : 'none'}
              strokeWidth={1.6}
            />
          ) : null}

          {!isMissing ? (
            <CuteFace
              cx={50}
              ey={56}
              eyeGap={11}
              my={66}
              colors={c}
              winkRight={isSubtle}
              surprisedMouth={isSubtle}
            />
          ) : null}
        </g>
      );
    }

    case 'cupcake': {
      const topFill = isAccent ? c.frostingAlt : c.frosting;
      const cherryX = isSubtle ? 64 : 50;
      const cherryY = isSubtle ? 22 : 17;
      return (
        <g>
          {/* Wrapper */}
          <path
            d="M 25 54 L 75 54 L 68 87 L 32 87 Z"
            fill={c.wrapper}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Wrapper detail: fluted lines (normal) or polka dots (accent-swap) */}
          {isAccent ? (
            <g fill={c.isMonochrome ? c.ink : c.accentStripe}>
              <circle cx={38} cy={66} r={3} />
              <circle cx={50} cy={74} r={3} />
              <circle cx={62} cy={66} r={3} />
              <circle cx={40} cy={80} r={2.5} />
              <circle cx={60} cy={80} r={2.5} />
            </g>
          ) : (
            <g stroke={c.isMonochrome ? c.ink : c.stem} strokeWidth={1.8} strokeLinecap="round">
              <line x1={38} y1={56} x2={41} y2={85} />
              <line x1={50} y1={56} x2={50} y2={85} />
              <line x1={62} y1={56} x2={59} y2={85} />
            </g>
          )}
          {/* Frosting cloud */}
          <path
            d="M 22 55 C 16 55 16 42 25 40 C 25 27 38 22 50 22 C 62 22 75 27 75 40 C 84 42 84 55 78 55 Z"
            fill={topFill}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* Cherry (omitted in missing-face) */}
          {!isMissing ? (
            <g>
              <circle
                cx={cherryX}
                cy={cherryY}
                r={7}
                fill={c.isMonochrome ? '#FFFFFF' : c.berryBody}
                stroke={stroke}
                strokeWidth={sw}
              />
              <path
                d={`M ${cherryX} ${cherryY - 7} Q ${cherryX + 4} ${cherryY - 12} ${cherryX + 8} ${cherryY - 10}`}
                fill="none"
                stroke={c.stem}
                strokeWidth={2}
                strokeLinecap="round"
              />
              <CuteFace
                cx={50}
                ey={41}
                eyeGap={10.5}
                eyeR={3.3}
                my={48}
                blushDx={15}
                blushDy={4}
                colors={c}
                winkRight={isSubtle}
                surprisedMouth={isSubtle}
              />
            </g>
          ) : null}
        </g>
      );
    }

    case 'bear': {
      const bodyFill = isAccent ? c.bearAlt : c.bearBody;
      return (
        <g>
          {/* Ears */}
          <circle cx={26} cy={27} r={13} fill={bodyFill} stroke={stroke} strokeWidth={sw} />
          <circle cx={74} cy={isSubtle ? 33 : 27} r={13} fill={bodyFill} stroke={stroke} strokeWidth={sw} />
          {!isMissing ? (
            <g>
              <circle cx={26} cy={27} r={6.5} fill={c.bearMuzzle} stroke={c.isMonochrome ? c.ink : 'none'} strokeWidth={1.4} />
              <circle cx={74} cy={isSubtle ? 33 : 27} r={6.5} fill={c.bearMuzzle} stroke={c.isMonochrome ? c.ink : 'none'} strokeWidth={1.4} />
            </g>
          ) : null}
          {/* Head */}
          <circle cx={50} cy={55} r={32} fill={bodyFill} stroke={stroke} strokeWidth={sw} />
          {/* Muzzle & Face */}
          {!isMissing ? (
            <g>
              <ellipse
                cx={50}
                cy={64}
                rx={13}
                ry={10}
                fill={c.bearMuzzle}
                stroke={c.isMonochrome ? c.ink : 'none'}
                strokeWidth={1.5}
              />
              <ellipse cx={50} cy={59.5} rx={4.5} ry={3.2} fill={c.ink} />
              <CuteFace
                cx={50}
                ey={48}
                eyeGap={12.5}
                my={66}
                blushDx={19}
                blushDy={6}
                colors={c}
                winkRight={isSubtle}
                surprisedMouth={isSubtle}
              />
            </g>
          ) : null}
          {/* Cute bow tie on accent-swap */}
          {isAccent ? (
            <g>
              <polygon
                points="50,86 37,79 37,93"
                fill={c.isMonochrome ? '#FFFFFF' : c.berryBody}
                stroke={c.ink}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              <polygon
                points="50,86 63,79 63,93"
                fill={c.isMonochrome ? '#FFFFFF' : c.berryBody}
                stroke={c.ink}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              <circle cx={50} cy={86} r={3.5} fill={c.ink} />
            </g>
          ) : null}
        </g>
      );
    }

    case 'cat': {
      const bodyFill = isAccent ? c.catAlt : c.catBody;
      return (
        <g>
          {/* Pointed ears */}
          <polygon
            points="23,46 21,16 44,32"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <polygon
            points="77,46 79,16 56,32"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {!isMissing ? (
            <g>
              <polygon points="27,40 26,23 39,33" fill={c.catInnerEar} />
              <polygon points="73,40 74,23 61,33" fill={c.catInnerEar} />
            </g>
          ) : null}
          {/* Head */}
          <ellipse cx={50} cy={57} rx={32} ry={28} fill={bodyFill} stroke={stroke} strokeWidth={sw} />
          {/* Forehead stripes for accent-swap */}
          {isAccent ? (
            <g stroke={c.ink} strokeWidth={2.4} strokeLinecap="round">
              <line x1={43} y1={31} x2={44} y2={40} />
              <line x1={50} y1={29} x2={50} y2={41} />
              <line x1={57} y1={31} x2={56} y2={40} />
            </g>
          ) : null}
          {!isMissing ? (
            <g>
              {/* Whiskers (subtle-flip omits right whiskers!) */}
              <g stroke={c.ink} strokeWidth={2} strokeLinecap="round">
                <line x1={12} y1={54} x2={25} y2={56} />
                <line x1={12} y1={62} x2={25} y2={62} />
                {!isSubtle ? (
                  <>
                    <line x1={88} y1={54} x2={75} y2={56} />
                    <line x1={88} y1={62} x2={75} y2={62} />
                  </>
                ) : null}
              </g>
              {/* Nose */}
              <polygon points="46,59 54,59 50,63.5" fill={c.ink} />
              <CuteFace
                cx={50}
                ey={52}
                eyeGap={12.5}
                my={66.5}
                blushDx={19}
                blushDy={6}
                colors={c}
                winkRight={isSubtle}
                surprisedMouth={isSubtle}
              />
            </g>
          ) : null}
        </g>
      );
    }

    case 'bunny': {
      const bodyFill = isAccent ? c.bunnyAlt : c.bunnyBody;
      const bunnyStroke = c.isMonochrome ? c.ink : c.outline === 'none' ? '#8C7A6B' : c.outline;
      const bunnySw = c.isMonochrome ? sw : Math.max(1.8, sw);
      return (
        <g>
          {/* Left tall ear */}
          <ellipse
            cx={36}
            cy={29}
            rx={9.5}
            ry={21}
            fill={bodyFill}
            stroke={bunnyStroke}
            strokeWidth={bunnySw}
          />
          {!isMissing ? (
            <ellipse cx={36} cy={29} rx={4.5} ry={13} fill={c.bunnyInnerEar} />
          ) : null}

          {/* Right ear (flopped sideways on subtle-flip!) */}
          {isSubtle ? (
            <ellipse
              cx={74}
              cy={37}
              rx={17}
              ry={8.5}
              fill={bodyFill}
              stroke={bunnyStroke}
              strokeWidth={bunnySw}
            />
          ) : (
            <g>
              <ellipse
                cx={64}
                cy={29}
                rx={9.5}
                ry={21}
                fill={bodyFill}
                stroke={bunnyStroke}
                strokeWidth={bunnySw}
              />
              {!isMissing ? (
                <ellipse cx={64} cy={29} rx={4.5} ry={13} fill={c.bunnyInnerEar} />
              ) : null}
            </g>
          )}

          {/* Round head */}
          <ellipse
            cx={50}
            cy={63}
            rx={29}
            ry={24}
            fill={bodyFill}
            stroke={bunnyStroke}
            strokeWidth={bunnySw}
          />
          {/* Ribbon accent for accent-swap */}
          {isAccent ? (
            <g>
              <polygon
                points="36,41 25,35 25,47"
                fill={c.isMonochrome ? '#FFFFFF' : c.flowerPetal}
                stroke={c.ink}
                strokeWidth={1.8}
                strokeLinejoin="round"
              />
              <polygon
                points="36,41 47,35 47,47"
                fill={c.isMonochrome ? '#FFFFFF' : c.flowerPetal}
                stroke={c.ink}
                strokeWidth={1.8}
                strokeLinejoin="round"
              />
              <circle cx={36} cy={41} r={3} fill={c.ink} />
            </g>
          ) : null}

          {!isMissing ? (
            <g>
              <ellipse cx={50} cy={64} rx={3.5} ry={2.4} fill={c.isMonochrome ? c.ink : c.bunnyInnerEar} />
              <CuteFace
                cx={50}
                ey={59}
                eyeGap={12}
                my={69}
                blushDx={18}
                blushDy={5}
                colors={c}
                winkRight={isSubtle}
                surprisedMouth={isSubtle}
              />
            </g>
          ) : null}
        </g>
      );
    }

    case 'owl': {
      const bodyFill = isAccent ? c.owlAlt : c.owlBody;
      return (
        <g>
          {/* Ear tufts */}
          <polygon points="27,31 23,15 39,24" fill={bodyFill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="73,31 77,15 61,24" fill={bodyFill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          {/* Plump owl body */}
          <ellipse cx={50} cy={55} rx={31} ry={34} fill={bodyFill} stroke={stroke} strokeWidth={sw} />
          {/* Wings */}
          <path
            d="M 20 47 C 11 54 13 71 24 74"
            fill={bodyFill}
            stroke={c.isMonochrome ? c.ink : stroke === 'none' ? c.ink : stroke}
            strokeWidth={c.isMonochrome ? sw : 1.8}
            strokeLinecap="round"
          />
          <path
            d={isSubtle ? 'M 80 47 C 92 40 91 58 78 64' : 'M 80 47 C 89 54 87 71 76 74'}
            fill={bodyFill}
            stroke={c.isMonochrome ? c.ink : stroke === 'none' ? c.ink : stroke}
            strokeWidth={c.isMonochrome ? sw : 1.8}
            strokeLinecap="round"
          />
          {/* Belly oval */}
          <ellipse
            cx={50}
            cy={69}
            rx={17}
            ry={15}
            fill={c.owlBelly}
            stroke={c.isMonochrome ? c.ink : 'none'}
            strokeWidth={1.6}
          />
          {/* Belly markings */}
          {!isMissing ? (
            isAccent ? (
              <g stroke={c.ink} strokeWidth={2} fill="none" strokeLinecap="round">
                <polyline points="39,67 44,72 49,67 54,72 59,67" />
                <polyline points="42,75 47,79 52,75 57,79" />
              </g>
            ) : (
              <g stroke={c.ink} strokeWidth={1.6} fill="none" strokeLinecap="round">
                <path d="M 41 68 Q 44 72 47 68" />
                <path d="M 53 68 Q 56 72 59 68" />
                <path d="M 47 75 Q 50 79 53 75" />
              </g>
            )
          ) : null}

          {/* Big owl eyes & beak (omitted in missing-face) */}
          {!isMissing ? (
            <g>
              <circle cx={38} cy={43} r={11.5} fill="#FFFFFF" stroke={c.ink} strokeWidth={1.8} />
              <circle cx={62} cy={43} r={11.5} fill="#FFFFFF" stroke={c.ink} strokeWidth={1.8} />
              <circle cx={38} cy={43} r={4.8} fill={c.ink} />
              <circle cx={36.4} cy={41.2} r={1.7} fill="#FFFFFF" />
              {isSubtle ? (
                <path
                  d="M 57 44 Q 62 39 67 44"
                  fill="none"
                  stroke={c.ink}
                  strokeWidth={2.4}
                  strokeLinecap="round"
                />
              ) : (
                <g>
                  <circle cx={62} cy={43} r={4.8} fill={c.ink} />
                  <circle cx={60.4} cy={41.2} r={1.7} fill="#FFFFFF" />
                </g>
              )}
              <polygon
                points="46,49 54,49 50,57"
                fill={c.isMonochrome ? '#FFFFFF' : c.sunRay}
                stroke={c.ink}
                strokeWidth={1.6}
                strokeLinejoin="round"
              />
            </g>
          ) : null}
        </g>
      );
    }

    case 'sun': {
      const bodyFill = isAccent ? c.sunAlt : c.sunBody;
      const rayFill = isMissing ? bodyFill : c.sunRay;
      const rayCount = 10;
      const rayAngleOffset = isSubtle ? 18 : 0;
      const rays = Array.from({ length: rayCount }, (_, i) => {
        const angleDeg = (i * 360) / rayCount + rayAngleOffset;
        const rad = (angleDeg * Math.PI) / 180;
        const radLeft = ((angleDeg - 11) * Math.PI) / 180;
        const radRight = ((angleDeg + 11) * Math.PI) / 180;
        const tipR = 45;
        const baseR = 32;
        const p1 = `${(50 + Math.cos(rad) * tipR).toFixed(1)},${(50 + Math.sin(rad) * tipR).toFixed(1)}`;
        const p2 = `${(50 + Math.cos(radLeft) * baseR).toFixed(1)},${(50 + Math.sin(radLeft) * baseR).toFixed(1)}`;
        const p3 = `${(50 + Math.cos(radRight) * baseR).toFixed(1)},${(50 + Math.sin(radRight) * baseR).toFixed(1)}`;
        return `${p1} ${p2} ${p3}`;
      });
      return (
        <g>
          {rays.map((points, idx) => (
            <polygon
              key={idx}
              points={points}
              fill={rayFill}
              stroke={stroke}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
          ))}
          <circle cx={50} cy={50} r={27} fill={bodyFill} stroke={stroke} strokeWidth={sw} />
          {/* Inner dotted ring on accent-swap */}
          {isAccent ? (
            <circle
              cx={50}
              cy={50}
              r={21.5}
              fill="none"
              stroke={c.isMonochrome ? c.ink : c.accentStripe}
              strokeWidth={2}
              strokeDasharray="3 4"
            />
          ) : null}
          {!isMissing ? (
            <CuteFace
              cx={50}
              ey={47}
              eyeGap={9.5}
              eyeR={3.2}
              my={56}
              blushDx={14.5}
              blushDy={4.5}
              colors={c}
              winkRight={isSubtle}
              surprisedMouth={isSubtle}
            />
          ) : null}
        </g>
      );
    }

    case 'star': {
      const bodyFill = isAccent ? c.starAlt : c.starBody;
      const rotationOffset = isSubtle ? 22 : -90;
      const pts: string[] = [];
      for (let i = 0; i < 10; i += 1) {
        const r = i % 2 === 0 ? 41 : 21;
        const deg = rotationOffset + i * 36;
        const rad = (deg * Math.PI) / 180;
        pts.push(`${(50 + Math.cos(rad) * r).toFixed(1)},${(50 + Math.sin(rad) * r).toFixed(1)}`);
      }
      return (
        <g>
          <polygon
            points={pts.join(' ')}
            fill={bodyFill}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {isAccent ? (
            <circle
              cx={50}
              cy={52}
              r={16}
              fill="none"
              stroke={c.isMonochrome ? c.ink : c.accentStripe}
              strokeWidth={2.2}
              strokeDasharray="3 3"
            />
          ) : null}
          {!isMissing ? (
            <CuteFace
              cx={50}
              ey={49}
              eyeGap={8.5}
              eyeR={3}
              my={57}
              blushDx={13}
              blushDy={4}
              colors={c}
              winkRight={isSubtle}
              surprisedMouth={isSubtle}
            />
          ) : null}
        </g>
      );
    }

    case 'flower': {
      const petalFill = isAccent ? c.flowerAlt : c.flowerPetal;
      const centerFill = isMissing ? petalFill : c.flowerCenter;
      const petals = Array.from({ length: 6 }, (_, i) => {
        const rad = ((i * 60 - 90) * Math.PI) / 180;
        return {
          cx: 50 + Math.cos(rad) * 24,
          cy: 50 + Math.sin(rad) * 24,
          isOddPetal: isSubtle && i === 0,
        };
      });
      return (
        <g>
          {petals.map((petal, idx) =>
            petal.isOddPetal ? (
              <polygon
                key={idx}
                points="50,10 62,28 50,39 38,28"
                fill={petalFill}
                stroke={stroke}
                strokeWidth={sw}
                strokeLinejoin="round"
              />
            ) : (
              <circle
                key={idx}
                cx={petal.cx}
                cy={petal.cy}
                r={15.5}
                fill={petalFill}
                stroke={stroke}
                strokeWidth={sw}
              />
            )
          )}
          {/* Inner petal dots on accent-swap */}
          {isAccent
            ? petals.map((petal, idx) => (
                <circle
                  key={`dot-${idx}`}
                  cx={petal.cx}
                  cy={petal.cy}
                  r={3.2}
                  fill={c.isMonochrome ? c.ink : c.accentStripe}
                />
              ))
            : null}
          <circle cx={50} cy={50} r={19.5} fill={centerFill} stroke={stroke} strokeWidth={sw} />
          {!isMissing ? (
            <CuteFace
              cx={50}
              ey={47}
              eyeGap={7.8}
              eyeR={2.8}
              my={55}
              blushDx={12}
              blushDy={4}
              colors={c}
              winkRight={isSubtle}
              surprisedMouth={isSubtle}
            />
          ) : null}
        </g>
      );
    }

    case 'cloud': {
      const bodyFill = isAccent ? c.cloudAlt : c.cloudBody;
      const cloudStroke = c.isMonochrome ? c.ink : stroke === 'none' ? '#7AA4C4' : stroke;
      const cloudSw = c.isMonochrome ? sw : Math.max(1.6, sw);
      return (
        <g>
          {/* Fluffy cloud silhouette */}
          <path
            d="M 28 67 C 16 67 12 56 17 47 C 20 40 28 38 33 39 C 35 26 48 20 59 25 C 67 28 71 35 72 41 C 82 41 88 49 86 58 C 84 65 78 67 71 67 Z"
            fill={bodyFill}
            stroke={cloudStroke}
            strokeWidth={cloudSw}
            strokeLinejoin="round"
          />
          {/* Raindrops (omitted in missing-face; lightning accent in accent-swap) */}
          {!isMissing ? (
            isAccent ? (
              <polygon
                points="52,69 44,82 51,82 47,93 59,78 52,78"
                fill={c.isMonochrome ? '#FFFFFF' : c.sunBody}
                stroke={c.ink}
                strokeWidth={1.8}
                strokeLinejoin="round"
              />
            ) : (
              <g
                fill={c.isMonochrome ? '#FFFFFF' : c.raindrop}
                stroke={c.isMonochrome ? c.ink : 'none'}
                strokeWidth={1.6}
              >
                <path d="M 33 74 C 33 74 28 82 28 85 A 5 5 0 0 0 38 85 C 38 82 33 74 33 74 Z" />
                <path d="M 50 77 C 50 77 45 85 45 88 A 5 5 0 0 0 55 88 C 55 85 50 77 50 77 Z" />
                {!isSubtle ? (
                  <path d="M 67 74 C 67 74 62 82 62 85 A 5 5 0 0 0 72 85 C 72 82 67 74 67 74 Z" />
                ) : null}
              </g>
            )
          ) : null}
          {!isMissing ? (
            <CuteFace
              cx={50}
              ey={49}
              eyeGap={11}
              eyeR={3.2}
              my={57.5}
              blushDx={16}
              blushDy={4.5}
              colors={c}
              winkRight={isSubtle}
              surprisedMouth={isSubtle}
            />
          ) : null}
        </g>
      );
    }
  }
}

export function VectorIcon({
  iconId,
  variant,
  colors,
  x,
  y,
  size,
  muted = false,
}: RenderIconProps) {
  const scale = size / 100;
  return (
    <g
      transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)}) scale(${scale.toFixed(4)})`}
      opacity={muted ? 0.34 : 1}
    >
      {renderIconArtwork(iconId, variant, colors)}
    </g>
  );
}
