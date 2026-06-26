import React, {useState, useEffect} from 'react';
import {View, Image, ScrollView, StyleSheet} from 'react-native';
import AppText from '../../common/components/AppText';
import {useSelector, useDispatch} from 'react-redux';
import Screen from '../../common/components/Screen';
import AppHeader, {HeaderIconButton, HeaderBackButton} from '../../common/components/AppHeader';
import GlassCard from '../../common/components/GlassCard';
import PrimaryButton from '../../common/components/PrimaryButton';
import LoadingDots from '../../common/components/LoadingDots';
import {selectUser} from '../../auth/authSlice';
import {
  selectCartItems,
  selectSubtotal,
  selectTotal,
  clearCart,
} from '../cartSlice';
import {colors, radius, spacing, typography, fonts} from '../../common/theme';

// Checkout overview — reads the local cart and shows shipping/payment/review
// before a MOCKED "Place Order" (no real order is created; DummyJSON /carts is
// not the source of truth). Estimated tax is cosmetic order-summary math.
const TAX_RATE = 0.08;

export default function CheckoutScreen({navigation}) {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectSubtotal);
  const baseTotal = useSelector(selectTotal); // subtotal - vibe discount
  const tax = subtotal * TAX_RATE;
  const orderTotal = baseTotal + tax;
  const [placed, setPlaced] = useState(false);

  // While "placing", show the loading state without mutating any data. Only
  // when it finishes do we clear the cart and return Home — no tap required.
  useEffect(() => {
    if (!placed) {
      return undefined;
    }
    const t = setTimeout(() => {
      dispatch(clearCart());
      navigation.navigate('MainTabs', {screen: 'Home'});
    }, 1600);
    return () => clearTimeout(t);
  }, [placed, dispatch, navigation]);

  const header = (
    <AppHeader
      title="Checkout"
      left={<HeaderBackButton onPress={() => navigation.goBack()} />}
    />
  );

  if (placed) {
    return (
      <Screen padded={false}>
        {header}
        <View style={styles.center}>
          <LoadingDots size={14} />
        </View>
      </Screen>
    );
  }

  const address = user?.address;

  const onPlace = () => {
    setPlaced(true);
  };

  return (
    <Screen padded={false}>
      {header}
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <AppText style={styles.sectionLabel}>SHIPPING TO</AppText>
        <GlassCard style={styles.card}>
          <View style={styles.rowIcon}>
            <AppText style={styles.pin}>📍</AppText>
            <View style={styles.flex}>
              <AppText style={styles.addrName}>
                {address ? address.address : '626 Main Street'}
              </AppText>
              <AppText style={styles.addrLine}>
                {address
                  ? `${address.city}, ${address.state} ${address.postalCode}`
                  : 'Phoenix, Arizona 85001'}
              </AppText>
              <AppText style={styles.addrMeta}>Estimated delivery: 3–5 business days</AppText>
            </View>
            <AppText style={styles.edit}>Edit</AppText>
          </View>
        </GlassCard>

        <AppText style={styles.sectionLabel}>PAYMENT METHOD</AppText>
        <GlassCard style={styles.card}>
          <View style={styles.rowIcon}>
            <AppText style={styles.pin}>💳</AppText>
            <View style={styles.flex}>
              <AppText style={styles.addrName}>Vibe Card</AppText>
              <AppText style={styles.addrLine}>Ending in 1815</AppText>
            </View>
            <View style={styles.defaultPill}>
              <AppText style={styles.defaultText}>DEFAULT</AppText>
            </View>
          </View>
        </GlassCard>

        <AppText style={styles.sectionLabel}>REVIEW ITEMS ({items.length})</AppText>
        <GlassCard style={styles.card} padded={false}>
          {items.map((item, i) => (
            <View
              key={item.id}
              style={[styles.itemRow, i < items.length - 1 && styles.itemDivider]}>
              <Image source={{uri: item.thumbnail}} style={styles.itemImage} />
              <View style={styles.flex}>
                <AppText style={styles.itemTitle} numberOfLines={1}>
                  {item.title}
                </AppText>
                <AppText style={styles.itemQty}>Qty {item.quantity}</AppText>
              </View>
              <AppText style={styles.itemPrice}>
                ${(item.price * item.quantity).toFixed(2)}
              </AppText>
            </View>
          ))}
        </GlassCard>

        <GlassCard style={styles.card}>
          <SummaryRow label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
          <SummaryRow label="Shipping Fee" value="Free" accent />
          <SummaryRow label="Estimated Tax" value={`$${tax.toFixed(2)}`} />
          <View style={styles.divider} />
          <SummaryRow label="Order Total" value={`$${orderTotal.toFixed(2)}`} emphasis />
        </GlassCard>
      </ScrollView>

      <View style={styles.bottomBar}>
        <PrimaryButton title="Place Order  →" onPress={onPlace} disabled={items.length === 0} />
        <AppText style={styles.terms}>
          By placing your order, you agree to our Terms of Service.
        </AppText>
      </View>
    </Screen>
  );
}

