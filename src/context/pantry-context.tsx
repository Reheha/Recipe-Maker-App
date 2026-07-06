import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type PantryContextValue = {
  ingredients: string[];
  hasOnboarded: boolean;
  addIngredient: (name: string) => void;
  removeIngredient: (name: string) => void;
  clearAll: () => void;
  hasIngredient: (name: string) => boolean;
  completeOnboarding: (ingredients: string[]) => void;
};

const PantryContext = createContext<PantryContextValue | null>(null);

function normalize(name: string) {
  return name.trim().toLowerCase();
}

export function PantryProvider({ children }: { children: ReactNode }) {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [hasOnboarded, setHasOnboarded] = useState(false);

  const completeOnboarding = useCallback((initialIngredients: string[]) => {
    setIngredients(initialIngredients);
    setHasOnboarded(true);
  }, []);

  const addIngredient = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setIngredients((current) => {
      if (current.some((item) => normalize(item) === normalize(trimmed))) return current;
      return [...current, trimmed];
    });
  }, []);

  const removeIngredient = useCallback((name: string) => {
    setIngredients((current) => current.filter((item) => normalize(item) !== normalize(name)));
  }, []);

  const clearAll = useCallback(() => setIngredients([]), []);

  const hasIngredient = useCallback(
    (name: string) => ingredients.some((item) => normalize(item) === normalize(name)),
    [ingredients]
  );

  const value = useMemo(
    () => ({
      ingredients,
      hasOnboarded,
      addIngredient,
      removeIngredient,
      clearAll,
      hasIngredient,
      completeOnboarding,
    }),
    [
      ingredients,
      hasOnboarded,
      addIngredient,
      removeIngredient,
      clearAll,
      hasIngredient,
      completeOnboarding,
    ]
  );

  return <PantryContext.Provider value={value}>{children}</PantryContext.Provider>;
}

export function usePantry() {
  const context = useContext(PantryContext);
  if (!context) throw new Error('usePantry must be used within a PantryProvider');
  return context;
}
