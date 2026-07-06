import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef } from 'react';
import { Dimensions, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { IconSymbol } from '@/components/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { Fonts, Spacing } from '@/constants/theme';
import { usePantry } from '@/context/pantry-context';
import {
  getMatchPercent,
  isIngredientInPantry,
  RECIPES,
  type RecipeIngredient,
} from '@/data/recipes';
import { useTheme } from '@/hooks/use-theme';

const SCREEN_HEIGHT = Dimensions.get('window').height;
const DISMISS_THRESHOLD = 120;

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const safeAreaInsets = useSafeAreaInsets();
  const { ingredients } = usePantry();
  const translateY = useSharedValue(0);
  const isDismissing = useRef(false);

  const recipe = RECIPES.find((item) => item.id === id);

  function goBack() {
    if (isDismissing.current) return;
    isDismissing.current = true;
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/recipes');
    }
  }

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateY.value = Math.max(0, event.translationY);
    })
    .onEnd((event) => {
      if (event.translationY > DISMISS_THRESHOLD || event.velocityY > 800) {
        translateY.value = withTiming(SCREEN_HEIGHT, { duration: 200 }, (finished) => {
          if (finished) runOnJS(goBack)();
        });
      } else {
        translateY.value = withSpring(0, { damping: 18 });
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const backdropAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateY.value,
      [0, SCREEN_HEIGHT * 0.95],
      [0.75, 0],
      Extrapolation.CLAMP
    ),
  }));

  if (!recipe) {
    return (
      <View style={[styles.notFound, { backgroundColor: theme.background }]}>
        <ThemedText style={styles.notFoundText}>Recipe not found.</ThemedText>
        <Pressable onPress={goBack}>
          <ThemedText themeColor="textSecondary">Go back</ThemedText>
        </Pressable>
      </View>
    );
  }

  const matchPercent = getMatchPercent(recipe, ingredients);

  return (
    <View style={styles.screen}>
      <Animated.View pointerEvents="none" style={[styles.backdropDim, backdropAnimatedStyle]} />

      <Animated.View
        style={[styles.animatedContent, { backgroundColor: theme.background }, animatedStyle]}>
        <GestureDetector gesture={panGesture}>
          <View style={[styles.dragHandleZone, { top: safeAreaInsets.top }]}>
            <View style={styles.dragHandle} />
          </View>
        </GestureDetector>

        <ScrollView
          contentContainerStyle={{ paddingBottom: safeAreaInsets.bottom + Spacing.six * 1.5 }}>
          <View style={styles.hero}>
            <Image source={{ uri: recipe.image }} style={styles.heroImage} contentFit="cover" />
            <View style={styles.heroOverlay} />
            <View style={styles.heroContent}>
              <ThemedText style={[styles.heroTitle, { fontFamily: Fonts.serif }]}>
                {recipe.title}
              </ThemedText>
              <View style={styles.heroMetaRow}>
                <View style={styles.heroMetaItem}>
                  <IconSymbol name="timer" size={13} color="#FFFFFF" />
                  <ThemedText style={styles.heroMetaText}>{recipe.timeMinutes} min</ThemedText>
                </View>
                <View style={styles.heroMetaItem}>
                  <IconSymbol name="servings" size={13} color="#FFFFFF" />
                  <ThemedText style={styles.heroMetaText}>
                    {recipe.servings} serving{recipe.servings === 1 ? '' : 's'}
                  </ThemedText>
                </View>
                <View style={[styles.difficultyPill, { backgroundColor: theme.primaryLight }]}>
                  <ThemedText style={[styles.difficultyText, { color: theme.primary }]}>
                    {recipe.difficulty}
                  </ThemedText>
                </View>
              </View>
            </View>
          </View>

          <View style={[styles.matchBanner, { backgroundColor: theme.primaryLight }]}>
            <IconSymbol name="sparkle" size={15} color={theme.primary} />
            <ThemedText style={[styles.matchBannerText, { color: theme.primary }]}>
              {matchPercent}% ingredient match with your pantry
            </ThemedText>
          </View>

          <View style={styles.body}>
            <ThemedText style={styles.description} themeColor="textSecondary">
              {recipe.description}
            </ThemedText>

            <Section title="Required Ingredients">
              {recipe.requiredIngredients.map((ingredient) => (
                <RequiredRow key={ingredient.name} ingredient={ingredient} pantry={ingredients} />
              ))}
            </Section>

            <Section title="Optional Additions">
              {recipe.optionalIngredients.map((ingredient) => (
                <OptionalRow key={ingredient.name} ingredient={ingredient} />
              ))}
            </Section>
          </View>
        </ScrollView>

        <View
          style={[
            styles.footer,
            { paddingBottom: safeAreaInsets.bottom + Spacing.two, backgroundColor: theme.background },
          ]}>
          <Pressable style={[styles.startCookingButton, { backgroundColor: theme.primary }]}>
            <IconSymbol name="chef" size={18} color={theme.onPrimary} />
            <ThemedText style={[styles.startCookingText, { color: theme.onPrimary }]}>
              Start Cooking
            </ThemedText>
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <ThemedText style={[styles.sectionTitle, { fontFamily: Fonts.serif }]}>{title}</ThemedText>
      <View style={styles.sectionList}>{children}</View>
    </View>
  );
}

