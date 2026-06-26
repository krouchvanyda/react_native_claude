import React from 'react';
import {View, Image, Pressable, ScrollView, StyleSheet} from 'react-native';
import AppText from '../../common/components/AppText';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import SectionHeading from '../../common/components/SectionHeading';
import FadeInView from '../../common/components/FadeInView';
import {addToCart} from '../../cart/cartSlice';
import {colors, radius, spacing, typography, softShadow, fonts} from '../../common/theme';

// Horizontal "Trending Products" rail — presentational only. HomeScreen loads
// the products (first 10) and passes them in via `data` so Home shows a single
// loading state. Each item is a surface card: image with a HOT badge (top 3)
// and a rating pill, then a two-line title and a price row with quick-add.
export default function TrendingProductsRail({data = []}) {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  return (
    <View style={styles.section}>
      <SectionHeading
        title="Trending Products"
        actionLabel="View All"
        onAction={() =>
          navigation.navigate('SearchResults', {title: 'Trending Products'})
        }
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.rail}>
        {data.map((product, index) => (
          <FadeInView key={product.id} delay={Math.min(index, 8) * 60}>
            <Pressable
              onPress={() =>
                navigation.navigate('ProductDetail', {
                  id: product.id,
                  title: product.title,
                })
              }
              style={({pressed}) => [styles.card, pressed && styles.pressed]}>
              <View style={styles.imageWrap}>
                <Image source={{uri: product.thumbnail}} style={styles.image} />
                {index < 3 ? (
                  <View style={styles.hotBadge}>
                    <AppText style={styles.hotText}>🔥 HOT</AppText>
                  </View>
                ) : null}
                <View style={styles.ratingPill}>
                  <AppText style={styles.star}>★</AppText>
                  <AppText style={styles.ratingText}>
                    {Number(product.rating).toFixed(1)}
                  </AppText>
                </View>
              </View>

              <AppText style={styles.title} numberOfLines={2}>
                {product.title}
              </AppText>

              <View style={styles.priceRow}>
                <AppText style={styles.price}>${product.price}</AppText>
                <Pressable
                  onPress={() => dispatch(addToCart(product, 1))}
                  hitSlop={6}
                  style={({pressed}) => [
                    styles.addBtn,
                    pressed && styles.addBtnPressed,
                  ]}>
                  <AppText style={styles.addGlyph}>+</AppText>
                </Pressable>
              </View>
            </Pressable>
          </FadeInView>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.lg,
  },
  rail: {
    paddingRight: spacing.md,
    gap: spacing.md,
    paddingBottom: spacing.xs,
  },
  card: {
    width: 172,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.surfaceContainerHighest,
    padding: spacing.sm,
    ...softShadow,
  },
  pressed: {
    transform: [{scale: 0.98}],
  },
  imageWrap: {
    position: 'relative',
    marginBottom: spacing.sm,
  },
  image: {
    width: '100%',
    height: 128,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceContainer,
  },
  hotBadge: {
    position: 'absolute',
    top: spacing.xs,
    left: spacing.xs,
    backgroundColor: colors.secondary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  hotText: {
    color: colors.onSecondary,
    fontSize: 10,
    fontFamily: fonts.bold,
    letterSpacing: 0.4,
  },
  ratingPill: {
    position: 'absolute',
    bottom: spacing.xs,
    left: spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: 'rgba(17, 28, 45, 0.72)',
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  star: {
    fontSize: 11,
    color: '#ffc83d',
  },
  ratingText: {
    fontSize: 11,
    color: colors.onPrimary,
    fontFamily: fonts.semibold,
  },
  title: {
    ...typography.labelSm,
    fontSize: 13,
    lineHeight: 18,
    color: colors.onSurface,
    height: 36,
    paddingHorizontal: spacing.xs,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
    paddingLeft: spacing.xs,
  },
  price: {
    ...typography.bodyLg,
    fontFamily: fonts.bold,
    color: colors.primaryContainer,
  },
  addBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    ...softShadow,
  },
  addBtnPressed: {
    transform: [{scale: 0.9}],
  },
  addGlyph: {
    color: colors.onPrimary,
    fontSize: 17,
    lineHeight: 19,
    fontFamily: fonts.semibold,
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
});
