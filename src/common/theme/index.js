// Single import surface for the theme + shared visual helpers.
import {Platform} from 'react-native';
import colors from './colors';
import spacing from './spacing';
import typography, {fonts, fontFamilyForWeight} from './typography';
import radius from './radius';

// Soft ambient indigo-tinted shadow (DESIGN.md "Shadow Profile":
// 0px 4px 24px rgba(79,70,229,0.08)). RN can't express blur radius directly,
// so we approximate with elevation (Android) + shadow* (iOS).
export const softShadow = {
  ...Platform.select({
    ios: {
      shadowColor: '#4f46e5',
      shadowOffset: {width: 0, height: 4},
      shadowOpacity: 0.12,
      shadowRadius: 14,
    },
    android: {
      elevation: 4,
      shadowColor: '#4f46e5',
    },
  }),
};

// Glass card surface. True 20px backdrop blur needs a native blur view (not on
// the approved dependency list), so we approximate the frosted look with the
// 1px design border + the soft tinted shadow. We use a near-opaque white fill
// (not the 0.8 `glassBg`) so the atmospheric background blobs don't bleed
// through unevenly and make a single card look two-toned.
export const glassCard = {
  backgroundColor: 'rgba(255, 255, 255, 0.97)',
  borderWidth: 1,
  borderColor: colors.surfaceContainerHighest, // #d8e3fb
  borderRadius: radius.lg,
  ...softShadow,
};

export const theme = {colors, spacing, typography, radius, glassCard, softShadow};

export {colors, spacing, typography, radius, fonts, fontFamilyForWeight};
export default theme;
