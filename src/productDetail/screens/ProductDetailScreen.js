import React, {useState} from 'react';
import {
  View,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
  Dimensions,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import AppText from '../../common/components/AppText';
import {useDispatch} from 'react-redux';
import Screen from '../../common/components/Screen';
import useStatusBarStyle from '../../common/hooks/useStatusBarStyle';
import AppHeader, {HeaderIconButton, HeaderBackButton} from '../../common/components/AppHeader';
import PrimaryButton from '../../common/components/PrimaryButton';
import apiClient from '../../common/api/apiClient';
import useFetch from '../../common/hooks/useFetch';
import {LoadingState, ErrorState} from '../../common/components/StateViews';
import ReviewsList from '../components/ReviewsList';
import {addToCart} from '../../cart/cartSlice';
import {colors, radius, spacing, typography, fonts} from '../../common/theme';

const {width} = Dimensions.get('window');

// Product detail — GET /products/{id}. Image w/ category badge, price block,
// 2x2 info grid, (cosmetic) reviews, and a sticky Add-to-Cart bar.
export default function ProductDetailScreen({route, navigation}) {
  const {id} = route.params;
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);

  const {data: product, loading, error, refetch} = useFetch(
    () => apiClient.get(`/products/${id}`).then(r => r.data),
    [id],
  );

  const header = (
    <AppHeader
      title=""
      left={<HeaderBackButton onPress={() => navigation.goBack()} />}
      right={
        <>
          <HeaderIconButton glyph="♡" onPress={() => {}} />
          <HeaderIconButton glyph="↗" onPress={() => {}} />
        </>
      }
    />
  );

  if (loading) {
    return (
      <Screen padded={false}>
        {header}
        <LoadingState label="Loading product…" />
      </Screen>
    );
  }
  if (error || !product) {
    return (
      <Screen padded={false}>
        {header}
        <ErrorState message={error || 'Product not found.'} onRetry={refetch} />
      </Screen>
    );
  }

  const images = product.images?.length ? product.images : [product.thumbnail];
  const original =
    product.discountPercentage > 0
      ? product.price / (1 - product.discountPercentage / 100)
      : null;

  const onAdd = () => {
    dispatch(addToCart(product, 1));
    setAdded(true);
  };

  return (
    <Screen padded={false} edges={['left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}>
        <View style={styles.heroWrap}>
          <Image source={{uri: images[activeImage]}} style={styles.hero} />
          <View style={styles.categoryBadge}>
            <AppText style={styles.categoryBadgeText}>{product.category}</AppText>
          </View>
        </View>

        {images.length > 1 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.thumbRow}>
            {images.map((uri, i) => (
              <Pressable key={uri + i} onPress={() => setActiveImage(i)}>
                <Image
                  source={{uri}}
                  style={[styles.thumb, activeImage === i && styles.thumbActive]}
                />
              </Pressable>
            ))}
          </ScrollView>
        ) : null}

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <AppText style={styles.title}>{product.title}</AppText>
            <View style={styles.ratingPill}>
              <AppText style={styles.ratingText}>★ {product.rating?.toFixed(2)}</AppText>
            </View>
          </View>
          <AppText style={styles.subtitle}>
            By <AppText style={styles.brand}>{product.brand || product.category}</AppText>
            {product.availabilityStatus ? (
              <AppText style={styles.availability}> · {product.availabilityStatus}</AppText>
            ) : null}
          </AppText>

          <View style={styles.priceRow}>
            <AppText style={styles.price}>${product.price}</AppText>
            {original ? (
              <AppText style={styles.original}>${original.toFixed(2)}</AppText>
            ) : null}
            {product.discountPercentage ? (
              <View style={styles.discountPill}>
                <AppText style={styles.discountText}>
                  {product.discountPercentage.toFixed(2)}% OFF
                </AppText>
              </View>
            ) : null}
          </View>

          <AppText style={styles.sectionTitle}>Description</AppText>
          <AppText style={styles.descText}>{product.description}</AppText>

          {/* 2x2 info grid */}
          <View style={styles.grid}>
            <InfoTile
              icon="🛡️"
              label="Warranty"
              value={product.warrantyInformation || '1 year'}
            />
            <InfoTile
              icon="🚚"
              label="Shipping"
              value={product.shippingInformation || 'Standard'}
            />
            <InfoTile
              icon="↩️"
              label="Returns"
              value={product.returnPolicy || 'No returns'}
            />
            <InfoTile
              icon="📦"
              label="Stock"
              value={`${product.stock} items left`}
            />
          </View>

          <ReviewsList />
        </View>
      </ScrollView>

      {/* Floating app bar over the edge-to-edge image */}
      <View
        pointerEvents="box-none"
        style={[styles.floatingHeader, {paddingTop: insets.top}]}>
        {header}
      </View>

      {/* Sticky bottom bar */}
      <View style={[styles.bottomBar, {paddingBottom: insets.bottom + spacing.md}]}>
        <View style={styles.totalCol}>
          <AppText style={styles.totalLabel}>Total Price</AppText>
          <AppText style={styles.totalValue}>${product.price}</AppText>
        </View>
        <PrimaryButton
          title={added ? '✓ Added' : '🛒  Add to Cart'}
          onPress={onAdd}
          style={styles.addBtn}
        />
      </View>
    </Screen>
  );
}