function RequiredRow({
  ingredient,
  pantry,
}: {
  ingredient: RecipeIngredient;
  pantry: string[];
}) {
  const theme = useTheme();
  const owned = isIngredientInPantry(ingredient.name, pantry);

  return (
    <View style={[styles.ingredientRow, { backgroundColor: theme.backgroundElement }]}>
      <View
        style={[
          styles.checkCircle,
          {
            backgroundColor: owned ? theme.primary : 'transparent',
            borderColor: owned ? theme.primary : theme.border,
          },
        ]}>
        {owned && <IconSymbol name="check" size={12} color={theme.onPrimary} />}
      </View>
      <ThemedText style={styles.ingredientName}>{ingredient.name}</ThemedText>
      <View style={[styles.amountPill, { backgroundColor: theme.accentLight }]}>
        <ThemedText style={[styles.amountText, { color: theme.accent }]}>
          {ingredient.amount}
        </ThemedText>
      </View>
    </View>
  );
}

function OptionalRow({ ingredient }: { ingredient: RecipeIngredient }) {
  const theme = useTheme();

  return (
    <View style={[styles.ingredientRow, { backgroundColor: theme.backgroundElement }]}>
      <View style={[styles.checkCircle, { borderColor: theme.border }]}>
        <IconSymbol name="add" size={12} color={theme.textSecondary} />
      </View>
      <ThemedText style={styles.ingredientName} themeColor="textSecondary">
        {ingredient.name}
      </ThemedText>
      <ThemedText style={styles.optionalAmount} themeColor="textSecondary">
        {ingredient.amount}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  animatedContent: {
    flex: 1,
  },
  backdropDim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#000000',
  },
  dragHandleZone: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 10,
    alignItems: 'center',
    paddingTop: Spacing.two,
    paddingBottom: Spacing.four,
  },
  dragHandle: {
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
  },
  notFoundText: {
    fontSize: 16,
  },
  hero: {
    height: 300,
    justifyContent: 'flex-end',
  },
  heroImage: {
    ...StyleSheet.absoluteFill,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  heroContent: {
    padding: Spacing.four,
    gap: Spacing.two,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '600',
  },
  heroMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  heroMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  heroMetaText: {
    color: '#FFFFFF',
    fontSize: 13,
  },
  difficultyPill: {
    paddingHorizontal: Spacing.two,
    paddingVertical: 2,
    borderRadius: Spacing.four,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
  },
  matchBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  matchBannerText: {
    fontSize: 14,
    fontWeight: '600',
  },
  body: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
    gap: Spacing.five,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  section: {
    gap: Spacing.three,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  sectionList: {
    gap: Spacing.two,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ingredientName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
  },
  amountPill: {
    paddingHorizontal: Spacing.two,
    paddingVertical: 3,
    borderRadius: Spacing.four,
  },
  amountText: {
    fontSize: 12,
    fontWeight: '600',
  },
  optionalAmount: {
    fontSize: 13,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
  },
  startCookingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    borderRadius: Spacing.five,
    paddingVertical: Spacing.three,
  },
  startCookingText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
