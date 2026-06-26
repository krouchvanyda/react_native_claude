import React from 'react';
import {View, Image, Pressable, StyleSheet} from 'react-native';
import AppText from '../../common/components/AppText';
import {useNavigation} from '@react-navigation/native';
import {colors, radius, spacing, typography, softShadow, fonts} from '../../common/theme';

// List product card (Stitch "search results / watch" style): a wide image
// banner, a colored tag derived from rating/stock, title + rating, a short
// description, indigo price and a secondary detail line.
function tagFor(product) {
  if (product.discountPercentage >= 15) {
    return {label: 'Deal', tint: colors.secondary};
  }
  if (product.rating >= 4.7) {
    return {label: 'Luxury', tint: colors.primaryContainer};
  }
  if (product.stock <= 20) {
    return {label: 'Limited', tint: '#a85b00'};
  }
  return {label: 'New Arrival', tint: colors.tertiaryContainer};
}

// Memoized so paginated lists only re-render new items.
function ProductListCard({product}) {
  const navigation = useNavigation();
  const tag = tagFor(product);

  return (
    <Pressable
      onPress={() =>
        navigation.navigate('ProductDetail', {id: product.id, title: product.title})
      }
      style={({pressed}) => [styles.card, pressed && styles.pressed]}>
      <Image source={{uri: product.thumbnail}} style={styles.banner} />
      <View style={styles.info}>
        <View style={styles.topRow}>
          <AppText style={[styles.tag, {color: tag.tint}]}>{tag.label}</AppText>
          <AppText style={styles.rating}>★ {product.rating?.toFixed(1)}</AppText>
        </View>
        <AppText style={styles.title} numberOfLines={1}>
          {product.title}
        </AppText>
        <AppText style={styles.desc} numberOfLines={2}>
          {product.description}
        </AppText>
        <View style={styles.bottomRow}>
          <AppText style={styles.price}>${product.price}</AppText>
          <AppText style={styles.detail} numberOfLines={1}>
            {product.brand ? product.brand : `${product.stock} in stock`}
          </AppText>
        </View>
      </View>
    </Pressable>
  );
}

export default React.memo(ProductListCard);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.surfaceContainerHighest,
    overflow: 'hidden',
    marginBottom: spacing.md,
    ...softShadow,
  },
  pressed: {
    transform: [{scale: 0.99}],
  },
  banner: {
    width: '100%',
    height: 150,
    backgroundColor: colors.surfaceContainer,
  },
  info: {
    padding: spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tag: {
    ...typography.caption,
    fontFamily: fonts.bold,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  rating: {
    ...typography.labelSm,
    color: colors.secondary,
  },
  title: {
    ...typography.headlineMd,
    fontSize: 17,
    color: colors.onSurface,
    marginTop: 2,
  },
  desc: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xs,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  price: {
    ...typography.headlineMd,
    fontSize: 18,
    color: colors.primaryContainer,
  },
  detail: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
    flexShrink: 1,
    textAlign: 'right',
    marginLeft: spacing.sm,
  },
});
