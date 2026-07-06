import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { IconSymbol } from '@/components/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { type Recipe } from '@/data/recipes';
import { useTheme } from '@/hooks/use-theme';

export function RecipeCard({
  recipe,
  matchPercent,
  onPress,
}: {
  recipe: Recipe;
  matchPercent: number;
  onPress: () => void;
}) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.backgroundElement },
        pressed && styles.pressed,
      ]}>
      <Image source={{ uri: recipe.image }} style={styles.thumbnail} contentFit="cover" />
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <ThemedText style={styles.title} numberOfLines={1}>
            {recipe.title}
          </ThemedText>
          <View style={[styles.matchPill, { backgroundColor: theme.primaryLight }]}>
            <IconSymbol name="sparkle" size={11} color={theme.primary} />
            <ThemedText style={[styles.matchText, { color: theme.primary }]}>
              {matchPercent}%
            </ThemedText>
          </View>
        </View>
        <ThemedText style={styles.description} themeColor="textSecondary" numberOfLines={2}>
          {recipe.description}
        </ThemedText>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <IconSymbol name="timer" size={13} color={theme.textSecondary} />
            <ThemedText style={styles.metaText} themeColor="textSecondary">
              {recipe.timeMinutes}m
            </ThemedText>
          </View>
          <View style={[styles.difficultyPill, { backgroundColor: theme.primaryLight }]}>
            <ThemedText style={[styles.difficultyText, { color: theme.primary }]}>
              {recipe.difficulty}
            </ThemedText>
          </View>
        </View>
      </View>
      <IconSymbol name="chevron-right" size={16} color={theme.textSecondary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    borderRadius: Spacing.four,
    padding: Spacing.two,
  },
  pressed: {
    opacity: 0.8,
  },
  thumbnail: {
    width: 76,
    height: 76,
    borderRadius: Spacing.three,
  },
  content: {
    flex: 1,
    gap: Spacing.half,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    flexShrink: 1,
  },
  matchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: Spacing.two,
    paddingVertical: 3,
    borderRadius: Spacing.four,
  },
  matchText: {
    fontSize: 12,
    fontWeight: '700',
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    marginTop: Spacing.half,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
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
});
