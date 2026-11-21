// Light-first tool surface. Monochrome carries the UI; colour marks stance only.
export const t = {
  bg: '#F6F6F3',
  surface: '#FFFFFF',
  surfaceAlt: '#FAFAF8',
  border: '#E4E4DE',
  borderStrong: '#CFCFC7',
  ink: '#17171B',
  ink2: '#4A4A52',
  muted: '#76767E',
  // AA contrast on white (>=4.5:1); the old faint failed small-text contrast.
  faint: '#6E6E76',
  accent: '#5B4BD6',
  accentSoft: '#EFEDFF',
  favor: '#1C8659',
  favorSoft: '#E6F5EE',
  against: '#C0473E',
  againstSoft: '#FCECEA',
  neutral: '#7A7A82',
  neutralSoft: '#F0F0ED',
  hero: '#1E1E24',
  white: '#FFFFFF',
} as const;

export const s = {
  xs: 11,
  sm: 12,
  base: 13,
  md: 14,
  lg: 16,
  xl: 21,
  xxl: 30,
} as const;

export const sp = { xxs: 2, xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const r = { xs: 2, sm: 4, md: 6, lg: 10 } as const;

export type Stance = 'favor' | 'neutral' | 'against';

export const stanceColor = (v: Stance) =>
  v === 'favor' ? t.favor : v === 'against' ? t.against : t.neutral;
export const stanceSoft = (v: Stance) =>
  v === 'favor' ? t.favorSoft : v === 'against' ? t.againstSoft : t.neutralSoft;

// Polarity also travels as a shape, so red/green deficiency never loses meaning.
export const stanceMark = (v: Stance) =>
  v === 'favor' ? '+ ' : v === 'against' ? '− ' : '= ';

// Prose ramp: dyslexic readers need room between lines and no justified edges.
export const reading = { fontSize: 15, lineHeight: 24, letterSpacing: 0.1 } as const;
