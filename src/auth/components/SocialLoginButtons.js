import React from 'react';
import {View, Pressable, StyleSheet} from 'react-native';
import AppText from '../../common/components/AppText';
import {colors, radius, spacing, typography} from '../../common/theme';

// Decorative ONLY — these social logins are non-functional, present purely for
// visual completeness (DESIGN.md "Social Logins": outlined, 1px border, light
// surface-tint pressed state).
const PROVIDERS = [
  {key: 'google', label: 'Google', glyph: 'G'},
  {key: 'apple', label: 'Apple', glyph: ''},
  {key: 'facebook', label: 'Facebook', glyph: 'f'},
];

export default function SocialLoginButtons() {
  return (
    <View style={styles.row}>
      {PROVIDERS.map(p => (
        <Pressable
          key={p.key}
          // No-op: decorative button.
          onPress={() => {}}
          style={({pressed}) => [styles.button, pressed && styles.pressed]}>
          <AppText style={styles.glyph}>{p.glyph}</AppText>
          <AppText style={styles.label}>{p.label}</AppText>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    backgroundColor: colors.surfaceContainerLowest,
  },
  pressed: {
    backgroundColor: colors.surfaceContainerLow, // #f0f3ff tint
  },
  glyph: {
    ...typography.labelSm,
    fontSize: 15,
    color: colors.onSurface,
  },
  label: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
});
