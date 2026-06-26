import React, {useState, useEffect} from 'react';
import {View, Image, Pressable, ScrollView, StyleSheet} from 'react-native';
import AppText from '../../common/components/AppText';
import {useDispatch} from 'react-redux';
import Screen from '../../common/components/Screen';
import AppHeader, {HeaderIconButton, HeaderBackButton} from '../../common/components/AppHeader';
import GlassCard from '../../common/components/GlassCard';
import PrimaryButton from '../../common/components/PrimaryButton';
import {LoadingState} from '../../common/components/StateViews';
import apiClient from '../../common/api/apiClient';
import {extractSearchTerm} from '../utils/matchIngredientToProduct';
import {addToCart} from '../../cart/cartSlice';
import {colors, radius, spacing, typography, fonts} from '../../common/theme';

// "Shop Ingredients" — for each recipe ingredient we keyword-search a product
// (GET /products/search) and let the user check which to add to the cart.
// This is the same keyword match as the per-ingredient suggestion cards (NOT a
// real recipe↔product relationship — see matchIngredientToProduct.js).
export default function ShopIngredientsScreen({route, navigation}) {
  const dispatch = useDispatch();
  const {recipeName, ingredients = [], image, cuisine, servings} = route.params || {};
  const [matches, setMatches] = useState(null); // [{ingredient, product|null}]
  const [selected, setSelected] = useState({}); // productId -> bool

  useEffect(() => {
    let active = true;
    (async () => {
      const results = await Promise.all(
        ingredients.map(async ing => {
          const term = extractSearchTerm(ing);
          if (!term) {
            return {ingredient: ing, product: null};
          }
          try {
            const {data} = await apiClient.get('/products/search', {
              params: {q: term, limit: 1},
            });
            return {ingredient: ing, product: data.products?.[0] || null};
          } catch {
            return {ingredient: ing, product: null};
          }
        }),
      );
      if (active) {
        setMatches(results);
        const init = {};
        results.forEach(r => {
          if (r.product) {
            init[r.product.id] = true;
          }
        });
        setSelected(init);
      }
    })();
    return () => {
      active = false;
    };
  }, [ingredients]);

  const header = (
    <AppHeader
      title="Get Ingredients"
      left={<HeaderBackButton onPress={() => navigation.goBack()} />}
    />
  );

  if (!matches) {
    return (
      <Screen padded={false}>
        {header}
        <LoadingState label="Matching ingredients…" />
      </Screen>
    );
  }

  const shoppable = matches.filter(m => m.product);
  const selectedItems = shoppable.filter(m => selected[m.product.id]);
  const subtotal = selectedItems.reduce((s, m) => s + m.product.price, 0);
  const allSelected = shoppable.length > 0 && selectedItems.length === shoppable.length;

  const toggle = pid => setSelected(s => ({...s, [pid]: !s[pid]}));
  const toggleAll = () => {
    const next = {};
    shoppable.forEach(m => {
      next[m.product.id] = !allSelected;
    });
    setSelected(next);
  };

  const addSelected = () => {
    selectedItems.forEach(m => dispatch(addToCart(m.product, 1)));
    navigation.navigate('Cart');
  };

  return (
    <Screen padded={false}>
      {header}
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Recipe summary */}
        <GlassCard style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            {image ? <Image source={{uri: image}} style={styles.summaryImage} /> : null}
            <View style={styles.flex}>
              <AppText style={styles.summaryName} numberOfLines={1}>{recipeName}</AppText>
              <AppText style={styles.summaryMeta}>
                🍽 {cuisine} · {servings} servings
              </AppText>
            </View>
          </View>
        </GlassCard>

        <View style={styles.selectHead}>
          <AppText style={styles.selectLabel}>SELECT WHAT’S MISSING</AppText>
          <Pressable onPress={toggleAll}>
            <AppText style={styles.selectAll}>{allSelected ? 'Clear All' : 'Select All'}</AppText>
          </Pressable>
        </View>

        {shoppable.map(m => {
          const on = !!selected[m.product.id];
          return (
            <Pressable
              key={m.product.id}
              onPress={() => toggle(m.product.id)}
              style={styles.itemRow}>
              <View style={[styles.checkbox, on && styles.checkboxOn]}>
                {on ? <AppText style={styles.checkmark}>✓</AppText> : null}
              </View>
              <View style={styles.flex}>
                <AppText style={styles.itemName} numberOfLines={1}>{m.ingredient}</AppText>
                <AppText style={styles.itemSub} numberOfLines={1}>{m.product.title}</AppText>
              </View>
              <AppText style={styles.itemPrice}>${m.product.price}</AppText>
            </Pressable>
          );
        })}

        {matches.some(m => !m.product) ? (
          <View style={styles.pantryNote}>
            <AppText style={styles.pantryText}>
              {matches.filter(m => !m.product).length} pantry items (no product match)
            </AppText>
          </View>
        ) : null}
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.flex}>
          <AppText style={styles.subtotalLabel}>SUBTOTAL</AppText>
          <AppText style={styles.subtotalValue}>${subtotal.toFixed(2)}</AppText>
        </View>
        <View style={styles.barBtnWrap}>
          <AppText style={styles.selectedCount}>{selectedItems.length} selected</AppText>
          <PrimaryButton
            title="Add Selected to Cart"
            onPress={addSelected}
            disabled={selectedItems.length === 0}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1},
  scroll: {paddingHorizontal: spacing.marginMobile, paddingBottom: 140, paddingTop: spacing.sm},
  summaryCard: {marginBottom: spacing.md},
  summaryRow: {flexDirection: 'row', alignItems: 'center', gap: spacing.md},
  summaryImage: {width: 56, height: 56, borderRadius: radius.md, backgroundColor: colors.surfaceContainer},
  summaryName: {...typography.headlineMd, fontSize: 17, color: colors.onSurface},
  summaryMeta: {...typography.bodyMd, color: colors.onSurfaceVariant, textTransform: 'capitalize', marginTop: 2},
  selectHead: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm},
  selectLabel: {...typography.caption, color: colors.onSurfaceVariant, fontFamily: fonts.bold, letterSpacing: 0.6},
  selectAll: {...typography.labelSm, color: colors.primaryContainer, fontFamily: fonts.bold},
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.surfaceContainerHighest,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    marginRight: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxOn: {backgroundColor: colors.primaryContainer, borderColor: colors.primaryContainer},
  checkmark: {color: colors.onPrimary, fontSize: 14, fontFamily: fonts.bold},
  itemName: {...typography.labelSm, fontSize: 15, color: colors.onSurface},
  itemSub: {...typography.caption, color: colors.onSurfaceVariant, marginTop: 2},
  itemPrice: {...typography.labelSm, fontSize: 15, color: colors.primaryContainer, marginLeft: spacing.sm},
  pantryNote: {backgroundColor: colors.surfaceContainerLow, borderRadius: radius.md, padding: spacing.md, marginTop: spacing.xs},
  pantryText: {...typography.bodyMd, color: colors.onSurfaceVariant},
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.marginMobile,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    backgroundColor: colors.surfaceContainerLowest,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainerHighest,
  },
  subtotalLabel: {...typography.caption, color: colors.onSurfaceVariant},
  subtotalValue: {...typography.displayLgMobile, fontSize: 22, color: colors.primaryContainer},
  barBtnWrap: {flex: 2},
  selectedCount: {...typography.caption, color: colors.onSurfaceVariant, marginBottom: spacing.xs, textAlign: 'right'},
});