function SummaryRow({label, value, emphasis, accent}) {
  return (
    <View style={styles.summaryRow}>
      <AppText style={[styles.summaryLabel, emphasis && styles.summaryEmphasis]}>{label}</AppText>
      <AppText
        style={[
          styles.summaryValue,
          emphasis && styles.summaryEmphasisValue,
          accent && styles.summaryAccent,
        ]}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1},
  scroll: {paddingHorizontal: spacing.marginMobile, paddingBottom: 130},
  sectionLabel: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
    fontFamily: fonts.bold,
    letterSpacing: 0.6,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  card: {marginBottom: spacing.xs},
  rowIcon: {flexDirection: 'row', alignItems: 'center', gap: spacing.sm},
  pin: {fontSize: 20},
  addrName: {...typography.labelSm, fontSize: 15, color: colors.onSurface},
  addrLine: {...typography.bodyMd, color: colors.onSurfaceVariant, marginTop: 2},
  addrMeta: {...typography.caption, color: colors.onSurfaceVariant, marginTop: 2},
  edit: {...typography.labelSm, color: colors.primaryContainer, fontFamily: fonts.bold},
  defaultPill: {backgroundColor: colors.surfaceContainerHigh, borderRadius: 6, paddingHorizontal: spacing.sm, paddingVertical: 3},
  defaultText: {...typography.caption, color: colors.onSurfaceVariant, fontFamily: fonts.bold},
  itemRow: {flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md},
  itemDivider: {borderBottomWidth: 1, borderBottomColor: colors.surfaceContainerHighest},
  itemImage: {width: 52, height: 52, borderRadius: radius.md, backgroundColor: colors.surfaceContainer},
  itemTitle: {...typography.labelSm, fontSize: 14, color: colors.onSurface},
  itemQty: {...typography.caption, color: colors.onSurfaceVariant, marginTop: 2},
  itemPrice: {...typography.labelSm, fontSize: 14, color: colors.primaryContainer},
  summaryRow: {flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.xs},
  summaryLabel: {...typography.bodyLg, color: colors.onSurfaceVariant},
  summaryValue: {...typography.bodyLg, color: colors.onSurface},
  summaryAccent: {color: colors.tertiaryContainer, fontFamily: fonts.bold},
  summaryEmphasis: {...typography.headlineMd, color: colors.onSurface},
  summaryEmphasisValue: {...typography.displayLgMobile, fontSize: 24, color: colors.primaryContainer},
  divider: {height: 1, backgroundColor: colors.outlineVariant, marginVertical: spacing.sm},
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.marginMobile,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    backgroundColor: colors.surfaceContainerLowest,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainerHighest,
  },
  terms: {...typography.caption, color: colors.onSurfaceVariant, textAlign: 'center', marginTop: spacing.sm},
  center: {flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl},
  confirmTitle: {...typography.displayLgMobile, color: colors.onSurface, marginTop: spacing.md},
  confirmBody: {...typography.bodyLg, color: colors.onSurfaceVariant, textAlign: 'center', marginTop: spacing.sm},
});
