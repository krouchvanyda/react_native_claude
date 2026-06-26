import React, {useState} from 'react';
import {View, Image, Switch, Pressable, ScrollView, StyleSheet} from 'react-native';
import AppText from '../../common/components/AppText';
import {useSelector} from 'react-redux';
import Screen from '../../common/components/Screen';
import AppHeader, {HeaderIconButton, HeaderBackButton} from '../../common/components/AppHeader';
import GlassCard from '../../common/components/GlassCard';
import {selectUser} from '../../auth/authSlice';
import {colors, radius, spacing, typography, fonts} from '../../common/theme';

// Settings — toggles are decorative local UI state (DummyJSON stores no user
// preferences). Sign-out lives on the Profile screen.
export default function SettingsScreen({navigation}) {
  const user = useSelector(selectUser);
  const [toggles, setToggles] = useState({
    twoFactor: true,
    email: true,
    push: true,
    sms: false,
    darkMode: false,
  });
  const set = key => v => setToggles(t => ({...t, [key]: v}));

  return (
    <Screen padded={false}>
      <AppHeader
        title="Settings"
        left={<HeaderBackButton onPress={() => navigation.goBack()} />}
        right={<HeaderIconButton glyph="?" onPress={() => {}} />}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Account row */}
        <GlassCard style={styles.accountCard}>
          <View style={styles.accountRow}>
            {user?.image ? (
              <Image source={{uri: user.image}} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, styles.avatarFallback]}>
                <AppText style={styles.avatarInitial}>
                  {(user?.firstName || '?').charAt(0)}
                </AppText>
              </View>
            )}
            <View style={styles.flex}>
              <AppText style={styles.accountName}>
                {[user?.firstName, user?.lastName].filter(Boolean).join(' ')}
              </AppText>
              <AppText style={styles.accountEmail}>{user?.email}</AppText>
            </View>
            <AppText style={styles.edit}>Edit</AppText>
          </View>
        </GlassCard>

        <Section title="ACCOUNT SECURITY">
          <NavRow icon="🔒" label="Change Password" />
          <ToggleRow icon="🛡️" label="Two-Factor Auth" hint="Highly Recommended" value={toggles.twoFactor} onChange={set('twoFactor')} last />
        </Section>

        <Section title="NOTIFICATIONS">
          <ToggleRow icon="✉️" label="Email Notifications" value={toggles.email} onChange={set('email')} />
          <ToggleRow icon="🔔" label="Push Notifications" value={toggles.push} onChange={set('push')} />
          <ToggleRow icon="💬" label="SMS Alerts" value={toggles.sms} onChange={set('sms')} last />
        </Section>

        <Section title="APPEARANCE">
          <ToggleRow icon="🌙" label="Dark Mode" value={toggles.darkMode} onChange={set('darkMode')} />
          <NavRow icon="🌐" label="Language" hint="English (US)" last />
        </Section>

        <Section title="INFORMATION">
          <NavRow icon="📄" label="Terms of Service" />
          <NavRow icon="🛡️" label="Privacy Policy" last />
        </Section>

        <AppText style={styles.version}>ShopVibe Version 1.0.0 (Demo)</AppText>
      </ScrollView>
    </Screen>
  );
}

function Section({title, children}) {
  return (
    <View>
      <AppText style={styles.sectionLabel}>{title}</AppText>
      <GlassCard padded={false} style={styles.sectionCard}>
        {children}
      </GlassCard>
    </View>
  );
}

function NavRow({icon, label, hint, last}) {
  return (
    <Pressable style={[styles.row, !last && styles.rowDivider]}>
      <AppText style={styles.rowIcon}>{icon}</AppText>
      <View style={styles.flex}>
        <AppText style={styles.rowLabel}>{label}</AppText>
        {hint ? <AppText style={styles.rowHint}>{hint}</AppText> : null}
      </View>
      <AppText style={styles.chevron}>›</AppText>
    </Pressable>
  );
}

function ToggleRow({icon, label, hint, value, onChange, last}) {
  return (
    <View style={[styles.row, !last && styles.rowDivider]}>
      <AppText style={styles.rowIcon}>{icon}</AppText>
      <View style={styles.flex}>
        <AppText style={styles.rowLabel}>{label}</AppText>
        {hint ? <AppText style={styles.rowHintAccent}>{hint}</AppText> : null}
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{false: colors.outlineVariant, true: colors.primaryContainer}}
        thumbColor={colors.surfaceContainerLowest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1},
  scroll: {paddingHorizontal: spacing.marginMobile, paddingBottom: spacing.xl, paddingTop: spacing.sm},
  accountCard: {marginBottom: spacing.md},
  accountRow: {flexDirection: 'row', alignItems: 'center', gap: spacing.md},
  avatar: {width: 56, height: 56, borderRadius: 28, backgroundColor: colors.surfaceContainer},
  avatarFallback: {alignItems: 'center', justifyContent: 'center'},
  avatarInitial: {...typography.headlineMd, color: colors.primaryContainer},
  accountName: {...typography.headlineMd, fontSize: 17, color: colors.onSurface},
  accountEmail: {...typography.bodyMd, color: colors.onSurfaceVariant},
  edit: {...typography.labelSm, color: colors.primaryContainer, fontFamily: fonts.bold},
  sectionLabel: {...typography.caption, color: colors.onSurfaceVariant, fontFamily: fonts.bold, letterSpacing: 0.6, marginTop: spacing.lg, marginBottom: spacing.sm},
  sectionCard: {overflow: 'hidden'},
  row: {flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, paddingVertical: spacing.md},
  rowDivider: {borderBottomWidth: 1, borderBottomColor: colors.surfaceContainerHighest},
  rowIcon: {fontSize: 17, width: 30},
  rowLabel: {...typography.bodyLg, color: colors.onSurface},
  rowHint: {...typography.caption, color: colors.onSurfaceVariant, marginTop: 1},
  rowHintAccent: {...typography.caption, color: colors.primaryContainer, fontFamily: fonts.bold, marginTop: 1},
  chevron: {fontSize: 20, color: colors.outline},
  signOut: {
    marginTop: spacing.xl,
    borderWidth: 1,
    borderColor: colors.error,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
  },
  signOutPressed: {backgroundColor: colors.errorContainer},
  signOutText: {...typography.labelSm, fontSize: 15, color: colors.error, fontFamily: fonts.bold},
  version: {...typography.caption, color: colors.onSurfaceVariant, textAlign: 'center', marginTop: spacing.md},
});
