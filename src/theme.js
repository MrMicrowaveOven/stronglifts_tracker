// Iron & Chalk — a theme built from the one thing every lifter already
// recognizes without reading a label: the color of the plates themselves.
// IWF-standard plate colors double as the app's entire accent palette.

export const plateColors = {
  25: '#B33F32', // red
  20: '#3D5A80', // blue
  15: '#C9A227', // yellow
  10: '#4C7A5E', // green
  5: '#D8D3C6',  // white
  2.5: '#8A8579', // grey (chalk)
  1.25: '#5C5850',
};

export const colors = {
  bg: '#121212',
  surface: '#1C1B19',
  surfaceRaised: '#242220',
  border: '#332F29',
  chalk: '#EDEAE0',
  chalkMuted: '#8A8579',
  chalkFaint: '#5C5850',
  bar: '#8C8C8C',
  success: '#4C7A5E',
  fail: '#B33F32',
  info: '#3D5A80',
  pr: '#C9A227',
};

export const type = {
  display: { fontSize: 56, fontWeight: '800', color: colors.chalk, letterSpacing: -1 },
  h1: { fontSize: 24, fontWeight: '800', color: colors.chalk, letterSpacing: -0.3 },
  h2: { fontSize: 17, fontWeight: '700', color: colors.chalk },
  label: { fontSize: 11, fontWeight: '700', color: colors.chalkMuted, letterSpacing: 1.5, textTransform: 'uppercase' },
  body: { fontSize: 15, fontWeight: '400', color: colors.chalk },
  bodyMuted: { fontSize: 14, fontWeight: '400', color: colors.chalkMuted },
  caption: { fontSize: 12, fontWeight: '600', color: colors.chalkMuted },
};

export const spacing = (n) => n * 4;

export const radius = { sm: 6, md: 10, lg: 16 };
