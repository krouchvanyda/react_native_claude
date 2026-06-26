import React, {useState} from 'react';
import {ScrollView, View, Pressable, StyleSheet} from 'react-native';
import AppText from '../../common/components/AppText';
import {useDispatch, useSelector} from 'react-redux';
import Screen from '../../common/components/Screen';
import AppHeader, {HeaderIconButton} from '../../common/components/AppHeader';
import GlassCard from '../../common/components/GlassCard';
import UserHeader from '../components/UserHeader';
import useFetch from '../../common/hooks/useFetch';
import apiClient from '../../common/api/apiClient';
import {LoadingState, ErrorState} from '../../common/components/StateViews';
import {logout, selectUser} from '../../auth/authSlice';
import {animateLayout} from '../../common/utils/animations';
import {colors, radius, spacing, typography, softShadow, fonts} from '../../common/theme';

// Profile: centered identity (reused UserHeader), cosmetic stat cards, and a
// menu list with colored icon chips. "Personal Information" expands the REAL
// fetched user detail (GET /users/{id}); other rows are navigational placeholders.
const MENU = [
  {key: 'personal', icon: '👤', label: 'Personal Information', bg: '#e7eeff', fg: colors.primaryContainer},
  {key: 'orders', icon: '🧾', label: 'Order History', bg: '#ffe1ef', fg: colors.secondary},
  {key: 'payment', icon: '💳', label: 'Payment Methods', bg: '#d9f5ee', fg: '#005248'},
  {key: 'shipping', icon: '📍', label: 'Shipping Addresses', bg: '#ffe9d6', fg: '#a85b00'},
];

export default function ProfileScreen({navigation}) {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const [expanded, setExpanded] = useState(null);

  const {data: detail, loading, error, refetch} = useFetch(
    () =>
      user?.id
        ? apiClient.get(`/users/${user.id}`).then(r => r.data)
        : Promise.resolve(null),
    [user?.id],
  );

  // Cosmetic stats — DummyJSON has no loyalty fields, so these are decorative.
  const stats = [
    {value: '1,250', label: 'Points'},
    {value: '4', label: 'Vouchers'},
    {value: '12', label: 'Recipes'},
  ];

  return (
    <Screen padded={false}>
      <AppHeader
        title="Profile"
        right={<HeaderIconButton glyph="⚙️" onPress={() => navigation.navigate('Settings')} />}
      />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}>
        {/* Identity card with a soft indigo cover behind the avatar */}
        <GlassCard style={styles.identityCard}>
          <View style={styles.cover} />
          <UserHeader />
        </GlassCard>

        {/* Unified stats card with vertical dividers */}
        <GlassCard style={styles.statsCard}>
          {stats.map((s, i) => (
            <React.Fragment key={s.label}>
              {i > 0 ? <View style={styles.statDivider} /> : null}
              <View style={styles.statCol}>
                <AppText style={styles.statValue}>{s.value}</AppText>
                <AppText style={styles.statLabel}>{s.label}</AppText>
              </View>
            </React.Fragment>
          ))}
        </GlassCard>

        {/* Menu with colored icon chips */}
        <GlassCard padded={false} style={styles.menuCard}>
          {MENU.map((item, i) => (
            <View key={item.key}>
              <Pressable
                onPress={() => {
                  if (item.key === 'orders') {
                    navigation.navigate('OrderHistory');
                  } else if (item.key === 'personal') {
                    animateLayout();
                    setExpanded(expanded === 'personal' ? null : 'personal');
                  }
                }}
                style={({pressed}) => [
                  styles.menuRow,
                  i < MENU.length - 1 && styles.menuDivider,
                  pressed && styles.menuPressed,
                ]}
                >
                <View style={[styles.iconChip, {backgroundColor: item.bg}]}>
                  <AppText style={styles.menuIcon}>{item.icon}</AppText>
                </View>
                <AppText style={styles.menuLabel}>{item.label}</AppText>
                <View style={styles.chevronWrap}>
                  <View
                    style={[
                      styles.chevronIcon,
                      item.key === 'personal' &&
                        expanded === 'personal' &&
                        styles.chevronIconOpen,
                    ]}
                  />
                </View>
              </Pressable>

              {item.key === 'personal' && expanded === 'personal' ? (
                <View style={styles.detailPanel}>
                  {loading ? (
                    <LoadingState label="Loading…" style={styles.panelState} />
                  ) : error ? (
                    <ErrorState message={error} onRetry={refetch} style={styles.panelState} />
                  ) : detail ? (
                    <View>
                      <DetailRow label="Username" value={detail.username} />
                      <DetailRow label="Email" value={detail.email} />
                      <DetailRow label="Phone" value={detail.phone} />
                      <DetailRow
                        label="Address"
                        value={
                          detail.address
                            ? `${detail.address.address}, ${detail.address.city}`
                            : '—'
                        }
                      />
                      <DetailRow label="Company" value={detail.company?.name} />
                    </View>
                  ) : null}
                </View>
              ) : null}
            </View>
          ))}
        </GlassCard>

        <Pressable
          onPress={() => dispatch(logout())}
          style={({pressed}) => [styles.logout, pressed && styles.logoutPressed]}>
          <AppText style={styles.logoutText}>⎋  Logout</AppText>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

function DetailRow({label, value}) {
  return (
    <View style={styles.detailRow}>
      <AppText style={styles.detailLabel}>{label}</AppText>
      <AppText style={styles.detailValue} numberOfLines={1}>
        {value || '—'}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.marginMobile,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
  identityCard: {
    alignItems: 'center',
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
    overflow: 'hidden',
  },
  cover: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 72,
    backgroundColor: colors.primaryContainerTint,
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingVertical: spacing.lg,
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
   
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: colors.surfaceContainerHighest,
  },
  statValue: {
    ...typography.headlineMd,
    fontSize: 22,
    color: colors.primaryContainer,
  },
  statLabel: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  menuCard: {
    marginTop: spacing.md,
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
    backgroundColor: '#ffffff',
  },
  menuDivider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceContainerHighest,
  },
  menuPressed: {
    backgroundColor: colors.surfaceContainerLow,
  },
  iconChip: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  menuIcon: {
    fontSize: 18,
    lineHeight: 22,
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  menuLabel: {
    ...typography.bodyLg,
    lineHeight: 20,
    fontFamily: fonts.semibold,
    color: colors.onSurface,
    flex: 1,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  chevronWrap: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Drawn chevron: a small square with two borders, rotated 45° to point right.
  chevronIcon: {
    width: 8,
    height: 8,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: colors.onSurfaceVariant,
    transform: [{rotate: '45deg'}],
    marginLeft: -2,
  },
  // Expanded: rotate 135° so it points down.
  chevronIconOpen: {
    transform: [{rotate: '135deg'}],
    marginLeft: 0,
    marginTop: -2,
  },
  detailPanel: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    backgroundColor: colors.surfaceContainerLow,
  },
  panelState: {
    height: 100,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  detailLabel: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  detailValue: {
    ...typography.bodyMd,
    color: colors.onSurface,
    flex: 1,
    textAlign: 'right',
    marginLeft: spacing.md,
  },
  logout: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.lg,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    backgroundColor: colors.errorContainer,
  },
  logoutPressed: {
    opacity: 0.8,
  },
  logoutText: {
    ...typography.labelSm,
    fontSize: 15,
    color: colors.error,
    fontFamily: fonts.bold,
  },
});
