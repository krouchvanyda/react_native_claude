import React, {useState} from 'react';
import {
  View,
  TextInput,
  FlatList,
  ScrollView,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';
import AppText from '../../common/components/AppText';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import Screen from '../../common/components/Screen';
import AppHeader, {HeaderIconButton} from '../../common/components/AppHeader';
import SectionHeading from '../../common/components/SectionHeading';
import {EmptyState} from '../../common/components/StateViews';
import CartItemRow from '../components/CartItemRow';
import apiClient from '../../common/api/apiClient';
import useFetch from '../../common/hooks/useFetch';
import {
  selectCartItems,
  selectSubtotal,
  selectDiscount,
  selectTotal,
  selectCartCount,
} from '../cartSlice';
import {colors, radius, spacing, typography, fonts} from '../../common/theme';

// Cart is backed ENTIRELY by the local Redux slice (the source of truth).
// Promo code is cosmetic; "Checkout" routes to the Checkout overview screen.
export default function CartScreen() {
  const navigation = useNavigation();
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const total = useSelector(selectTotal);
  const [promo, setPromo] = useState('');

  if (items.length === 0) {
    return (
      <Screen padded={false}>
        <AppHeader title="My Cart" />
        <EmptyState
          title="Your cart is empty"
          message="Browse the catalog and add a few things you love."
        />
      </Screen>
    );
  }

  const onCheckout = () => {
    navigation.navigate('Checkout');
  };

  return (
    <Screen padded={false}>
      <AppHeader
        title="My Cart"
        right={
          <HeaderIconButton
            icon="shopping-cart-checkout"
            iconSet="material"
            tint={colors.primaryContainer}
            onPress={onCheckout}
          />
        }
      />
      <FlatList
        data={items}
        keyExtractor={item => String(item.id)}
        renderItem={({item}) => <CartItemRow item={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={
          <View>
            {/* Promo code (cosmetic / no-op) */}
            <View style={styles.promoRow}>
              <AppText style={styles.promoIcon}>🏷️</AppText>
              <TextInput
                style={styles.promoInput}
                value={promo}
                onChangeText={setPromo}
                placeholder="Apply Promo Code"
                placeholderTextColor={colors.outline}
                autoCapitalize="characters"
              />
              <AppText style={styles.promoApply}>APPLY</AppText>
            </View>

            <YouMightAlsoLike />

            {/* Totals */}
            <View style={styles.summary}>
              <SummaryRow label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
              <SummaryRow
                label="Vibe Discount (10%)"
                value={`-$${discount.toFixed(2)}`}
                accent
              />
              <View style={styles.divider} />
              <SummaryRow label="Total" value={`$${total.toFixed(2)}`} emphasis />
            </View>
          </View>
        }
      />
    </Screen>
  );
}

// Horizontal "You Might Also Like" rail.
function YouMightAlsoLike() {
  const navigation = useNavigation();
  const {data} = useFetch(
    () => apiClient.get('/products', {params: {limit: 6, skip: 20}}).then(r => r.data.products),
    [],
  );
  if (!data?.length) {
    return null;
  }
  return (
    <View style={styles.suggest}>
      <SectionHeading
        title="You Might Also Like"
        actionLabel="See All"
        onAction={() =>
          navigation.navigate('SearchResults', {title: 'You Might Also Like'})
        }
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.suggestRail}>
        {data.map(p => (
          <Pressable
            key={p.id}
            onPress={() => navigation.navigate('ProductDetail', {id: p.id, title: p.title})}
            style={styles.suggestCard}>
            <Image source={{uri: p.thumbnail}} style={styles.suggestImage} />
            <AppText style={styles.suggestTitle} numberOfLines={1}>{p.title}</AppText>
            <AppText style={styles.suggestPrice}>${p.price}</AppText>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

function SummaryRow({label, value, emphasis, accent}) {
  return (
    <View style={styles.summaryRow}>
      <AppText style={[styles.summaryLabel, emphasis && styles.summaryEmphasis]}>
        {label}
      </AppText>
      <AppText
        style={[
          styles.summaryValue,
          emphasis && styles.summaryEmphasis,
          accent && styles.summaryAccent,
        ]}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: spacing.marginMobile,
    paddingBottom: spacing.xl,
  },
  promoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    marginTop: spacing.sm,
  },
  promoIcon: {
    fontSize: 15,
    marginRight: spacing.sm,
  },
  promoInput: {
    flex: 1,
    paddingVertical: 12,
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  promoApply: {
    ...typography.labelSm,
    color: colors.primaryContainer,
    fontFamily: fonts.bold,
  },
  suggest: {
    marginTop: spacing.lg,
  },
  suggestRail: {
    gap: spacing.md,
    paddingRight: spacing.md,
  },
  suggestCard: {
    width: 120,
  },
  suggestImage: {
    width: 120,
    height: 100,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceContainer,
    marginBottom: spacing.xs,
  },
  suggestTitle: {
    ...typography.caption,
    color: colors.onSurface,
  },
  suggestPrice: {
    ...typography.labelSm,
    color: colors.primaryContainer,
  },
  summary: {
    marginTop: spacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  summaryLabel: {
    ...typography.bodyLg,
    color: colors.onSurfaceVariant,
  },
  summaryValue: {
    ...typography.bodyLg,
    color: colors.onSurface,
  },
  summaryAccent: {
    color: colors.secondary,
  },
  summaryEmphasis: {
    ...typography.headlineMd,
    fontSize: 22,
    color: colors.primaryContainer,
  },
  divider: {
    height: 1,
    backgroundColor: colors.outlineVariant,
    marginVertical: spacing.sm,
  },
  headerAction: {
    ...typography.bodyMd,
    color: colors.primaryContainer,
    fontFamily: fonts.bold,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  checkGlyph: {
    fontSize: 56,
    color: colors.primaryContainer,
  },
  confirmTitle: {
    ...typography.displayLgMobile,
    color: colors.onSurface,
    marginTop: spacing.md,
  },
  confirmBody: {
    ...typography.bodyLg,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  continueBtn: {
    marginTop: spacing.lg,
    minWidth: 200,
  },
});
