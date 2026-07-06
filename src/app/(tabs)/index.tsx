import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CameraPreviewBox } from '@/components/camera-preview-box';
import { IconSymbol } from '@/components/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Fonts, MaxContentWidth, Spacing } from '@/constants/theme';
import { usePantry } from '@/context/pantry-context';
import { useTheme } from '@/hooks/use-theme';

const webNoOutlineStyle = Platform.OS === 'web' ? ({ outlineStyle: 'none' } as Record<string, string>) : {};

const QUICK_ADD_ITEMS = [
  'Onion',
  'Butter',
  'Pasta',
  'Chicken',
  'Rice',
  'Potato',
  'Carrot',
  'Lemon',
  'Cheese',
  'Mushroom',
];

export default function ScanScreen() {
  const theme = useTheme();
  const safeAreaInsets = useSafeAreaInsets();
  const { addIngredient, hasIngredient } = usePantry();
  const [query, setQuery] = useState('');

  const contentPadding = {
    paddingTop: safeAreaInsets.top + Spacing.four,
    paddingBottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };

  function handleSubmitSearch() {
    if (!query.trim()) return;
    addIngredient(query);
    setQuery('');
  }

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentContainerStyle={[styles.contentContainer, contentPadding]}>
      <ThemedView style={styles.container}>
        <View style={styles.header}>
          <ThemedText style={[styles.title, { fontFamily: Fonts.serif }]}>
            Scan an ingredient
          </ThemedText>
          <ThemedText style={styles.subtitle} themeColor="textSecondary">
            Point at a food item or type its name below.
          </ThemedText>
        </View>

        <CameraPreviewBox />

        <View style={styles.dividerRow}>
          <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
          <ThemedText style={styles.dividerText} themeColor="textSecondary">
            OR TYPE IT
          </ThemedText>
          <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
        </View>

        <View style={[styles.searchBox, { backgroundColor: theme.backgroundElement }]}>
          <IconSymbol name="search" size={18} color={theme.textSecondary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSubmitSearch}
            placeholder="e.g. tomatoes, chicken..."
            placeholderTextColor={theme.textSecondary}
            style={[styles.searchInput, { color: theme.text }, webNoOutlineStyle]}
            returnKeyType="done"
          />
        </View>

        <ThemedText style={styles.sectionLabel} themeColor="textSecondary">
          QUICK ADD
        </ThemedText>

        <View style={styles.pillsWrap}>
          {QUICK_ADD_ITEMS.map((item) => {
            const added = hasIngredient(item);
            return (
              <Pressable
                key={item}
                onPress={() => addIngredient(item)}
                disabled={added}
                style={({ pressed }) => [
                  styles.pill,
                  { backgroundColor: theme.backgroundElement },
                  pressed && styles.pressed,
                ]}>
                <IconSymbol
                  name={added ? 'check' : 'add'}
                  size={14}
                  color={added ? theme.primary : theme.accent}
                />
                <ThemedText style={styles.pillText}>{item}</ThemedText>
              </Pressable>
            );
          })}
        </View>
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
  pressed: {
    opacity: 0.75,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: 11,
    letterSpacing: 1.5,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderRadius: Spacing.five,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
  },
  sectionLabel: {
    fontSize: 11,
    letterSpacing: 1.5,
    marginBottom: -Spacing.two,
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
});
