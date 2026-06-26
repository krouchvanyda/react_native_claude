// Type scale from DESIGN.md frontmatter. Inter throughout, hierarchy driven by
// weight + tight letter spacing.
//
// Inter is bundled as four STATIC weight files (assets/fonts), referenced by
// their PostScript names so the same string resolves on both platforms:
//   • iOS    -> matches the font's PostScript name
//   • Android-> matches the asset filename (Inter-Regular.ttf, etc.)
// We express weight via the font FAMILY (not fontWeight), which renders the
// correct face on every Android version (numeric fontWeight only maps reliably
// on API 28+ / variable fonts). Native wiring: react-native.config.js points at
// ./assets/fonts; the Android copies live in android/app/src/main/assets/fonts;
// iOS lists them under UIAppFonts in Info.plist. A native rebuild is required.
export const fonts = {
  regular: 'Inter-Regular', // 400
  medium: 'Inter-Medium', //   500
  semibold: 'Inter-SemiBold', // 600
  bold: 'Inter-Bold', //       700+
};

// Pick the closest bundled Inter face for a numeric/string weight. 700+ all map
// to Bold (we don't bundle ExtraBold/Black), 600 -> SemiBold, 500 -> Medium,
// everything else -> Regular.
export function fontFamilyForWeight(weight) {
  const w = parseInt(weight, 10) || 400;
  if (w >= 700) return fonts.bold;
  if (w >= 600) return fonts.semibold;
  if (w >= 500) return fonts.medium;
  return fonts.regular;
}

// DESIGN.md gives letterSpacing in em; RN wants points. We convert at the
// type's own font size (em * fontSize).
export const typography = {
  displayLg: {
    fontFamily: fonts.bold,
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.64, // -0.02em * 32
  },
  displayLgMobile: {
    fontFamily: fonts.bold,
    fontSize: 28,
    lineHeight: 36,
    letterSpacing: -0.28, // -0.01em * 28
  },
  headlineMd: {
    fontFamily: fonts.semibold,
    fontSize: 20,
    lineHeight: 28,
  },
  bodyLg: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  bodyMd: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  labelSm: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    lineHeight: 16,
  },
  caption: {
    fontFamily: fonts.medium,
    fontSize: 11,
    lineHeight: 14,
  },
};

export default typography;
