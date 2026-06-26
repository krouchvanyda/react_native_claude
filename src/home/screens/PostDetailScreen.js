import React, {useState} from 'react';
import {View, TextInput, ScrollView, Image, Pressable, StyleSheet} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import AppText from '../../common/components/AppText';
import Screen from '../../common/components/Screen';
import AppHeader, {HeaderIconButton, HeaderBackButton} from '../../common/components/AppHeader';
import GlassCard from '../../common/components/GlassCard';
import apiClient from '../../common/api/apiClient';
import useFetch from '../../common/hooks/useFetch';
import {LoadingState, ErrorState} from '../../common/components/StateViews';
import {selectUser} from '../../auth/authSlice';
import {addComment, selectAddedComments} from '../commentsSlice';
import {colors, radius, spacing, typography, fonts} from '../../common/theme';

// Post detail — GET /posts/{id} for the post and GET /posts/{id}/comments for
// its comments. UNLIKE the cosmetic product "reviews", this IS a real DummyJSON
// relationship: these comments genuinely belong to this post.
const NAMES = [
  'Alex Rivera', 'Liam Chen', 'Maya Patel', 'Noah Kim', 'Sofia Diaz',
  'Ethan Brooks', 'Aria Novak', 'Lucas Reed', 'Emma Stone', 'Olivia Wu',
];
const authorFor = id => {
  const name = NAMES[(id || 0) % NAMES.length];
  return {name, initial: name.charAt(0)};
};

