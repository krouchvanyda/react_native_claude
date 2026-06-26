import React, {useState} from 'react';
import {
  View,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
  Dimensions,
} from 'react-native';
import AppText from '../../common/components/AppText';
import Screen from '../../common/components/Screen';
import AppHeader, {HeaderIconButton, HeaderBackButton} from '../../common/components/AppHeader';
import PrimaryButton from '../../common/components/PrimaryButton';
import apiClient from '../../common/api/apiClient';
import useFetch from '../../common/hooks/useFetch';
import {LoadingState, ErrorState} from '../../common/components/StateViews';
import IngredientSuggestionCard from '../components/IngredientSuggestionCard';
import {animateLayout} from '../../common/utils/animations';
import {colors, radius, spacing, typography, fonts} from '../../common/theme';

const {width} = Dimensions.get('window');

// Recipe detail — GET /recipes/{id}. Hero with overlay title + meta pills, and
// an Ingredients/Instructions segmented toggle. Each ingredient carries a
// keyword-matched product suggestion (see matchIngredientToProduct.js caveat).
export default function RecipeDetailScreen({route, navigation}) {
  const {id, title} = route.params;
  const [tab, setTab] = useState('ingredients');

  const {data: recipe, loading, error, refetch} = useFetch(
    () => apiClient.get(`/recipes/${id}`).then(r => r.data),
    [id],
  );

  const header = (
    <AppHeader
      title={title}
      left={<HeaderBackButton onPress={() => navigation.goBack()} />}
    />
  );

  if (loading) {
    return (
      <Screen padded={false}>
        {header}
        <LoadingState label="Loading recipe…" />
      </Screen>
    );
  }
  if (error || !recipe) {
    return (
      <Screen padded={false}>
        {header}
        <ErrorState message={error || 'Recipe not found.'} onRetry={refetch} />
      </Screen>
    );
  }

  return (
    <Screen padded={false}>
      {header}
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}>
        <View style={styles.heroWrap}>
          <Image source={{uri: recipe.image}} style={styles.hero} />
          <View style={styles.heroOverlay}>
            <View style={styles.cuisineBadge}>
              <AppText style={styles.cuisineText}>{recipe.cuisine}</AppText>
            </View>
            <AppText style={styles.heroTitle}>{recipe.name}</AppText>
          </View>
        </View>

        <View style={styles.pills}>
          <Pill icon="⏱" label="Time" value={`${recipe.prepTimeMinutes + recipe.cookTimeMinutes}m`} />
          <Pill icon="🍽" label="Serves" value={recipe.servings} />
          <Pill icon="🔥" label="Cal" value={recipe.caloriesPerServing} />
          <Pill icon="📊" label="Level" value={recipe.difficulty} />
        </View>

        {/* Segmented toggle */}
        <View style={styles.segment}>
          <Segment
            label="Ingredients"
            active={tab === 'ingredients'}
            onPress={() => {
              animateLayout();
              setTab('ingredients');
            }}
          />
          <Segment
            label="Instructions"
            active={tab === 'instructions'}
            onPress={() => {
              animateLayout();
              setTab('instructions');
            }}
          />
        </View>

        <View style={styles.body}>
          {tab === 'ingredients' ? (
            <View>
              <AppText style={styles.hint}>
                Tap a suggestion to shop the ingredient (keyword match — not a
                real recipe↔product link).
              </AppText>
              {recipe.ingredients.map((ing, i) => (
                <IngredientSuggestionCard key={`${i}-${ing}`} ingredient={ing} />
              ))}
              <PrimaryButton
                title="🛒  Shop All Ingredients"
                onPress={() =>
                  navigation.navigate('ShopIngredients', {
                    recipeName: recipe.name,
                    ingredients: recipe.ingredients,
                    image: recipe.image,
                    cuisine: recipe.cuisine,
                    servings: recipe.servings,
                  })
                }
                style={styles.shopAll}
              />
            </View>
          ) : (
            <View>
              {recipe.instructions.map((step, i) => (
                <View key={i} style={styles.step}>
                  <View style={styles.stepNumber}>
                    <AppText style={styles.stepNumberText}>{i + 1}</AppText>
                  </View>
                  <AppText style={styles.stepText}>{step}</AppText>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </Screen>
  );
}

function Pill({icon, label, value}) {
  return (
    <View style={styles.pill}>
      <AppText style={styles.pillIcon}>{icon}</AppText>
      <AppText style={styles.pillValue}>{value}</AppText>
      <AppText style={styles.pillLabel}>{label}</AppText>
    </View>
  );
}

function Segment({label, active, onPress}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.segmentBtn, active && styles.segmentActive]}>
      <AppText style={[styles.segmentText, active && styles.segmentTextActive]}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: spacing.xl,
  },
  heroWrap: {
    marginHorizontal: spacing.marginMobile,
    borderRadius: radius.xl,
    overflow: 'hidden',
  },
  hero: {
    width: '100%',
    height: width * 0.55,
    backgroundColor: colors.surfaceContainer,
  },
  heroOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: spacing.md,
    backgroundColor: 'rgba(17,28,45,0.45)',
  },
  cuisineBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryContainer,
    borderRadius: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    marginBottom: spacing.xs,
  },
  cuisineText: {
    color: colors.onPrimary,
    fontSize: 10,
    fontFamily: fonts.bold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  heroTitle: {
    ...typography.displayLgMobile,
    color: '#ffffff',
  },
  pills: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: spacing.marginMobile,
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  pill: {
    flex: 1,
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  pillIcon: {
    fontSize: 16,
  },
  pillValue: {
    ...typography.labelSm,
    fontSize: 15,
    color: colors.primaryContainer,
    marginTop: 2,
    textTransform: 'capitalize',
  },
  pillLabel: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
  },
  segment: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radius.md,
    padding: 4,
    marginHorizontal: spacing.marginMobile,
    marginTop: spacing.lg,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.sm + 2,
    alignItems: 'center',
  },
  segmentActive: {
    backgroundColor: colors.surfaceContainerLowest,
    ...{
      shadowColor: '#4f46e5',
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 2,
    },
  },
  segmentText: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
  },
  segmentTextActive: {
    color: colors.primaryContainer,
  },
  body: {
    paddingHorizontal: spacing.marginMobile,
    paddingTop: spacing.lg,
  },
  hint: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.md,
  },
  shopAll: {
    marginTop: spacing.sm,
  },
  step: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  stepNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  stepNumberText: {
    ...typography.labelSm,
    color: colors.onPrimary,
  },
  stepText: {
    ...typography.bodyLg,
    color: colors.onSurfaceVariant,
    flex: 1,
  },
});
