import React from 'react';
import {View, Image, Pressable, StyleSheet} from 'react-native';
import AppText from '../../common/components/AppText';
import {useNavigation} from '@react-navigation/native';
import GlassCard from '../../common/components/GlassCard';
import FadeInView from '../../common/components/FadeInView';
import SectionHeading from '../../common/components/SectionHeading';
import {colors, radius, spacing, typography, fonts} from '../../common/theme';

// Vertical "Community Feed" — presentational only. HomeScreen loads and enriches
// the posts (author name/avatar from /users, a cosmetic cover image, and a
// synthesized "x hours ago") and passes them in via `data`, so the whole Home
// shows a single loading state rather than one per section.
function formatCount(n) {
  const v = Number(n) || 0;
  return v >= 1000 ? `${(v / 1000).toFixed(1)}k` : `${v}`;
}

export default function CommunityFeedList({data = []}) {
  const navigation = useNavigation();

  return (
    <View style={styles.section}>
      <SectionHeading title="Community Feed" />
      {data.map((post, index) => {
        const likes = post.reactions?.likes ?? post.reactions ?? 0;
        const comments = post.reactions?.dislikes ?? 0;
        return (
          <FadeInView key={post.id} delay={Math.min(index, 8) * 70}>
            <Pressable
              onPress={() =>
                navigation.navigate('PostDetail', {
                  id: post.id,
                  image: post.postImage,
                })
              }>
              <GlassCard style={styles.card}>
                <View style={styles.headerRow}>
                  {post.authorImage ? (
                    <Image
                      source={{uri: post.authorImage}}
                      style={styles.avatar}
                    />
                  ) : (
                    <View style={[styles.avatar, styles.avatarFallback]}>
                      <AppText style={styles.avatarInitial}>
                        {post.authorName.charAt(0)}
                      </AppText>
                    </View>
                  )}
                  <View style={styles.authorInfo}>
                    <AppText style={styles.authorName}>
                      {post.authorName}
                    </AppText>
                    <AppText style={styles.timeAgo}>{post.timeAgo}</AppText>
                  </View>
                  <AppText style={styles.menu}>⋯</AppText>
                </View>

                <AppText style={styles.title}>{post.title}</AppText>
                <AppText style={styles.body} numberOfLines={3}>
                  {post.body}
                </AppText>

                {post.postImage ? (
                  <Image
                    source={{uri: post.postImage}}
                    style={styles.postImage}
                  />
                ) : null}

                <View style={styles.reactionRow}>
                  <View style={styles.reaction}>
                    <AppText style={styles.reactionIcon}>♡</AppText>
                    <AppText style={styles.reactionText}>
                      {formatCount(likes)}
                    </AppText>
                  </View>
                  <View style={styles.reaction}>
                    <AppText style={styles.reactionIcon}>💬</AppText>
                    <AppText style={styles.reactionText}>
                      {formatCount(comments)}
                    </AppText>
                  </View>
                  <View style={styles.spacer} />
                  <AppText style={styles.reactionIcon}>↗</AppText>
                </View>
              </GlassCard>
            </Pressable>
          </FadeInView>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.xl,
  },
  card: {
    marginBottom: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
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
    backgroundColor: colors.primaryContainerTint,
  },
  avatarInitial: {
    ...typography.labelSm,
    fontSize: 16,
    color: colors.primaryContainer,
    fontFamily: fonts.bold,
  },
  authorInfo: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  authorName: {
    ...typography.bodyLg,
    fontFamily: fonts.bold,
    color: colors.onSurface,
  },
  timeAgo: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
    marginTop: 1,
  },
  menu: {
    fontSize: 20,
    color: colors.onSurfaceVariant,
    paddingHorizontal: spacing.xs,
  },
  title: {
    ...typography.bodyLg,
    fontFamily: fonts.bold,
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  body: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  postImage: {
    width: '100%',
    height: 190,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceContainer,
    marginTop: spacing.md,
  },
  reactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceContainerHighest,
  },
  reaction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  reactionIcon: {
    fontSize: 16,
    color: colors.onSurfaceVariant,
  },
  reactionText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  spacer: {
    flex: 1,
  },
});