export default function PostDetailScreen({route, navigation}) {
  // `image` is the cosmetic cover passed from the Community Feed (posts carry no
  // real media field), so we only show it when the feed handed one over.
  const {id, image} = route.params;
  const [following, setFollowing] = useState(false);
  const [draft, setDraft] = useState('');

  const {data: post, loading, error, refetch} = useFetch(
    () => apiClient.get(`/posts/${id}`).then(r => r.data),
    [id],
  );
  const {data: comments} = useFetch(
    () => apiClient.get(`/posts/${id}/comments`).then(r => r.data.comments),
    [id],
  );

  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  // Added comments live in Redux (keyed by postId) so they survive navigating
  // away and back — DummyJSON doesn't persist them server-side.
  const added = useSelector(selectAddedComments(id));
  const [posting, setPosting] = useState(false);

  // Locally-added comments sit on top of the fetched ones.
  const allComments = [...added, ...(comments || [])];

  const submitComment = async () => {
    const text = draft.trim();
    if (!text || posting) {
      return;
    }
    setPosting(true);
    try {
      // DummyJSON accepts POST /comments/add and echoes the created comment
      // back (it isn't persisted server-side), so we keep it in Redux.
      const res = await apiClient.post('/comments/add', {
        body: text,
        postId: id,
        userId: user?.id || 1,
      });
      const c = res.data || {};
      dispatch(
        addComment({
          postId: id,
          comment: {
            ...c,
            id: c.id ?? `local-${Date.now()}`,
            body: text,
            likes: 0,
            user: {
              username: user?.username || c.user?.username || 'you',
              fullName: user
                ? `${user.firstName}${user.lastName ? ` ${user.lastName}` : ''}`
                : c.user?.fullName || 'You',
            },
          },
        }),
      );
      setDraft('');
    } catch (e) {
      // Keep the draft so the user can retry on failure.
    } finally {
      setPosting(false);
    }
  };

  const header = (
    <AppHeader
      title=""
      left={<HeaderBackButton onPress={() => navigation.goBack()} />}
    />
  );

  if (loading) {
    return (
      <Screen padded={false}>
        {header}
        <LoadingState label="Loading post…" />
      </Screen>
    );
  }
  if (error || !post) {
    return (
      <Screen padded={false}>
        {header}
        <ErrorState message={error || 'Post not found.'} onRetry={refetch} />
      </Screen>
    );
  }

  const author = authorFor(post.userId);
  const likes = post.reactions?.likes ?? 0;

  return (
    <Screen padded={false}>
      {header}
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.tags}>
          {(post.tags || []).map(tag => (
            <View key={tag} style={styles.tag}>
              <AppText style={styles.tagText}>{tag.toUpperCase()}</AppText>
            </View>
          ))}
        </View>

        <AppText style={styles.title}>{post.title}</AppText>

        <View style={styles.authorRow}>
          <View style={styles.avatar}>
            <AppText style={styles.avatarInitial}>{author.initial}</AppText>
          </View>
          <View style={styles.authorInfo}>
            <AppText style={styles.authorName}>{author.name}</AppText>
            <AppText style={styles.authorMeta}>{post.views ?? 0} views</AppText>
          </View>
          <AppText
            style={[styles.follow, following && styles.followingPill]}
            onPress={() => setFollowing(f => !f)}>
            {following ? 'Following' : 'Follow'}
          </AppText>
        </View>

        <AppText style={styles.body}>{post.body}</AppText>

        {image ? (
          <Image source={{uri: image}} style={styles.postImage} />
        ) : null}

        <View style={styles.reactionRow}>
          <AppText style={styles.reaction}>♥ {likes}</AppText>
          <AppText style={styles.reaction}>💬 {allComments.length}</AppText>
          <AppText style={styles.reaction}>👁 {post.views ?? 0}</AppText>
          <AppText style={styles.reaction}>↗</AppText>
        </View>

        <AppText style={styles.sectionTitle}>Comments</AppText>

        <View style={styles.addRow}>
          <TextInput
            style={styles.addInput}
            value={draft}
            onChangeText={setDraft}
            placeholder="Add a comment…"
            placeholderTextColor={colors.outline}
            returnKeyType="send"
            onSubmitEditing={submitComment}
          />
          <Pressable onPress={submitComment} hitSlop={8} disabled={posting}>
            <AppText style={[styles.send, posting && styles.sendDisabled]}>
              ➤
            </AppText>
          </Pressable>
        </View>

        {allComments.map(c => (
          <GlassCard key={c.id} style={styles.commentCard}>
            <View style={styles.commentHead}>
              <View style={styles.commentAvatar}>
                <AppText style={styles.commentInitial}>
                  {(c.user?.username || '?').charAt(0).toUpperCase()}
                </AppText>
              </View>
              <AppText style={styles.commentName}>
                {c.user?.fullName || c.user?.username || 'User'}
              </AppText>
            </View>
            <AppText style={styles.commentBody}>{c.body}</AppText>
            <AppText style={styles.commentMeta}>♥ {c.likes ?? 0} · Reply</AppText>
          </GlassCard>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {paddingHorizontal: spacing.marginMobile, paddingBottom: spacing.xl},
  tags: {flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginTop: spacing.sm},
  tag: {backgroundColor: colors.primaryContainerTint, borderRadius: 6, paddingHorizontal: spacing.sm, paddingVertical: 3},
  tagText: {...typography.caption, color: colors.primaryContainer, fontFamily: fonts.bold, letterSpacing: 0.4},
  title: {...typography.displayLgMobile, color: colors.onSurface, marginTop: spacing.md},
  authorRow: {flexDirection: 'row', alignItems: 'center', marginTop: spacing.md},
  avatar: {width: 44, height: 44, borderRadius: radius.full, backgroundColor: colors.primaryContainerTint, alignItems: 'center', justifyContent: 'center'},
  avatarInitial: {...typography.labelSm, fontSize: 17, color: colors.primaryContainer, fontFamily: fonts.bold},
  authorInfo: {flex: 1, marginLeft: spacing.sm},
  authorName: {...typography.labelSm, fontSize: 14, color: colors.onSurface},
  authorMeta: {...typography.caption, color: colors.onSurfaceVariant},
  follow: {
    ...typography.labelSm,
    color: colors.onPrimary,
    backgroundColor: colors.primaryContainer,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    overflow: 'hidden',
  },
  followingPill: {backgroundColor: colors.outline},
  body: {...typography.bodyLg, color: colors.onSurfaceVariant, marginTop: spacing.md},
  postImage: {
    width: '100%',
    height: 220,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceContainer,
    marginTop: spacing.md,
  },
  reactionRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.md,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.surfaceContainerHighest,
  },
  reaction: {...typography.labelSm, color: colors.onSurfaceVariant},
  sectionTitle: {...typography.headlineMd, color: colors.onSurface, marginTop: spacing.lg, marginBottom: spacing.sm},
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  addInput: {flex: 1, paddingVertical: 12, ...typography.bodyMd, color: colors.onSurface},
  send: {fontSize: 16, color: colors.primaryContainer, paddingLeft: spacing.sm},
  sendDisabled: {opacity: 0.4},
  commentCard: {marginBottom: spacing.sm},
  commentHead: {flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xs},
  commentAvatar: {width: 28, height: 28, borderRadius: 14, backgroundColor: colors.secondaryContainerTint, alignItems: 'center', justifyContent: 'center'},
  commentInitial: {...typography.caption, color: colors.secondary, fontFamily: fonts.bold},
  commentName: {...typography.labelSm, color: colors.onSurface, marginLeft: spacing.sm},
  commentBody: {...typography.bodyMd, color: colors.onSurfaceVariant},
  commentMeta: {...typography.caption, color: colors.onSurfaceVariant, marginTop: spacing.xs},
});
