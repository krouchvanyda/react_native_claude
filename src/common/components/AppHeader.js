import React from 'react';
import {View, Pressable, StyleSheet} from 'react-native';
import AppText from './AppText';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import {colors, spacing, typography, fonts} from '../theme';

// Top app bar matching the Stitch designs: the "ShopVibe" wordmark with
// optional left content (avatar / back / menu) and right action icons.
// `wordmarkSuffix` lets screens show e.g. "ShopVibe Recipes".
// Pass `icon` (an icon name) for a crisp vector glyph — `iconSet` chooses the
// family ('ionicons' default, or 'material' for Material Icons) — or `glyph`
// for a text/emoji character.
export function HeaderIconButton({glyph, icon, iconSet = 'ionicons', onPress, badge, tint}) {
  const Glyph = iconSet === 'material' ? MaterialIcon : Icon;
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={({pressed}) => [styles.iconBtn, pressed && styles.iconBtnPressed]}>
      {icon ? (
        <Glyph name={icon} size={22} color={tint || colors.onSurface} />
      ) : (
        <AppText style={[styles.iconGlyph, tint && {color: tint}]}>{glyph}</AppText>
      )}
      {badge > 0 ? (
        <View style={styles.badge}>
          <AppText style={styles.badgeText}>{badge > 99 ? '99+' : badge}</AppText>
        </View>
      ) : null}
    </Pressable>
  );
}

// Dedicated back button — a crisp chevron in a circular surface, vertically
// centered (the plain "←" text glyph rendered poorly / off-center).
export function HeaderBackButton({onPress}) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={({pressed}) => [styles.iconBtn, pressed && styles.iconBtnPressed]}>
      <Icon name="chevron-back" size={24} color={colors.onSurface} />
    </Pressable>
  );
}

export default function AppHeader({left, right, wordmarkSuffix, title, content}) {
  // `content` takes over the whole bar (e.g. Home's avatar + greeting row).
  if (content) {
    return <View style={styles.bar}>{content}</View>;
  }
  return (
    <View style={styles.bar}>
      <View style={styles.side}>{left}</View>
      <View style={styles.center}>
        {title !== undefined ? (
          // An explicit title (even "") replaces the wordmark; "" = empty center.
          title ? (
            <AppText style={styles.plainTitle} numberOfLines={1}>
              {title}
            </AppText>
          ) : null
        ) : (
          <AppText style={styles.wordmark} numberOfLines={1}>
            ShopVibe
            {wordmarkSuffix ? (
              <AppText style={styles.wordmarkSuffix}> {wordmarkSuffix}</AppText>
            ) : null}
          </AppText>
        )}
      </View>
      <View style={[styles.side, styles.sideRight]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.marginMobile,
    paddingVertical: spacing.sm,
    minHeight: 52,
  },
  side: {
    minWidth: 72,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  sideRight: {
    justifyContent: 'flex-end',
  },
  center: {
    flex: 1,
    alignItems: 'center',
  },
  wordmark: {
    ...typography.headlineMd,
    fontSize: 22,
    fontFamily: fonts.bold,
    color: colors.primaryContainer,
    letterSpacing: -0.4,
  },
  wordmarkSuffix: {
    color: colors.onSurface,
    fontFamily: fonts.bold,
  },
  plainTitle: {
    ...typography.headlineMd,
    color: colors.onSurface,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceContainer,
  },
  iconBtnPressed: {
    backgroundColor: colors.surfaceContainerHigh,
    transform: [{scale: 0.94}],
  },
  iconGlyph: {
    fontSize: 18,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
  badgeText: {
    color: colors.onSecondary,
    fontSize: 9,
    fontFamily: fonts.bold,
  },
});
