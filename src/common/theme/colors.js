// ShopVibe color tokens — sourced directly from DESIGN.md frontmatter
// ("ShopVibe Glassmorphism"). DESIGN.md is the single source of truth; if you
// change a value here, change it there too.

export const colors = {
  // Surfaces
  surface: '#f9f9ff',
  surfaceDim: '#cfdaf2',
  surfaceBright: '#f9f9ff',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerLow: '#f0f3ff',
  surfaceContainer: '#e7eeff',
  surfaceContainerHigh: '#dee8ff',
  surfaceContainerHighest: '#d8e3fb',
  surfaceVariant: '#d8e3fb',

  // On-surface text
  onSurface: '#111c2d',
  onSurfaceVariant: '#464555',
  inverseSurface: '#263143',
  inverseOnSurface: '#ecf1ff',

  // Outlines / borders
  outline: '#777587',
  outlineVariant: '#c7c4d8',

  // Primary (deep "Fidelity" Indigo)
  surfaceTint: '#4d44e3',
  primary: '#1e00a9',
  onPrimary: '#ffffff',
  primaryContainer: '#3525cd', // brand indigo used for primary buttons/accents
  onPrimaryContainer: '#b1afff',
  inversePrimary: '#c3c0ff',

  // Secondary ("Berry")
  secondary: '#a43073',
  onSecondary: '#ffffff',
  secondaryContainer: '#ff7bc0',
  onSecondaryContainer: '#790350',

  // Tertiary (teal) — used for atmospheric blobs
  tertiary: '#003932',
  onTertiary: '#ffffff',
  tertiaryContainer: '#005248',
  onTertiaryContainer: '#81c4b7',

  // Error
  error: '#ba1a1a',
  onError: '#ffffff',
  errorContainer: '#ffdad6',
  onErrorContainer: '#93000a',

  // Fixed accents
  primaryFixed: '#e2dfff',
  primaryFixedDim: '#c3c0ff',
  onPrimaryFixed: '#0f0069',
  onPrimaryFixedVariant: '#3323cc',

  // Background
  background: '#f9f9ff',
  onBackground: '#111c2d',

  // Glass / tints (rgba)
  glassBg: 'rgba(255, 255, 255, 0.8)',
  primaryContainerTint: 'rgba(79, 70, 229, 0.1)',
  secondaryContainerTint: 'rgba(252, 121, 189, 0.1)',

  // Soft tinted shadow color (used with elevation helpers)
  shadow: 'rgba(79, 70, 229, 0.08)',
};

export default colors;
