import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconSymbol } from '@/components/icon-symbol';
import { RecipeCard } from '@/components/recipe-card';
import { RecipeFilterModal } from '@/components/recipe-filter-modal';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Fonts, MaxContentWidth, Spacing } from '@/constants/theme';
import { usePantry } from '@/context/pantry-context';
import { FILTER_TAGS, getMatchPercent, RECIPES, type FilterTagId } from '@/data/recipes';
import { useTheme } from '@/hooks/use-theme';

export default function RecipesScreen() {
  const theme = useTheme();
  const router = useRouter();
  const safeAreaInsets = useSafeAreaInsets();
  const { ingredients } = usePantry();
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [selectedTags, setSelectedTags] = useState<FilterTagId[]>([]);

  const contentPadding = {
    paddingTop: safeAreaInsets.top + Spacing.four,
    paddingBottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };

  const rankedRecipes = useMemo(() => {
    const filtered = RECIPES.filter(
      (recipe) => selectedTags.length === 0 || recipe.tags.some((tag) => selectedTags.includes(tag))
    );
    return filtered
      .map((recipe) => ({ recipe, matchPercent: getMatchPercent(recipe, ingredients) }))
      .sort((a, b) => b.matchPercent - a.matchPercent);
  }, [ingredients, selectedTags]);

  function toggleTag(tag: FilterTagId) {
    setSelectedTags((current) =>
      current.includes(tag) ? current.filter((t) => t !== tag) : [...current, tag]
    );
  }

  return (
    <>
      <ScrollView
        style={[styles.scrollView, { backgroundColor: theme.background }]}
        contentContainerStyle={[styles.contentContainer, contentPadding]}>
        <ThemedView style={styles.container}>
          <View style={styles.header}>
            <ThemedText style={[styles.title, { fontFamily: Fonts.serif }]}>
              Recipes for you
            </ThemedText>
            <ThemedText style={styles.subtitle} themeColor="textSecondary">
              Based on {ingredients.length} ingredient{ingredients.length === 1 ? '' : 's'} in your
              pantry.
            </ThemedText>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterRow}
            contentContainerStyle={styles.filterRowContent}>
            <Pressable
              onPress={() => setFilterModalVisible(true)}
              style={[styles.filterButton, { backgroundColor: theme.backgroundElement }]}>
              <IconSymbol name="tune" size={16} color={theme.text} />
              <ThemedText style={styles.filterButtonText}>
                Filters{selectedTags.length > 0 ? ` (${selectedTags.length})` : ''}
              </ThemedText>
            </Pressable>

            {selectedTags.map((tagId) => {
              const tag = FILTER_TAGS.find((item) => item.id === tagId);
              if (!tag) return null;
              return (
                <View
                  key={tagId}
                  style={[styles.selectedTagPill, { backgroundColor: theme.primary }]}>
                  <ThemedText style={styles.selectedTagEmoji}>{tag.emoji}</ThemedText>
                  <ThemedText style={[styles.selectedTagLabel, { color: theme.onPrimary }]}>
                    {tag.label}
                  </ThemedText>
                  <Pressable
                    onPress={() => toggleTag(tagId)}
                    hitSlop={{ top: 10, bottom: 10, right: 8, left: 36 }}
                    style={styles.selectedTagRemove}>
                    <IconSymbol name="close" size={12} color={theme.onPrimary} />
                  </Pressable>
                </View>
              );
            })}
          </ScrollView>

          {rankedRecipes.length === 0 ? (
            <View style={styles.emptyState}>
              <ThemedText style={styles.emptyText} themeColor="textSecondary">
                No recipes match your filters. Try clearing a few.
              </ThemedText>
            </View>
          ) : (
            <View style={styles.list}>
              {rankedRecipes.map(({ recipe, matchPercent }) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  matchPercent={matchPercent}
                  onPress={() => router.push(`/recipe/${recipe.id}`)}
                />
              ))}
            </View>
          )}
        </ThemedView>
      </ScrollView>

      <RecipeFilterModal
        visible={filterModalVisible}
        selectedTags={selectedTags}
        onToggleTag={toggleTag}
        onClose={() => setFilterModalVisible(false)}
        onShowResults={() => setFilterModalVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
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
    gap: Spacing.four,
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
  filterRow: {
    marginHorizontal: -Spacing.four,
  },
  filterRowContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.five,
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  selectedTagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.five,
  },
  selectedTagEmoji: {
    fontSize: 14,
  },
  selectedTagLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  selectedTagRemove: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginLeft: Spacing.half,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  list: {
    gap: Spacing.two,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.six,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
  },
});
