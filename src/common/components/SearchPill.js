import React from 'react';
import {View, TextInput, Pressable, StyleSheet} from 'react-native';
import AppText from './AppText';
import {colors, radius, spacing, typography} from '../theme';

// Rounded search field used on Home / Shop / Recipes. Can be interactive
// (editable) or a tappable placeholder that routes elsewhere (onPress).
export default function SearchPill({
  value,
  onChangeText,
  onSubmit,
  onPress,
  placeholder = 'Search…',
  editable = true,
  style,
}) {
  const inner = (
    <View style={[styles.pill, style]}>
      <AppText style={styles.icon}>🔍</AppText>
      {editable ? (
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmit}
          returnKeyType="search"
          placeholder={placeholder}
          placeholderTextColor={colors.outline}
          autoCapitalize="none"
        />
      ) : (
        <AppText style={styles.placeholder}>{placeholder}</AppText>
      )}
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={styles.pressWrap}>
        {inner}
      </Pressable>
    );
  }
  return inner;
}

const styles = StyleSheet.create({
  pressWrap: {
    width: '100%',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  icon: {
    fontSize: 15,
    marginRight: spacing.sm,
    color: colors.outline,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    ...typography.bodyLg,
    color: colors.onSurface,
  },
  placeholder: {
    flex: 1,
    paddingVertical: 12,
    ...typography.bodyLg,
    color: colors.outline,
  },
});
