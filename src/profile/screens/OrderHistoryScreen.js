import React, {useState, useRef} from 'react';
import {View, Image, FlatList, Pressable, Animated, StyleSheet} from 'react-native';
import AppText from '../../common/components/AppText';
import {useSelector} from 'react-redux';
import Screen from '../../common/components/Screen';
import AppHeader, {HeaderIconButton, HeaderBackButton} from '../../common/components/AppHeader';
import GlassCard from '../../common/components/GlassCard';
import FadeInView from '../../common/components/FadeInView';
import PressableScale from '../../common/components/PressableScale';
import apiClient from '../../common/api/apiClient';
import useFetch from '../../common/hooks/useFetch';
import {LoadingState, ErrorState, EmptyState} from '../../common/components/StateViews';
import {animateLayout} from '../../common/utils/animations';
import {selectUser} from '../../auth/authSlice';
import {colors, radius, spacing, typography, softShadow, fonts} from '../../common/theme';

// Order History — GET /carts/user/{id}. DummyJSON returns the user's carts,
// which we present as past "orders". The Active/Completed/Cancelled tabs are
// cosmetic buckets (DummyJSON carts have no status field).
const TABS = ['Active', 'Completed', 'Cancelled'];

const TAB_PAD = 4;

export default function OrderHistoryScreen({navigation}) {
  const user = useSelector(selectUser);
  const [tab, setTab] = useState('Active');
  const [expanded, setExpanded] = useState(null);
  const [tabsWidth, setTabsWidth] = useState(0);
  // Animated index (0..2) that drives the sliding pill behind the active tab.
  const indicator = useRef(new Animated.Value(0)).current;

  const tabWidth = tabsWidth > 0 ? (tabsWidth - TAB_PAD * 2) / TABS.length : 0;
  const pillTranslate = indicator.interpolate({
    inputRange: [0, TABS.length - 1],
    outputRange: [0, tabWidth * (TABS.length - 1)],
  });

  const onSelectTab = t => {
    Animated.spring(indicator, {
      toValue: TABS.indexOf(t),
      useNativeDriver: true,
      speed: 20,
      bounciness: 9,
    }).start();
    setExpanded(null);
    setTab(t);
  };

  const {data, loading, error, refetch} = useFetch(
    () =>
      user?.id
        ? apiClient.get(`/carts/user/${user.id}`).then(r => r.data.carts)
        : Promise.resolve([]),
    [user?.id],
  );

  const header = (
    <AppHeader
      title="Order History"
      left={<HeaderBackButton onPress={() => navigation.goBack()} />}
    />
  );

  // Cosmetic bucketing: show all on "Active", none on the others.
  const orders = tab === 'Active' ? data || [] : [];

  return (
    <Screen padded={false}>
      {header}
      <AppText style={styles.subtitle}>Manage your recent purchases and tracking.</AppText>

      <View
        style={styles.tabs}
        onLayout={e => setTabsWidth(e.nativeEvent.layout.width)}>
        {tabWidth > 0 ? (
          <Animated.View
            style={[
              styles.tabPill,
              {width: tabWidth, transform: [{translateX: pillTranslate}]},
            ]}
          />
        ) : null}
        {TABS.map(t => (
          <Pressable key={t} onPress={() => onSelectTab(t)} style={styles.tab}>
            <AppText style={[styles.tabText, t === tab && styles.tabTextActive]}>{t}</AppText>
          </Pressable>
        ))}
      </View>

      {/* Re-mounts on tab change -> the content fades in. */}
      <FadeInView key={tab} style={styles.content} offset={8} duration={260}>
      {loading ? (
        <LoadingState label="Loading orders…" />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : orders.length === 0 ? (
        <EmptyState title={`No ${tab.toLowerCase()} orders`} message="Your orders will appear here." />
      ) : (
        <FlatList
          data={orders}
          keyExtractor={item => String(item.id)}
          contentContainerStyle={styles.list}
          renderItem={({item}) => {
            const thumbs = (item.products || []).slice(0, 2);
            const extra = (item.totalProducts || item.products?.length || 0) - thumbs.length;
            const isOpen = expanded === item.id;
            return (
              <PressableScale
                style={styles.card}
                scaleTo={0.98}
                onPress={() => {
                  animateLayout();
                  setExpanded(isOpen ? null : item.id);
                }}>
                <GlassCard>
                  <View style={styles.orderHead}>
                    <View>
                      <AppText style={styles.orderId}>Order #SV-{1000 + item.id}</AppText>
                      <AppText style={styles.orderDate}>
                        {item.totalQuantity} items · {item.totalProducts} products
                      </AppText>
                    </View>
                    <View style={styles.statusPill}>
                      <AppText style={styles.statusText}>🚚 In Transit</AppText>
                    </View>
                  </View>

                  <View style={styles.thumbs}>
                    {thumbs.map(p => (
                      <Image key={p.id} source={{uri: p.thumbnail}} style={styles.thumb} />
                    ))}
                    {extra > 0 ? (
                      <View style={[styles.thumb, styles.thumbMore]}>
                        <AppText style={styles.thumbMoreText}>+{extra}</AppText>
                      </View>
                    ) : null}
                  </View>

                  {/* Expands on tap to reveal the order's line items. */}
                  {isOpen ? (
                    <View style={styles.itemsList}>
                      {(item.products || []).map(p => (
                        <View key={p.id} style={styles.itemRow}>
                          <AppText style={styles.itemName} numberOfLines={1}>
                            {p.title}
                          </AppText>
                          <AppText style={styles.itemMeta}>
                            ×{p.quantity} · ${p.total}
                          </AppText>
                        </View>
                      ))}
                    </View>
                  ) : null}

                  <View style={styles.orderFoot}>
                    <View>
                      <AppText style={styles.totalLabel}>Total Amount</AppText>
                      <AppText style={styles.totalValue}>
                        ${(item.discountedTotal ?? item.total).toFixed(2)}
                      </AppText>
                    </View>
                    <PressableScale style={styles.trackBtn} scaleTo={0.94} onPress={() => {}}>
                      <AppText style={styles.trackText}>Track Order</AppText>
                    </PressableScale>
                  </View>

                  <AppText style={styles.expandHint}>
                    {isOpen ? 'Tap to collapse ▲' : 'Tap to view items ▼'}
                  </AppText>
                </GlassCard>
              </PressableScale>
            );
          }}
        />
      )}
      </FadeInView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  subtitle: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    paddingHorizontal: spacing.marginMobile,
    marginBottom: spacing.md,
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: spacing.marginMobile,
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radius.md,
    padding: TAB_PAD,
    marginBottom: spacing.md,
    position: 'relative',
  },
  tabPill: {
    position: 'absolute',
    left: TAB_PAD,
    top: TAB_PAD,
    bottom: TAB_PAD,
    borderRadius: radius.sm + 2,
    backgroundColor: colors.surfaceContainerLowest,
    ...softShadow,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm + 2,
    alignItems: 'center',
    zIndex: 1,
  },
  tabText: {...typography.labelSm, color: colors.onSurfaceVariant},
  tabTextActive: {color: colors.primaryContainer},
  content: {flex: 1},
  list: {paddingHorizontal: spacing.marginMobile, paddingBottom: spacing.xl},
  card: {marginBottom: spacing.md},
  orderHead: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start'},
  orderId: {...typography.labelSm, fontSize: 14, color: colors.onSurface},
  orderDate: {...typography.caption, color: colors.onSurfaceVariant, marginTop: 2},
  statusPill: {backgroundColor: colors.primaryContainerTint, borderRadius: 999, paddingHorizontal: spacing.sm, paddingVertical: 4},
  statusText: {...typography.caption, color: colors.primaryContainer, fontFamily: fonts.bold},
  thumbs: {flexDirection: 'row', gap: spacing.sm, marginVertical: spacing.md},
  thumb: {width: 64, height: 64, borderRadius: radius.md, backgroundColor: colors.surfaceContainer},
  thumbMore: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.outlineVariant,
    backgroundColor: 'transparent',
  },
  thumbMoreText: {...typography.labelSm, color: colors.onSurfaceVariant},
  itemsList: {
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainerHighest,
    paddingTop: spacing.sm,
    marginBottom: spacing.sm,
    gap: spacing.xs,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemName: {...typography.bodyMd, color: colors.onSurface, flex: 1, marginRight: spacing.sm},
  itemMeta: {...typography.caption, color: colors.onSurfaceVariant},
  expandHint: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  orderFoot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainerHighest,
    paddingTop: spacing.md,
  },
  totalLabel: {...typography.caption, color: colors.onSurfaceVariant},
  totalValue: {...typography.headlineMd, color: colors.onSurface},
  trackBtn: {backgroundColor: colors.primaryContainer, borderRadius: radius.md, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm + 2},
  trackText: {...typography.labelSm, color: colors.onPrimary, fontFamily: fonts.bold},
});
