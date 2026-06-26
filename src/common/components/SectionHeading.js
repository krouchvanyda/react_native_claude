import React from 'react';
import {View, Pressable, StyleSheet} from 'react-native';
import AppText from './AppText';
import {spacing} from '../theme';

// "Section Title ............ View All" row used across Home, Shop, Cart, etc.
export default function SectionHeading({title, actionLabel, onAction, style}) {
  return (
    <View style={[styles.row, style]}>
      <AppText variant="headlineMd">{title}</AppText>
      {actionLabel ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <AppText variant="labelSm" color="primaryContainer" weight="700">
            {actionLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
});