function InfoTile({icon, label, value}) {
  return (
    <View style={styles.tile}>
      <AppText style={styles.tileIcon}>{icon}</AppText>
      <AppText style={styles.tileLabel}>{label}</AppText>
      <AppText style={styles.tileValue} numberOfLines={2}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: 110,
  },
  floatingHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  heroWrap: {
    position: 'relative',
  },
  hero: {
    width,
    height: width * 0.95,
    backgroundColor: colors.surfaceContainer,
  },
  categoryBadge: {
    position: 'absolute',
    left: spacing.marginMobile,
    bottom: spacing.md,
    backgroundColor: colors.primaryContainer,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  categoryBadgeText: {
    color: colors.onPrimary,
    ...typography.labelSm,
    textTransform: 'capitalize',
  },
  thumbRow: {
    paddingHorizontal: spacing.marginMobile,
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceContainer,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  thumbActive: {
    borderColor: colors.primaryContainer,
  },
  body: {
    paddingHorizontal: spacing.marginMobile,
    paddingTop: spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  title: {
    ...typography.displayLgMobile,
    fontSize: 24,
    color: colors.onSurface,
    flex: 1,
  },
  ratingPill: {
    backgroundColor: colors.primaryContainerTint,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  ratingText: {
    ...typography.labelSm,
    color: colors.primaryContainer,
  },
  subtitle: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xs,
  },
  brand: {
    color: colors.secondary,
    fontFamily: fonts.semibold,
  },
  availability: {
    color: colors.onSurfaceVariant,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  price: {
    ...typography.displayLgMobile,
    fontSize: 26,
    color: colors.primaryContainer,
  },
  original: {
    ...typography.bodyLg,
    color: colors.outline,
    textDecorationLine: 'line-through',
  },
  discountPill: {
    backgroundColor: colors.secondaryContainerTint,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  discountText: {
    ...typography.caption,
    color: colors.secondary,
    fontFamily: fonts.bold,
  },
  sectionTitle: {
    ...typography.headlineMd,
    fontSize: 18,
    color: colors.onSurface,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  descText: {
    ...typography.bodyLg,
    color: colors.onSurfaceVariant,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  tile: {
    width: (width - spacing.marginMobile * 2 - spacing.md) / 2,
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  tileIcon: {
    fontSize: 18,
    marginBottom: spacing.xs,
  },
  tileLabel: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
  },
  tileValue: {
    ...typography.labelSm,
    color: colors.onSurface,
    marginTop: 2,
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.marginMobile,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    backgroundColor: colors.surfaceContainerLowest,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainerHighest,
    gap: spacing.md,
  },
  totalCol: {
    minWidth: 90,
  },
  totalLabel: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
  },
  totalValue: {
    ...typography.headlineMd,
    color: colors.primaryContainer,
  },
  addBtn: {
    flex: 1,
  },
});
