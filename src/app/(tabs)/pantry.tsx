import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconSymbol } from '@/components/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Fonts, MaxContentWidth, Spacing } from '@/constants/theme';
import { usePantry } from '@/context/pantry-context';
import { useTheme } from '@/hooks/use-theme';

export default function PantryScreen() {
  const theme = useTheme();
  const safeAreaInsets = useSafeAreaInsets();
  const { ingredients, removeIngredient, clearAll } = usePantry();

  const contentPadding = {
    paddingTop: safeAreaInsets.top + Spacing.four,
    paddingBottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentContainerStyle={[styles.contentContainer, contentPadding]}>
      <ThemedView style={styles.container}>
        <View style={styles.header}>
          <View>
            <ThemedText style={[styles.title, { fontFamily: Fonts.serif }]}>My Pantry</ThemedText>
            <ThemedText style={styles.subtitle} themeColor="textSecondary">
              {ingredients.length} ingredient{ingredients.length === 1 ? '' : 's'} ready
            </ThemedText>
          </View>
          {ingredients.length > 0 && (
            <Pressable onPress={clearAll}>
              <ThemedText style={styles.clearAll} themeColor="textSecondary">
                Clear all
              </ThemedText>
            </Pressable>
          )}
        </View>

        {ingredients.length === 0 ? (
          <View style={styles.emptyState}>
            <IconSymbol name="basket" size={32} color={theme.textSecondary} />
            <ThemedText style={styles.emptyText} themeColor="textSecondary">
              No ingredients yet. Scan or add some to get started.
            </ThemedText>
          </View>
        ) : (
          <View style={styles.list}>
            {ingredients.map((ingredient, index) => (
              <View
                key={ingredient}
                style={[styles.row, { backgroundColor: theme.backgroundElement }]}>
                <View style={[styles.leafCircle, { backgroundColor: theme.accentLight }]}>
                  <IconSymbol name="leaf" size={16} color={theme.accent} />
                </View>
                <ThemedText style={styles.ingredientName}>{ingredient}</ThemedText>
                <ThemedText style={styles.index} themeColor="textSecondary">
                  #{index + 1}
                </ThemedText>
                <Pressable
                  onPress={() => removeIngredient(ingredient)}
                  style={[styles.removeButton, { backgroundColor: theme.backgroundSelected }]}>
                  <IconSymbol name="close" size={14} color={theme.text} />
                </Pressable>
              </View>
            ))}
          </View>
        )}
      </ThemedView>
    </ScrollView>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 30,
    fontWeight: '600',
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 14,
    marginTop: Spacing.half,
  },
  clearAll: {
    fontSize: 14,
    marginTop: Spacing.two,
  },
  list: {
    gap: Spacing.two,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    borderRadius: Spacing.four,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
  },
  leafCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ingredientName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  index: {
    fontSize: 13,
  },
  removeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.six,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    maxWidth: 240,
  },
});
