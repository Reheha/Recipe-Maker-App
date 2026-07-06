import { Redirect } from 'expo-router';

import AppTabs from '@/components/app-tabs';
import { usePantry } from '@/context/pantry-context';

export default function TabLayout() {
  const { hasOnboarded } = usePantry();

  if (!hasOnboarded) {
    return <Redirect href="/onboarding" />;
  }

  return <AppTabs />;
}
