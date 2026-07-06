import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconSymbol } from '@/components/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts, MaxContentWidth, Spacing } from '@/constants/theme';
import { usePantry } from '@/context/pantry-context';
import { useTheme } from '@/hooks/use-theme';

const INGREDIENT_CATEGORIES: { label: string; items: string[] }[] = [
  { label: 'Produce', items: ['Onion', 'Garlic', 'Tomato', 'Potato', 'Mushroom', 'Avocado', 'Lemon'] },
  { label: 'Proteins & Dairy', items: ['Eggs', 'Chicken', 'Cheese', 'Butter'] },
  { label: 'Grains & Pantry', items: ['Rice', 'Pasta', 'Bread', 'Lentils', 'Soy Sauce', 'Stock'] },
  { label: 'Seasonings', items: ['Chili', 'Turmeric', 'Cumin', 'Salt', 'Oil'] },
];

export default function OnboardingScreen() {
  const theme = useTheme();
  const router = useRouter();
  const safeAreaInsets = useSafeAreaInsets();
  const { completeOnboarding } = usePantry();
  const [selected, setSelected] = useState<string[]>([]);
  const [isCompleting, setIsCompleting] = useState(false);

  function toggleItem(item: string) {
    setSelected((current) =>
      current.includes(item) ? current.filter((existing) => existing !== item) : [...current, item]
    );
  }

  function proceed(ingredients: string[], destination: '/pantry' | '/') {
    setIsCompleting(true);
    setTimeout(() => {
      completeOnboarding(ingredients);
      router.replace(destination);
    }, 500);
  }

  function handleContinue() {
    proceed(selected, '/pantry');
  }

  function handleSkip() {
    proceed([], '/');
  }

  if (isCompleting) {
    return (
      <View style={[styles.loadingScreen, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
        <ThemedText style={styles.loadingText} themeColor="textSecondary">
          Loading...
        </ThemedText>
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}>
        <ThemedView style={[styles.container, { paddingTop: safeAreaInsets.top + Spacing.four }]}>
          <View style={styles.topBar}>
            <Pressable onPress={handleSkip}>
              <ThemedText style={styles.skipText} themeColor="textSecondary">
                Skip for now
              </ThemedText>
            </Pressable>
          </View>

          <View style={styles.header}>
            <ThemedText style={[styles.title, { fontFamily: Fonts.serif }]}>
              What&apos;s in your kitchen?
            </ThemedText>
            <ThemedText style={styles.subtitle} themeColor="textSecondary">
              Select what you already have on hand — you can always add more later.
            </ThemedText>
          </View>

          {INGREDIENT_CATEGORIES.map((category) => (
            <View key={category.label} style={styles.category}>
              <ThemedText style={styles.categoryLabel} themeColor="textSecondary">
                {category.label.toUpperCase()}
              </ThemedText>
              <View style={styles.pillsWrap}>
                {category.items.map((item) => {
                  const isSelected = selected.includes(item);
                  return (
                    <Pressable
                      key={item}
                      onPress={() => toggleItem(item)}
                      style={[
                        styles.pill,
                        { backgroundColor: isSelected ? theme.primary : theme.backgroundElement },
                      ]}>
                      {isSelected && <IconSymbol name="check" size={13} color={theme.onPrimary} />}
                      <ThemedText
                        style={[styles.pillText, isSelected && { color: theme.onPrimary }]}>
                        {item}
                      </ThemedText>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ))}
        </ThemedView>
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            paddingBottom: safeAreaInsets.bottom + Spacing.three,
            backgroundColor: theme.background,
            borderTopColor: theme.border,
          },
        ]}>
        <Pressable
          onPress={handleContinue}
          style={[styles.continueButton, { backgroundColor: theme.primary }]}>
          <ThemedText style={[styles.continueText, { color: theme.onPrimary }]}>
            {selected.length > 0
              ? `Continue with ${selected.length} ingredient${selected.length === 1 ? '' : 's'}`
              : 'Continue'}
          </ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  loadingScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
  },
  loadingText: {
    fontSize: 14,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    width: '100%',
    maxWidth: MaxContentWidth,
    flexGrow: 1,
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.six,
    gap: Spacing.five,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  header: {
    gap: Spacing.one,
  },
  title: {
    fontSize: 30,
    fontWeight: '600',
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 14,
  },
  category: {
    gap: Spacing.two,
  },
  categoryLabel: {
    fontSize: 11,
    letterSpacing: 1.5,
  },
  pillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.five,
  },
  pillText: {
    fontSize: 14,
  },
  footer: {
    borderTopWidth: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
  continueButton: {
    borderRadius: Spacing.five,
    paddingVertical: Spacing.three,
    alignItems: 'center',
  },
  continueText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
