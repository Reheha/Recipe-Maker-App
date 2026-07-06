import { SymbolView } from 'expo-symbols';

export type IconName =
  | 'camera'
  | 'search'
  | 'basket'
  | 'book'
  | 'tune'
  | 'chevron-right'
  | 'check'
  | 'timer'
  | 'servings'
  | 'bolt'
  | 'add'
  | 'close'
  | 'leaf'
  | 'sparkle'
  | 'chef';

const NAMES: Record<IconName, { ios: string; android: string; web: string }> = {
  camera: { ios: 'camera', android: 'photo_camera', web: 'photo_camera' },
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  basket: { ios: 'basket', android: 'shopping_basket', web: 'shopping_basket' },
  book: { ios: 'book.closed', android: 'book_2', web: 'book_2' },
  tune: { ios: 'slider.horizontal.3', android: 'tune', web: 'tune' },
  'chevron-right': { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  check: { ios: 'checkmark', android: 'check', web: 'check' },
  timer: { ios: 'timer', android: 'timer', web: 'timer' },
  servings: { ios: 'person.2', android: 'groups', web: 'groups' },
  bolt: { ios: 'bolt.fill', android: 'bolt', web: 'bolt' },
  add: { ios: 'plus', android: 'add', web: 'add' },
  close: { ios: 'xmark', android: 'close', web: 'close' },
  leaf: { ios: 'leaf', android: 'eco', web: 'eco' },
  sparkle: { ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' },
  chef: { ios: 'fork.knife', android: 'chef_hat', web: 'chef_hat' },
};

export function IconSymbol({
  name,
  size = 20,
  color,
}: {
  name: IconName;
  size?: number;
  color?: string;
}) {
  return <SymbolView name={NAMES[name]} size={size} tintColor={color} />;
}
