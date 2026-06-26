import React from 'react';
import {View, Image, Pressable, StyleSheet} from 'react-native';
import AppText from '../../common/components/AppText';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {addToCart} from '../../cart/cartSlice';
import {colors, radius, spacing, typography, softShadow, fonts} from '../../common/theme';

// Grid product card (Stitch "explore/beauty" style): image with a heart button
// overlapping the corner, small uppercase brand label, title, indigo price and
// a quick-add (+) button. Shared by category browse and search results (grid).
// Memoized so paginated grids only re-render new items.
function ProductGridItem({product, style}) {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  return (
    <Pressable
      onPress={() =>
        navigation.navigate('ProductDetail', {id: product.id, title: product.title})
      }
      style={({pressed}) => [styles.card, pressed && styles.pressed, style]}>
      <View style={styles.imageWrap}>
        <Image source={{uri: product.thumbnail}} style={styles.image} />
        <View style={styles.heart}>
          <AppText style={styles.heartGlyph}>♡</AppText>
        </View>
      </View>

      <AppText style={styles.brand} numberOfLines={1}>
        {(product.brand || product.category || '').toUpperCase()}
      </AppText>
      <AppText style={styles.title} numberOfLines={1}>
        {product.title}
      </AppText>

      <View style={styles.bottomRow}>
        <AppText style={styles.price}>${product.price}</AppText>
        <Pressable
          onPress={() => dispatch(addToCart(product, 1))}
          hitSlop={6}
          style={({pressed}) => [styles.addBtn, pressed && styles.addPressed]}>
          <AppText style={styles.addGlyph}>＋</AppText>
        </Pressable>
      </View>
    </Pressable>
  );
}

export default React.memo(ProductGridItem);

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: radius.lg,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.surfaceContainerHighest,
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
    height: 130,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceContainer,
  },
  heart: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.glassBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartGlyph: {
    fontSize: 14,
    color: colors.secondary,
  },
  brand: {
    ...typography.caption,
    color: colors.secondary,
    fontFamily: fonts.bold,
    letterSpacing: 0.4,
  },
  title: {
    ...typography.labelSm,
    fontSize: 13,
    color: colors.onSurface,
    marginTop: 2,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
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
  },
  addPressed: {
    transform: [{scale: 0.9}],
  },
  addGlyph: {
    color: colors.onPrimary,
    fontSize: 16,
    fontFamily: fonts.bold,
    marginTop: -1,
  },
});
