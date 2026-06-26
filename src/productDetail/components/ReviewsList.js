import React from 'react';
import {View, StyleSheet} from 'react-native';
import AppText from '../../common/components/AppText';
import apiClient from '../../common/api/apiClient';
import useFetch from '../../common/hooks/useFetch';
import SectionHeading from '../../common/components/SectionHeading';
import {LoadingState, ErrorState} from '../../common/components/StateViews';
import {colors, radius, spacing, typography, fonts} from '../../common/theme';

// IMPORTANT DATA-MODELING NOTE:
// DummyJSON has NO real product<->comment relationship. We populate this
// "User Reviews" section from GET /comments purely as cosmetic social proof.
// These comments are GENERAL, not filtered by product. The star ratings are
// derived deterministically from the comment id (not real ratings).
function starsFor(id) {
  return (id % 5) + 1; // 1..5
}

export default function ReviewsList() {
  const {data, loading, error, refetch} = useFetch(
    () => apiClient.get('/comments', {params: {limit: 6}}).then(r => r.data.comments),
    [],
  );

  return (
    <View style={styles.section}>
      <SectionHeading title="User Reviews" actionLabel="View All" onAction={() => {}} />
      {loading ? (
        <LoadingState label="Loading reviews…" style={styles.state} />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} style={styles.state} />
      ) : (
        data.map(comment => {
          const filled = starsFor(comment.id);
          const name =
            comment.user?.fullName || comment.user?.username || 'Shopper';
          return (
            <View key={comment.id} style={styles.card}>
              <View style={styles.headerRow}>
                <View style={styles.avatar}>
                  <AppText style={styles.avatarInitial}>
                    {name
                      .split(' ')
                      .map(w => w.charAt(0))
                      .slice(0, 2)
                      .join('')
                      .toUpperCase()}
                  </AppText>
                </View>
                <View style={styles.meta}>
                  <AppText style={styles.username}>{name}</AppText>
                  <AppText style={styles.date}>Verified purchase</AppText>
                </View>
                <AppText style={styles.stars}>
                  {'★'.repeat(filled)}
                  <AppText style={styles.starsEmpty}>{'★'.repeat(5 - filled)}</AppText>
                </AppText>
              </View>
              <AppText style={styles.body}>“{comment.body}”</AppText>
            </View>
          );
        })
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: spacing.lg,
  },
  state: {
    height: 120,
  },
  card: {
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: colors.primaryContainerTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    ...typography.caption,
    fontSize: 12,
    color: colors.primaryContainer,
    fontFamily: fonts.bold,
  },
  meta: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  username: {
    ...typography.labelSm,
    color: colors.onSurface,
  },
  date: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
  },
  stars: {
    fontSize: 13,
    color: colors.secondary,
  },
  starsEmpty: {
    color: colors.outlineVariant,
  },
  body: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    fontStyle: 'italic',
  },
});
