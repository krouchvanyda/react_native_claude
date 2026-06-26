import React, {useState, useCallback} from 'react';
import {
  View,
  Pressable,
  FlatList,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import AppText from '../../common/components/AppText';
import Screen from '../../common/components/Screen';
import AppHeader, {HeaderIconButton, HeaderBackButton} from '../../common/components/AppHeader';
import SearchPill from '../../common/components/SearchPill';
import apiClient from '../../common/api/apiClient';
import usePaginatedList from '../../common/hooks/usePaginatedList';
import ProductGridItem from '../components/ProductGridItem';
import ProductListCard from '../components/ProductListCard';
import LoadingDots from '../../common/components/LoadingDots';
import {
  LoadingState,
  ErrorState,
  EmptyState,
} from '../../common/components/StateViews';
import {colors, radius, spacing, typography} from '../../common/theme';

// Shared product results for BOTH category browse and search, now paginated
// (DummyJSON limit/skip/total) with pull-to-refresh + infinite scroll.
//   { category }  -> GET /products/category/{category}?limit&skip
//   { query }     -> GET /products/search?q=&limit&skip
export default function SearchResultsScreen({route, navigation}) {
  const {category, query: initialQuery, title} = route.params || {};
  const [query, setQuery] = useState(initialQuery || '');
  const [activeQuery, setActiveQuery] = useState(initialQuery || '');
  const usingSearch = activeQuery.trim().length > 0;
  const [layout, setLayout] = useState(usingSearch ? 'list' : 'grid');

  const {
    data,
    total,
    loading,
    refreshing,
    loadingMore,
    error,
    loadMore,
    refresh,
    retry,
  } = usePaginatedList(
    (skip, limit) => {
      if (usingSearch) {
        return apiClient
          .get('/products/search', {params: {q: activeQuery.trim(), limit, skip}})
          .then(r => ({items: r.data.products, total: r.data.total}));
      }
      // No category + no search (e.g. Home's "View All") -> browse all products.
      if (!category) {
        return apiClient
          .get('/products', {params: {limit, skip}})
          .then(r => ({items: r.data.products, total: r.data.total}));
      }
      return apiClient
        .get(`/products/category/${encodeURIComponent(category)}`, {
          params: {limit, skip},
        })
        .then(r => ({items: r.data.products, total: r.data.total}));
    },
    [usingSearch, activeQuery, category],
    20,
  );

  const renderGridItem = useCallback(
    ({item}) => <ProductGridItem product={item} />,
    [],
  );
  const renderListItem = useCallback(
    ({item}) => <ProductListCard product={item} />,
    [],
  );

  const heading = usingSearch ? 'Search Results' : title || category || 'Results';
  const subtitle = usingSearch
    ? `${total} results found for “${activeQuery.trim()}”`
    : `${total} products`;

  const footer = loadingMore ? (
    <LoadingDots size={9} style={styles.footerSpinner} />
  ) : null;

  const refreshControl = (
    <RefreshControl
      refreshing={refreshing}
      onRefresh={refresh}
      colors={[colors.primaryContainer]}
      tintColor={colors.primaryContainer}
    />
  );

  return (
    <Screen padded={false}>
      <AppHeader
        content={
          <View style={styles.headerRow}>
            <HeaderBackButton onPress={() => navigation.goBack()} />
            <View style={styles.headerTitleCol}>
              <AppText style={styles.heading} numberOfLines={1}>
                {heading}
              </AppText>
              <AppText style={styles.subtitle}>{subtitle}</AppText>
            </View>
          </View>
        }
      />

      <SearchPill
        value={query}
        onChangeText={setQuery}
        onSubmit={() => setActiveQuery(query)}
        placeholder="Refine search…"
        style={styles.search}
      />

      <View style={styles.controls}>
        <View style={styles.chips}>
          <FilterChip label="Price ⌄" />
          <FilterChip label="Brand ⌄" />
        </View>
        <View style={styles.toggle}>
          <ToggleBtn glyph="▦" active={layout === 'grid'} onPress={() => setLayout('grid')} />
          <ToggleBtn glyph="≣" active={layout === 'list'} onPress={() => setLayout('list')} />
        </View>
      </View>

      {loading ? (
        <LoadingState label="Finding products…" />
      ) : error && data.length === 0 ? (
        <ErrorState message={error} onRetry={retry} />
      ) : data.length === 0 ? (
        <EmptyState
          title="No products found"
          message="Try a different search term or category."
        />
      ) : layout === 'grid' ? (
        <FlatList
          key="grid"
          data={data}
          keyExtractor={item => String(item.id)}
          numColumns={2}
          columnWrapperStyle={styles.column}
          contentContainerStyle={styles.list}
          renderItem={renderGridItem}
          onEndReached={loadMore}
          onEndReachedThreshold={0.4}
          refreshControl={refreshControl}
          ListFooterComponent={footer}
          initialNumToRender={8}
          maxToRenderPerBatch={10}
          windowSize={11}
          removeClippedSubviews
        />
      ) : (
        <FlatList
          key="list"
          data={data}
          keyExtractor={item => String(item.id)}
          contentContainerStyle={styles.list}
          renderItem={renderListItem}
          onEndReached={loadMore}
          onEndReachedThreshold={0.4}
          refreshControl={refreshControl}
          ListFooterComponent={footer}
          initialNumToRender={6}
          maxToRenderPerBatch={8}
          windowSize={11}
          removeClippedSubviews
        />
      )}
    </Screen>
  );
}

function FilterChip({label}) {
  return (
    <Pressable style={styles.chip}>
      <AppText style={styles.chipText}>{label}</AppText>
    </Pressable>
  );
}

function ToggleBtn({glyph, active, onPress}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.toggleBtn, active && styles.toggleActive]}>
      <AppText style={[styles.toggleGlyph, active && styles.toggleGlyphActive]}>
        {glyph}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitleCol: {
    flex: 1,
    marginLeft: spacing.xs,
  },
  heading: {
    ...typography.headlineMd,
    fontSize: 17,
    lineHeight: 22,
    color: colors.onSurface,
  },
  subtitle: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  search: {
    marginHorizontal: spacing.marginMobile,
    marginTop: spacing.md,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.marginMobile,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  chips: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    backgroundColor: colors.surfaceContainerLowest,
  },
  chipText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  toggle: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radius.md,
    padding: 3,
    gap: 2,
  },
  toggleBtn: {
    width: 32,
    height: 28,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleActive: {
    backgroundColor: colors.surfaceContainerLowest,
  },
  toggleGlyph: {
    fontSize: 16,
    color: colors.onSurfaceVariant,
  },
  toggleGlyphActive: {
    color: colors.primaryContainer,
  },
  list: {
    paddingHorizontal: spacing.marginMobile,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xl,
  },
  column: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  footerSpinner: {
    alignSelf: 'center',
    paddingVertical: spacing.lg,
  },
});
