import React, {useState} from 'react';
import {
  View,
  Pressable,
  FlatList,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import AppText from '../../common/components/AppText';
import Screen from '../../common/components/Screen';
import AppHeader from '../../common/components/AppHeader';
import SearchPill from '../../common/components/SearchPill';
import SectionHeading from '../../common/components/SectionHeading';
import PrimaryButton from '../../common/components/PrimaryButton';
import apiClient from '../../common/api/apiClient';
import useFetch from '../../common/hooks/useFetch';
import {LoadingState, ErrorState} from '../../common/components/StateViews';
import {colors, radius, spacing, typography, softShadow, fonts} from '../../common/theme';

// Maps category slugs -> {emoji, tint} for the circular icon tiles. Unknown
// slugs fall back to a rotating pastel + shopping-bag glyph.
const CATEGORY_STYLE = {
  beauty: {icon: '💄', tint: '#ffe1ef'},
  fragrances: {icon: '🌸', tint: '#e7eeff'},
  furniture: {icon: '🛋️', tint: '#d9f5ee'},
  groceries: {icon: '🛒', tint: '#e2dfff'},
  'home-decoration': {icon: '🏡', tint: '#ffe9d6'},
  'kitchen-accessories': {icon: '🍳', tint: '#ffe1ef'},
  laptops: {icon: '💻', tint: '#dfe0ff'},
  'mens-shirts': {icon: '👔', tint: '#e7eeff'},
  'mens-shoes': {icon: '👞', tint: '#ffe9d6'},
  'mens-watches': {icon: '⌚', tint: '#e2dfff'},
  'mobile-accessories': {icon: '🎧', tint: '#d9f5ee'},
  motorcycle: {icon: '🏍️', tint: '#ffe1ef'},
  'skin-care': {icon: '🧴', tint: '#ffd9ec'},
  smartphones: {icon: '📱', tint: '#dfe0ff'},
  'sports-accessories': {icon: '🏀', tint: '#ffe9d6'},
  sunglasses: {icon: '🕶️', tint: '#e7eeff'},
  tablets: {icon: '📲', tint: '#d9f5ee'},
  tops: {icon: '👚', tint: '#ffe1ef'},
  vehicle: {icon: '🚗', tint: '#e2dfff'},
  'womens-bags': {icon: '👜', tint: '#ffd9ec'},
  'womens-dresses': {icon: '👗', tint: '#ffe1ef'},
  'womens-jewellery': {icon: '💍', tint: '#e7eeff'},
  'womens-shoes': {icon: '👠', tint: '#ffe9d6'},
  'womens-watches': {icon: '⌚', tint: '#dfe0ff'},
};
const FALLBACK_TINTS = ['#e7eeff', '#ffe1ef', '#d9f5ee', '#e2dfff', '#ffe9d6'];

function normalizeCategory(c) {
  if (typeof c === 'string') {
    return {slug: c, name: c};
  }
  return {slug: c.slug || c.name, name: c.name || c.slug};
}

const PROMOS = [
  {
    key: 'furniture',
    title: 'Living Room Luxe',
    blurb: 'Curated furniture sets for modern minimalist homes.',
    cta: 'Shop Furniture',
    category: 'furniture',
    tint: '#e2dfff',
  },
  {
    key: 'beauty',
    title: 'Summer Glow',
    blurb: 'Essentials for radiance, from beauty to skincare.',
    cta: 'Shop Beauty',
    category: 'beauty',
    tint: '#ffd9ec',
  },
];

export default function CategoryListScreen({navigation}) {
  const [query, setQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const {data, loading, error, refetch} = useFetch(
    () =>
      apiClient
        .get('/products/categories')
        .then(r => r.data.map(normalizeCategory)),
    [],
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const submitSearch = () => {
    const q = query.trim();
    if (q.length) {
      navigation.navigate('SearchResults', {query: q});
    }
  };

  const openCategory = item =>
    navigation.navigate('SearchResults', {category: item.slug, title: item.name});

  return (
    <Screen padded={false}>
      <AppHeader title="Shop" />
      {loading ? (
        <LoadingState label="Loading categories…" />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : (
        <FlatList
          data={data}
          keyExtractor={item => item.slug}
          numColumns={2}
          columnWrapperStyle={styles.column}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[colors.primaryContainer]}
              tintColor={colors.primaryContainer}
            />
          }
          ListHeaderComponent={
            <View>
              <SearchPill
                value={query}
                onChangeText={setQuery}
                onSubmit={submitSearch}
                placeholder="Search for products, brands…"
                style={styles.search}
              />

              {/* Hero banner */}
              <View style={styles.hero}>
                <View style={styles.heroBadge}>
                  <AppText style={styles.heroBadgeText}>SEASONAL</AppText>
                </View>
                <AppText style={styles.heroTitle}>New Arrivals:{'\n'}The Ethereal Collection</AppText>
                <Pressable
                  onPress={() => navigation.navigate('SearchResults', {category: 'womens-dresses', title: 'New Arrivals'})}
                  style={({pressed}) => [styles.heroBtn, pressed && styles.pressed]}>
                  <AppText style={styles.heroBtnText}>Discover More →</AppText>
                </Pressable>
              </View>

              <SectionHeading title="Explore Categories" style={styles.sectionHeading} />
            </View>
          }
          renderItem={({item, index}) => {
            const style =
              CATEGORY_STYLE[item.slug] || {
                icon: '🛍️',
                tint: FALLBACK_TINTS[index % FALLBACK_TINTS.length],
              };
            return (
              <View style={styles.tileWrap}>
                <Pressable
                  onPress={() => openCategory(item)}
                  style={({pressed}) => [styles.catTile, pressed && styles.pressed]}>
                  <View style={[styles.catIcon, {backgroundColor: style.tint}]}>
                    <AppText style={styles.catGlyph}>{style.icon}</AppText>
                  </View>
                  <AppText style={styles.catLabel} numberOfLines={1}>
                    {item.name}
                  </AppText>
                </Pressable>
              </View>
            );
          }}
          ListFooterComponent={
            <View style={styles.promos}>
              {PROMOS.map(promo => (
                <Pressable
                  key={promo.key}
                  onPress={() =>
                    navigation.navigate('SearchResults', {
                      category: promo.category,
                      title: promo.title,
                    })
                  }
                  style={({pressed}) => [styles.promoCard, pressed && styles.pressed]}>
                  <View style={styles.promoInfo}>
                    <AppText style={styles.promoTitle}>{promo.title}</AppText>
                    <AppText style={styles.promoBlurb}>{promo.blurb}</AppText>
                    <AppText style={styles.promoCta}>{promo.cta} →</AppText>
                  </View>
                  <View style={[styles.promoThumb, {backgroundColor: promo.tint}]} />
                </Pressable>
              ))}
            </View>
          }
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: spacing.marginMobile,
    paddingBottom: spacing.xl,
  },
  search: {
    marginBottom: spacing.lg,
  },
  pressed: {
    transform: [{scale: 0.97}],
    opacity: 0.92,
  },
  hero: {
    backgroundColor: colors.inverseSurface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    overflow: 'hidden',
    minHeight: 170,
    justifyContent: 'center',
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryContainer,
    borderRadius: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    marginBottom: spacing.sm,
  },
  heroBadgeText: {
    color: colors.onPrimary,
    fontSize: 10,
    fontFamily: fonts.bold,
    letterSpacing: 0.6,
  },
  heroTitle: {
    ...typography.displayLgMobile,
    color: colors.inverseOnSurface,
    marginBottom: spacing.md,
  },
  heroBtn: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryContainer,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
  heroBtnText: {
    color: colors.onPrimary,
    ...typography.labelSm,
    fontSize: 13,
  },
  sectionHeading: {
    marginBottom: spacing.md,
  },
  column: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  tileWrap: {
    flex: 1,
  },
  catTile: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.surfaceContainerHighest,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    ...softShadow,
  },
  catIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  catGlyph: {
    fontSize: 24,
  },
  catLabel: {
    ...typography.labelSm,
    fontSize: 13,
    color: colors.onSurface,
    textTransform: 'capitalize',
  },
  promos: {
    marginTop: spacing.md,
    gap: spacing.md,
  },
  promoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.surfaceContainerHighest,
    padding: spacing.md,
    ...softShadow,
  },
  promoInfo: {
    flex: 1,
    paddingRight: spacing.md,
  },
  promoTitle: {
    ...typography.headlineMd,
    fontSize: 17,
    color: colors.onSurface,
  },
  promoBlurb: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  promoCta: {
    ...typography.labelSm,
    color: colors.secondary,
    marginTop: spacing.sm,
  },
  promoThumb: {
    width: 84,
    height: 84,
    borderRadius: radius.md,
  },
});
