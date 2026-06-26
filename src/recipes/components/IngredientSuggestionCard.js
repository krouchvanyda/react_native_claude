import React from 'react';
import {View, Image, Pressable, StyleSheet} from 'react-native';
import AppText from '../../common/components/AppText';
import LoadingDots from '../../common/components/LoadingDots';
import {useNavigation} from '@react-navigation/native';
import apiClient from '../../common/api/apiClient';
import useFetch from '../../common/hooks/useFetch';
import {extractSearchTerm} from '../utils/matchIngredientToProduct';
import {colors, radius, spacing, typography, fonts} from '../../common/theme';

// For one ingredient string: derive a keyword and GET /products/search?q=term.
// If anything matches, surface the top hit as a "Buy this ingredient" card.
// (Keyword match only — see matchIngredientToProduct.js for the caveat.)
export default function IngredientSuggestionCard({ingredient}) {
  const navigation = useNavigation();
  const term = extractSearchTerm(ingredient);

  const {data: product, loading} = useFetch(() => {
    if (!term) {
      return Promise.resolve(null);
    }
    return apiClient
      .get('/products/search', {params: {q: term, limit: 1}})
      .then(r => r.data.products?.[0] || null);
  }, [term]);

  return (
    <View style={styles.row}>
      <View style={styles.bullet} />
      <View style={styles.ingredientCol}>
        <AppText style={styles.ingredient}>{ingredient}</AppText>

        {loading ? (
          <View style={styles.suggestLoading}>
            <LoadingDots size={7} />
            <AppText style={styles.suggestLoadingText}>Finding a match…</AppText>
          </View>
        ) : product ? (
          <Pressable
            onPress={() =>
              navigation.navigate('ProductDetail', {
                id: product.id,
                title: product.title,
              })
            }
            style={({pressed}) => [styles.suggestion, pressed && styles.pressed]}>
            <Image source={{uri: product.thumbnail}} style={styles.thumb} />
            <View style={styles.suggestInfo}>
              <AppText style={styles.buyLabel}>Buy this ingredient</AppText>
              <AppText style={styles.productTitle} numberOfLines={1}>
                {product.title}
              </AppText>
            </View>
            <AppText style={styles.price}>${product.price}</AppText>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  bullet: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.primaryContainer,
    marginTop: 7,
    marginRight: spacing.sm,
  },
  ingredientCol: {
    flex: 1,
  },
  ingredient: {
    ...typography.bodyLg,
    color: colors.onSurface,
  },
  suggestLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
    gap: spacing.xs,
  },
  suggestLoadingText: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
  },
  suggestion: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryContainerTint,
    borderRadius: radius.md,
    padding: spacing.sm,
    marginTop: spacing.sm,
  },
  pressed: {
    opacity: 0.85,
  },
  thumb: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceContainer,
  },
  suggestInfo: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  buyLabel: {
    ...typography.caption,
    color: colors.primaryContainer,
    fontFamily: fonts.bold,
  },
  productTitle: {
    ...typography.labelSm,
    color: colors.onSurface,
  },
  price: {
    ...typography.labelSm,
    color: colors.primaryContainer,
    marginLeft: spacing.sm,
  },
});
