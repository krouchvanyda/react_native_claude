import React, {useState, useMemo, useCallback} from 'react';
import {
  View,
  Image,
  Pressable,
  ScrollView,
  FlatList,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import AppText from '../../common/components/AppText';
import Screen from '../../common/components/Screen';
import AppHeader, {HeaderIconButton} from '../../common/components/AppHeader';
import SearchPill from '../../common/components/SearchPill';
import SectionHeading from '../../common/components/SectionHeading';
import apiClient from '../../common/api/apiClient';
import usePaginatedList from '../../common/hooks/usePaginatedList';
import {LoadingState, ErrorState} from '../../common/components/StateViews';
import LoadingDots from '../../common/components/LoadingDots';
import {colors, radius, spacing, typography, softShadow, fonts} from '../../common/theme';

// Recipe browse / discovery — GET /recipes. Meal-type chips filter locally; the
// first match becomes the "Trending Now" hero.
const CHIPS = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert'];

// Fixed row height (image 72 + 8*2 padding + 1*2 border + 16 margin) so the
// list can skip per-item measurement via getItemLayout.
const ITEM_HEIGHT = 106;

export default function RecipeListScreen({navigation}) {
  const [chip, setChip] = useState('All');
  const [query, setQuery] = useState('');

  const {
    data,
    loading,
    refreshing,
    loadingMore,
    error,
    loadMore,
    refresh,
    retry,
  } = usePaginatedList(
    (skip, limit) =>
      apiClient
        .get('/recipes', {params: {limit, skip}})
        .then(r => ({items: r.data.recipes, total: r.data.total})),
    [],
    15,
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.filter(r => {
      const matchesChip =
        chip === 'All' ||
        (r.mealType || []).some(m => m.toLowerCase() === chip.toLowerCase());
      const matchesQuery =
        !q ||
        r.name.toLowerCase().includes(q) ||
        (r.cuisine || '').toLowerCase().includes(q);
      return matchesChip && matchesQuery;
    });
  }, [data, chip, query]);

  const openRecipe = useCallback(
    item => navigation.navigate('RecipeDetail', {id: item.id, title: item.name}),
    [navigation],
  );
  const renderItem = useCallback(
    ({item}) => <RecipeRow item={item} onPress={openRecipe} />,
    [openRecipe],
  );

  const hero = filtered[0];
  const rest = filtered.slice(1);

  // Memoized header so scroll/pagination updates don't rebuild the hero image
  // and chip bar each time.
  const listHeader = useMemo(
    () => (
      <View>
        <SearchPill
          value={query}
          onChangeText={setQuery}
          placeholder="Search recipes, cuisines…"
          style={styles.search}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}>
          {CHIPS.map(c => {
            const active = c === chip;
            return (
              <Pressable
                key={c}
                onPress={() => setChip(c)}
                style={[styles.chip, active && styles.chipActive]}>
                <AppText style={[styles.chipText, active && styles.chipTextActive]}>
                  {c}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>

        {hero ? (
          <Pressable
            onPress={() =>
              navigation.navigate('RecipeDetail', {id: hero.id, title: hero.name})
            }
            style={styles.hero}>
            <Image source={{uri: hero.image}} style={styles.heroImage} />
            <View style={styles.heroOverlay}>
              <View style={styles.trendingBadge}>
                <AppText style={styles.trendingText}>TRENDING NOW</AppText>
              </View>
              <AppText style={styles.heroTitle}>{hero.name}</AppText>
              <AppText style={styles.heroMeta}>
                🍽 {hero.cuisine} · ⏱ {hero.prepTimeMinutes + hero.cookTimeMinutes} mins
              </AppText>
            </View>
          </Pressable>
        ) : null}

        <SectionHeading
          title="Popular Recipes"
          actionLabel="View All"
          onAction={() => {}}
          style={styles.popularHeading}
        />
      </View>
    ),
    [query, chip, hero, navigation],
  );

  if (loading) {
    return (
      <Screen padded={false}>
        <Header navigation={navigation} />
        <LoadingState label="Loading recipes…" />
      </Screen>
    );
  }
  if (error && data.length === 0) {
    return (
      <Screen padded={false}>
        <Header navigation={navigation} />
        <ErrorState message={error} onRetry={retry} />
      </Screen>
    );
  }

  return (
    <Screen padded={false}>
      <Header navigation={navigation} />
      <FlatList
        data={rest}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            colors={[colors.primaryContainer]}
            tintColor={colors.primaryContainer}
          />
        }
        ListFooterComponent={
          loadingMore ? (
            <LoadingDots size={9} style={styles.footerSpinner} />
          ) : null
        }
        ListHeaderComponent={listHeader}
        renderItem={renderItem}
        getItemLayout={(d, index) => ({
          length: ITEM_HEIGHT,
          offset: ITEM_HEIGHT * index,
          index,
        })}
        initialNumToRender={5}
        maxToRenderPerBatch={6}
        windowSize={7}
        updateCellsBatchingPeriod={50}
        removeClippedSubviews
      />
    </Screen>
  );
}

function Header() {
  return <AppHeader title="Recipes" />;
}

// Memoized row so the growing paginated list only re-renders changed items.
const RecipeRow = React.memo(function RecipeRow({item, onPress}) {
  return (
    <Pressable
      onPress={() => onPress(item)}
      style={({pressed}) => [styles.row, pressed && styles.pressed]}>
      <Image source={{uri: item.image}} style={styles.rowImage} />
      <View style={styles.rowInfo}>
        <AppText style={styles.rowName} numberOfLines={1}>
          {item.name}
        </AppText>
        <AppText style={styles.rowMeta} numberOfLines={1}>
          {item.cuisine} · {item.difficulty}
        </AppText>
        <View style={styles.rowStats}>
          <AppText style={styles.rating}>★ {item.rating}</AppText>
          <AppText style={styles.time}>
            ⏱ {item.prepTimeMinutes + item.cookTimeMinutes} min
          </AppText>
        </View>
      </View>
      <AppText style={styles.bookmark}>🔖</AppText>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: spacing.marginMobile,
    paddingBottom: spacing.xl,
  },
  footerSpinner: {
    alignSelf: 'center',
    paddingVertical: spacing.lg,
  },
  search: {
    marginBottom: spacing.md,
  },
  chips: {
    gap: spacing.sm,
    paddingBottom: spacing.md,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999,
    backgroundColor: colors.surfaceContainerLow,
  },
  chipActive: {
    backgroundColor: colors.primaryContainer,
  },
  chipText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  chipTextActive: {
    color: colors.onPrimary,
  },
  hero: {
    borderRadius: radius.xl,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    backgroundColor: colors.surfaceContainer,
  },
  heroImage: {
    width: '100%',
    height: 180,
  },
  heroOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: spacing.md,
    backgroundColor: 'rgba(17,28,45,0.45)',
  },
  trendingBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.secondary,
    borderRadius: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    marginBottom: spacing.xs,
  },
  trendingText: {
    color: colors.onSecondary,
    fontSize: 10,
    fontFamily: fonts.bold,
    letterSpacing: 0.5,
  },
  heroTitle: {
    ...typography.headlineMd,
    fontSize: 22,
    color: '#ffffff',
  },
  heroMeta: {
    ...typography.bodyMd,
    color: '#e9e9f5',
    marginTop: 2,
    textTransform: 'capitalize',
  },
  popularHeading: {
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.surfaceContainerHighest,
    padding: spacing.sm,
    marginBottom: spacing.md,
    ...softShadow,
  },
  pressed: {
    transform: [{scale: 0.98}],
  },
  rowImage: {
    width: 72,
    height: 72,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceContainer,
  },
  rowInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  rowName: {
    ...typography.labelSm,
    fontSize: 15,
    color: colors.onSurface,
  },
  rowMeta: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textTransform: 'capitalize',
    marginTop: 2,
  },
  rowStats: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  rating: {
    ...typography.caption,
    color: colors.secondary,
  },
  time: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
  },
  bookmark: {
    fontSize: 16,
    paddingHorizontal: spacing.sm,
  },
});
