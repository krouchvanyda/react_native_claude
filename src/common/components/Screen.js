import React from 'react';
import {View, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {colors, spacing} from '../theme';

// Atmospheric background blobs (DESIGN.md "Dynamic Atmosphere" — large soft
// color blobs at low opacity on the off-white/blue surface). Pure View circles
// stand in for blurred blobs since we don't bundle a blur view.
function Blobs() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View style={[styles.blob, styles.blobPrimary]} />
      <View style={[styles.blob, styles.blobSecondary]} />
      <View style={[styles.blob, styles.blobTertiary]} />
    </View>
  );
}

// Base screen wrapper: tinted surface + atmospheric blobs + safe-area padding.
export default function Screen({children, style, edges, padded = true}) {
  return (
    <SafeAreaView
      style={styles.root}
      edges={edges || ['top', 'left', 'right']}>
      <Blobs />
      <View style={[styles.content, padded && styles.padded, style]}>
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  content: {
    flex: 1,
  },
  padded: {
    paddingHorizontal: spacing.marginMobile,
  },
  blob: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 160,
    opacity: 0.18,
  },
  blobPrimary: {
    top: -120,
    right: -100,
    backgroundColor: colors.primaryContainer,
  },
  blobSecondary: {
    top: 220,
    left: -140,
    backgroundColor: colors.secondaryContainer,
  },
  blobTertiary: {
    bottom: -120,
    right: -80,
    backgroundColor: colors.tertiaryContainer,
  },
});
