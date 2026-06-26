import React from 'react';
import {Text} from 'react-native';
import {colors, typography, fontFamilyForWeight} from '../theme';

// Typed text component — the single place text styling is applied.
//
//   <AppText>Body text</AppText>
//   <AppText variant="headlineMd">Section title</AppText>
//   <AppText variant="caption" color="onSurfaceVariant">muted</AppText>
//   <AppText variant="labelSm" color="primaryContainer" weight="700" align="center" />
//
// `variant` maps to the DESIGN.md type scale (theme/typography keys).
// `color`   accepts a theme token name (e.g. 'primaryContainer') or a raw color.
// All other Text props (numberOfLines, onPress, ellipsizeMode…) pass through.
const VARIANTS = {
  displayLg: typography.displayLg,
  displayLgMobile: typography.displayLgMobile,
  headlineMd: typography.headlineMd,
  bodyLg: typography.bodyLg,
  bodyMd: typography.bodyMd,
  labelSm: typography.labelSm,
  caption: typography.caption,
};

export default function AppText({
  variant = 'bodyMd',
  color = 'onSurface',
  weight,
  align,
  style,
  children,
  ...rest
}) {
  const base = VARIANTS[variant] || typography.bodyMd;
  const resolvedColor = colors[color] || color;
  return (
    <Text
      style={[
        base,
        {color: resolvedColor},
        // Weight switches the Inter FACE (family), not fontWeight — see theme.
        weight ? {fontFamily: fontFamilyForWeight(weight)} : null,
        align ? {textAlign: align} : null,
        style,
      ]}
      {...rest}>
      {children}
    </Text>
  );
}
