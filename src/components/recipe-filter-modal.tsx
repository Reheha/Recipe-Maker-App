import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Fonts, Spacing } from '@/constants/theme';
import { FILTER_TAGS, type FilterTagId } from '@/data/recipes';
import { useTheme } from '@/hooks/use-theme';

type RecipeFilterModalProps = {
  visible: boolean;
  selectedTags: FilterTagId[];
  onToggleTag: (tag: FilterTagId) => void;
  onClose: () => void;
  onShowResults: () => void;
};

export function RecipeFilterModal({
  visible,
  selectedTags,
  onToggleTag,
  onClose,
  onShowResults,
}: RecipeFilterModalProps) {
  const theme = useTheme();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={[styles.sheet, { backgroundColor: theme.background }]}>
        <View style={[styles.dragHandle, { backgroundColor: theme.border }]} />
        <ThemedText style={[styles.title, { fontFamily: Fonts.serif }]}>Filter Recipes</ThemedText>

        <View style={styles.grid}>
          {FILTER_TAGS.map((tag) => {
            const selected = selectedTags.includes(tag.id);
            return (
              <Pressable
                key={tag.id}
                onPress={() => onToggleTag(tag.id)}
                style={[
                  styles.tagPill,
                  {
                    backgroundColor: selected ? theme.primary : theme.backgroundElement,
                  },
                ]}>
                <ThemedText style={styles.tagEmoji}>{tag.emoji}</ThemedText>
                <ThemedText
                  style={[styles.tagLabel, selected && { color: theme.onPrimary }]}
                  themeColor="text">
                  {tag.label}
                </ThemedText>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          onPress={onShowResults}
          style={[styles.showResultsButton, { backgroundColor: theme.primary }]}>
          <ThemedText style={[styles.showResultsText, { color: theme.onPrimary }]}>
            Show results
          </ThemedText>
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: Spacing.five,
    borderTopRightRadius: Spacing.five,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.six,
    gap: Spacing.four,
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  tagPill: {
    flexBasis: '48%',
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
  },
  tagEmoji: {
    fontSize: 18,
  },
  tagLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  showResultsButton: {
    borderRadius: Spacing.five,
    paddingVertical: Spacing.three,
    alignItems: 'center',
  },
  showResultsText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
