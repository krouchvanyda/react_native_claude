import React from 'react';
import {View, Image, StyleSheet} from 'react-native';
import AppText from '../../common/components/AppText';
import {useSelector} from 'react-redux';
import {colors, radius, spacing, typography} from '../../common/theme';
import {selectUser} from '../../auth/authSlice';

// Reusable identity block for the logged-in user. `variant`:
//   'centered' (default) — avatar + status dot + name + member pill (Profile)
//   'compact'  — horizontal avatar + name + subtitle (embeddable header)
// Reads the user from auth state (the /auth/me / login result).
export default function UserHeader({variant = 'centered', subtitle}) {
  const user = useSelector(selectUser);
  if (!user) {
    return null;
  }

  const fullName = [user.firstName, user.lastName].filter(Boolean).join(' ');
  const initial = (user.firstName || user.username || '?').charAt(0).toUpperCase();

  const avatar = (size, dot) => (
    <View>
      {user.image ? (
        <Image source={{uri: user.image}} style={[styles.avatar, {width: size, height: size, borderRadius: size / 2}]} />
      ) : (
        <View style={[styles.avatar, styles.avatarFallback, {width: size, height: size, borderRadius: size / 2}]}>
          <AppText style={styles.avatarInitial}>{initial}</AppText>
        </View>
      )}
      {dot ? <View style={styles.statusDot} /> : null}
    </View>
  );

  if (variant === 'compact') {
    return (
      <View style={styles.compactRow}>
        {avatar(48, false)}
        <View style={styles.compactInfo}>
          <AppText style={styles.compactName} numberOfLines={1}>
            {fullName}
          </AppText>
          <AppText style={styles.sub} numberOfLines={1}>
            {subtitle || user.email}
          </AppText>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.centered}>
      {avatar(96, true)}
      <AppText style={styles.name}>{fullName}</AppText>
      <View style={styles.memberPill}>
        <AppText style={styles.memberText}>✦ Gold Member</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    alignItems: 'center',
  },
  avatar: {
    backgroundColor: colors.surfaceContainer,
    borderWidth: 3,
    borderColor: colors.surfaceContainerLowest,
  },
  avatarFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    ...typography.displayLgMobile,
    color: colors.primaryContainer,
  },
  statusDot: {
    position: 'absolute',
    right: 4,
    bottom: 4,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.primaryContainer,
    borderWidth: 3,
    borderColor: colors.surface,
  },
  name: {
    ...typography.displayLgMobile,
    color: colors.onSurface,
    marginTop: spacing.md,
  },
  memberPill: {
    backgroundColor: colors.secondaryContainerTint,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    marginTop: spacing.sm,
  },
  memberText: {
    ...typography.labelSm,
    color: colors.secondary,
  },
  compactRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  compactInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  compactName: {
    ...typography.headlineMd,
    color: colors.onSurface,
  },
  sub: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
});
