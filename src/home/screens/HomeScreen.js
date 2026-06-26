import React from 'react';
import {ScrollView, StyleSheet, View, Image} from 'react-native';
import AppText from '../../common/components/AppText';
import {useSelector} from 'react-redux';
import Screen from '../../common/components/Screen';
import AppHeader from '../../common/components/AppHeader';
import SearchPill from '../../common/components/SearchPill';
import apiClient from '../../common/api/apiClient';
import useFetch from '../../common/hooks/useFetch';
import {LoadingState, ErrorState} from '../../common/components/StateViews';
import TrendingProductsRail from '../components/TrendingProductsRail';
import CommunityFeedList from '../components/CommunityFeedList';
import {selectUser} from '../../auth/authSlice';
import {colors, radius, spacing, typography, fonts} from '../../common/theme';

// Local time-of-day greeting (cosmetic — no data dependency).
function greetingForNow() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

// Synthesized post timestamps (posts have no timestamp field) — cosmetic only.
const RELATIVE_TIMES = [
  '2 hours ago', '5 hours ago', '8 hours ago', '1 day ago',
  '2 days ago', '3 days ago', '4 days ago', '1 week ago',
];

// Home owns BOTH section fetches so the screen shows a single loading state:
// Trending Products loads first, then the Community Feed (posts enriched with
// real /users authors + a cosmetic cover image). The two sections are then
// rendered presentationally from the combined result.
export default function HomeScreen({navigation}) {
  const user = useSelector(selectUser);

  const {data, loading, error, refetch} = useFetch(async () => {
    // 1) Trending products first.
    const trending = await apiClient
      .get('/products', {params: {limit: 10}})
      .then(r => r.data.products);

    // 2) Then the Community Feed (+ author/avatar/cover enrichment).
    const [posts, users, products] = await Promise.all([
      apiClient.get('/posts', {params: {limit: 12}}).then(r => r.data.posts),
      apiClient
        .get('/users', {params: {limit: 0, select: 'firstName,lastName,image'}})
        .then(r => r.data.users),
      apiClient
        .get('/products', {params: {limit: 30, select: 'thumbnail'}})
        .then(r => r.data.products),
    ]);

    const userById = {};
    users.forEach(u => {
      userById[u.id] = u;
    });
    const feed = posts.map((post, index) => {
      const u = userById[post.userId];
      return {
        ...post,
        authorName: u ? `${u.firstName} ${u.lastName}` : 'ShopVibe User',
        authorImage: u?.image,
        timeAgo: RELATIVE_TIMES[index % RELATIVE_TIMES.length],
        // Alternate posts get a cosmetic cover image (NOT a real post↔product link).
        postImage:
          index % 2 === 0 ? products[index % products.length]?.thumbnail : null,
      };
    });

    return {trending, feed};
  }, []);

  return (
    <Screen padded={false}>
      <AppHeader
        content={
          <View style={styles.headerRow}>
            {user?.image ? (
              <Image source={{uri: user.image}} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, styles.avatarFallback]}>
                <AppText style={styles.avatarInitial}>
                  {(user?.firstName || 'S').charAt(0)}
                </AppText>
              </View>
            )}
            <View style={styles.greetingCol}>
              <AppText style={styles.greeting}>{greetingForNow()}</AppText>
              <AppText style={styles.greetingName} numberOfLines={1}>
                {user?.firstName
                  ? `${user.firstName}${
                      user.lastName ? ` ${user.lastName}` : ''
                    }`
                  : 'ShopVibe'}
              </AppText>
            </View>
          </View>
        }
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}>
        <SearchPill
          editable={false}
          placeholder="Search products, posts, people…"
          onPress={() => navigation.navigate('Catalog')}
          style={styles.search}
        />

        {loading ? (
          <LoadingState label="Loading your feed…" style={styles.stateBox} />
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={refetch}
            style={styles.stateBox}
          />
        ) : (
          <>
            <TrendingProductsRail data={data.trending} />
            <CommunityFeedList data={data.feed} />
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.marginMobile,
    paddingBottom: spacing.xl * 2,
  },
  search: {
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  stateBox: {
    height: 360,
  },
  headerRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  greetingCol: {
    marginLeft: spacing.sm,
    flex: 1,
  },
  greeting: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
  },
  greetingName: {
    ...typography.headlineMd,
    fontFamily: fonts.bold,
    color: colors.onSurface,
    letterSpacing: -0.3,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceContainer,
  },
  avatarFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    ...typography.labelSm,
    fontSize: 16,
    color: colors.primaryContainer,
  },
});
