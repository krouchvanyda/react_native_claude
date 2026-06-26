import React from 'react';
import {View, StyleSheet} from 'react-native';
import {glassCard, spacing} from '../theme';

// Foundational frosted-glass container for complex UI sections (DESIGN.md
// "Glass Cards"). Approximated: semi-transparent fill + 1px border + soft
// tinted shadow (real 20px backdrop blur needs a native blur view).
export default function GlassCard({children, style, padded = true}) {
  return (
    <View style={[styles.card, padded && styles.padded, style]}>{children}</View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...glassCard,
  },
  padded: {
    padding: spacing.md,
  },
});
