import { Tabs, TabList, TabTrigger, TabSlot, TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, View, StyleSheet } from 'react-native';

import { IconSymbol, type IconName } from './icon-symbol';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

import { MaxContentWidth, Spacing } from '@/constants/theme';
import { usePantry } from '@/context/pantry-context';
import { RECIPES } from '@/data/recipes';
import { useTheme } from '@/hooks/use-theme';

export default function AppTabs() {
  const { ingredients } = usePantry();

  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="scan" href="/" asChild>
            <TabButton icon="camera" label="Scan" />
          </TabTrigger>
          <TabTrigger name="pantry" href="/pantry" asChild>
            <TabButton icon="basket" label="Pantry" badge={ingredients.length} />
          </TabTrigger>
          <TabTrigger name="recipes" href="/recipes" asChild>
            <TabButton icon="book" label="Recipes" badge={RECIPES.length} />
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

function TabButton({
  children: _children,
  isFocused,
  icon,
  label,
  badge,
  ...props
}: TabTriggerSlotProps & { icon: IconName; label: string; badge?: number }) {
  const theme = useTheme();
  const activeColor = isFocused ? theme.primary : theme.text;

  return (
    <Pressable {...props} style={styles.tabButton}>
      <View style={styles.iconWrap}>
        <IconSymbol name={icon} size={22} color={activeColor} />
        {!!badge && (
          <View style={[styles.badge, { backgroundColor: theme.accent }]}>
            <ThemedText style={[styles.badgeText, { color: theme.onPrimary }]}>
              {badge}
            </ThemedText>
          </View>
        )}
      </View>
      <ThemedText style={[styles.label, { color: activeColor }]}>{label}</ThemedText>
      {isFocused && <View style={[styles.indicator, { backgroundColor: theme.primary }]} />}
    </Pressable>
  );
}

export function CustomTabList(props: { children?: React.ReactNode }) {
  const theme = useTheme();

  return (
    <View style={[styles.tabListContainer, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
      <ThemedView style={styles.innerContainer}>{props.children}</ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  tabListContainer: {
    position: 'absolute',
    width: '100%',
    bottom: 0,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.three,
    borderTopWidth: 1,
    alignItems: 'center',
  },
  innerContainer: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: MaxContentWidth,
    justifyContent: 'space-around',
  },
  tabButton: {
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.one,
  },
  iconWrap: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -10,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    lineHeight: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
  },
  indicator: {
    position: 'absolute',
    bottom: -Spacing.two,
    width: 20,
    height: 2,
    borderRadius: 1,
  },
});
