import React from 'react';
import {View, StyleSheet} from 'react-native';
import AppText from './AppText';
import {colors, spacing, typography} from '../theme';
import PrimaryButton from './PrimaryButton';
import LoadingDots from './LoadingDots';

// Shared loading / error+retry / empty states so every screen handles the
// non-happy-path consistently.

export function LoadingState({label = 'Loading…', style}) {
  return (
    <View style={[styles.center, style]}>
      <LoadingDots size={14} />
      <AppText style={styles.muted}>{label}</AppText>
    </View>
  );
}

export function ErrorState({message = 'Something went wrong.', onRetry, style}) {
  return (
    <View style={[styles.center, style]}>
      <AppText style={styles.errorTitle}>Couldn’t load</AppText>
      <AppText style={styles.muted}>{message}</AppText>
      {onRetry ? (
        <PrimaryButton
          title="Retry"
          onPress={onRetry}
          variant="outline"
          style={styles.retry}
        />
      ) : null}
    </View>
  );
}

export function EmptyState({title = 'Nothing here yet', message, style}) {
  return (
    <View style={[styles.center, style]}>
      <AppText style={styles.errorTitle}>{title}</AppText>
      {message ? <AppText style={styles.muted}>{message}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  muted: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  errorTitle: {
    ...typography.headlineMd,
    color: colors.onSurface,
  },
  retry: {
    marginTop: spacing.md,
    minWidth: 140,
  },
});
