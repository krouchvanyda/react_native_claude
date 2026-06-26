import React, {useRef} from 'react';
import {Pressable, Animated, StyleSheet} from 'react-native';
import AppText from './AppText';
import LoadingDots from './LoadingDots';
import {colors, radius, spacing, typography} from '../theme';

// Primary button: high-contrast indigo, 16px vertical padding, and a springy
// scale-down on press for tactile feedback (DESIGN.md "Buttons").
export default function PrimaryButton({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary', // 'primary' | 'outline'
  style,
}) {
  const isOutline = variant === 'outline';
  const isDisabled = disabled || loading;
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = toValue =>
    Animated.spring(scale, {
      toValue,
      useNativeDriver: true,
      speed: 40,
      bounciness: 8,
    }).start();

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => !isDisabled && animateTo(0.96)}
      onPressOut={() => animateTo(1)}
      disabled={isDisabled}
      style={style}>
      <Animated.View
        style={[
          styles.base,
          isOutline ? styles.outline : styles.primary,
          isDisabled && styles.disabled,
          {transform: [{scale}]},
        ]}>
        {loading ? (
          <LoadingDots
            size={8}
            color={isOutline ? colors.primaryContainer : colors.onPrimary}
          />
        ) : (
          <AppText style={[styles.label, isOutline ? styles.labelOutline : styles.labelPrimary]}>
            {title}
          </AppText>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: colors.primaryContainer,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    ...typography.labelSm,
    fontSize: 15,
    letterSpacing: 0.2,
  },
  labelPrimary: {
    color: colors.onPrimary,
  },
  labelOutline: {
    color: colors.primaryContainer,
  },
});
