export type RecipeIngredient = {
  name: string;
  amount: string;
};

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type FilterTagId =
  | 'quick'
  | 'easy'
  | 'breakfast'
  | 'snack'
  | 'high-protein'
  | 'high-carb'
  | 'vegetarian'
  | 'vegan'
  | 'low-effort'
  | 'hearty';

export type Recipe = {
  id: string;
  title: string;
  description: string;
  image: string;
  timeMinutes: number;
  servings: number;
  difficulty: Difficulty;
  tags: FilterTagId[];
  requiredIngredients: RecipeIngredient[];
  optionalIngredients: RecipeIngredient[];
};

export const FILTER_TAGS: { id: FilterTagId; label: string; emoji: string }[] = [
  { id: 'quick', label: 'Quick', emoji: '⚡' },
  { id: 'easy', label: 'Easy', emoji: '🌿' },
  { id: 'breakfast', label: 'Breakfast', emoji: '🍳' },
  { id: 'snack', label: 'Snack', emoji: '🥨' },
  { id: 'high-protein', label: 'High Protein', emoji: '💪' },
  { id: 'high-carb', label: 'High Carb', emoji: '🍞' },
  { id: 'vegetarian', label: 'Vegetarian', emoji: '🥦' },
  { id: 'vegan', label: 'Vegan', emoji: '🌱' },
  { id: 'low-effort', label: 'Low Effort', emoji: '😌' },
  { id: 'hearty', label: 'Hearty', emoji: '🍲' },
];

export const RECIPES: Recipe[] = [
  {
    id: 'tomato-egg-scramble',
    title: 'Tomato Egg Scramble',
    description: 'The beloved Chinese home cook classic — sweet tomato, fluffy egg.',
    image:
      'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=60',
    timeMinutes: 12,
    servings: 1,
    difficulty: 'Easy',
    tags: ['quick', 'easy', 'breakfast', 'vegetarian', 'low-effort'],
    requiredIngredients: [
      { name: 'Eggs', amount: '3 large' },
      { name: 'Tomato', amount: '2 medium' },
    ],
    optionalIngredients: [
      { name: 'Onion', amount: '½, sliced' },
      { name: 'Salt', amount: 'to taste' },
      { name: 'Oil', amount: '1 tbsp' },
      { name: 'Chili', amount: '1 tsp flakes' },
    ],
  },
  {
    id: 'lentil-dal',
    title: 'Lentil Dal',
    description: 'Warming spiced lentils, perfect over rice or with flatbread.',
    image:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=60',
    timeMinutes: 35,
    servings: 4,
    difficulty: 'Easy',
    tags: ['vegetarian', 'vegan', 'high-protein', 'hearty'],
    requiredIngredients: [
      { name: 'Lentils', amount: '1 cup' },
      { name: 'Onion', amount: '1, diced' },
      { name: 'Garlic', amount: '3 cloves' },
      { name: 'Tomato', amount: '2 medium' },
      { name: 'Turmeric', amount: '1 tsp' },
      { name: 'Cumin', amount: '1 tsp' },
    ],
    optionalIngredients: [
      { name: 'Ghee', amount: '1 tbsp' },
      { name: 'Cilantro', amount: 'handful' },
      { name: 'Chili', amount: '1, sliced' },
    ],
  },
  {
    id: 'spicy-fried-rice',
    title: 'Spicy Fried Rice',
    description: 'Day-old rice tossed with egg in a screaming-hot wok.',
    image:
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=60',
    timeMinutes: 15,
    servings: 2,
    difficulty: 'Easy',
    tags: ['quick', 'easy', 'high-carb', 'hearty'],
    requiredIngredients: [
      { name: 'Rice', amount: '2 cups, day-old' },
      { name: 'Eggs', amount: '2 large' },
      { name: 'Garlic', amount: '2 cloves' },
      { name: 'Soy Sauce', amount: '2 tbsp' },
    ],
    optionalIngredients: [
      { name: 'Onion', amount: '½, diced' },
      { name: 'Chili', amount: '1 tsp flakes' },
      { name: 'Spring Onion', amount: '2 stalks' },
    ],
  },
  {
    id: 'garlic-butter-pasta',
    title: 'Garlic Butter Pasta',
    description: 'A quick weeknight staple with golden garlic and silky butter.',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=60',
    timeMinutes: 20,
    servings: 2,
    difficulty: 'Easy',
    tags: ['quick', 'easy', 'vegetarian', 'high-carb'],
    requiredIngredients: [
      { name: 'Pasta', amount: '200g' },
      { name: 'Garlic', amount: '4 cloves' },
      { name: 'Butter', amount: '3 tbsp' },
    ],
    optionalIngredients: [
      { name: 'Parmesan', amount: 'to taste' },
      { name: 'Parsley', amount: 'handful' },
      { name: 'Chili Flakes', amount: '1 tsp' },
    ],
  },
  {
    id: 'avocado-toast-egg',
    title: 'Avocado Toast with Egg',
    description: 'Creamy avocado on toasted bread, crowned with a runny egg.',
    image:
      'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=800&q=60',
    timeMinutes: 10,
    servings: 1,
    difficulty: 'Easy',
    tags: ['quick', 'easy', 'breakfast', 'vegetarian', 'high-protein'],
    requiredIngredients: [
      { name: 'Bread', amount: '2 slices' },
      { name: 'Avocado', amount: '1' },
      { name: 'Eggs', amount: '1 large' },
    ],
    optionalIngredients: [
      { name: 'Salt', amount: 'to taste' },
      { name: 'Chili Flakes', amount: '1 tsp' },
      { name: 'Lemon', amount: 'squeeze' },
    ],
  },
  {
    id: 'garlic-roasted-potatoes',
    title: 'Garlic Roasted Potatoes',
    description: 'Crispy-edged potatoes roasted with plenty of garlic.',
    image:
      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=60',
    timeMinutes: 40,
    servings: 3,
    difficulty: 'Medium',
    tags: ['vegetarian', 'vegan', 'hearty', 'high-carb'],
    requiredIngredients: [
      { name: 'Potato', amount: '4 medium' },
      { name: 'Garlic', amount: '3 cloves' },
      { name: 'Oil', amount: '2 tbsp' },
    ],
    optionalIngredients: [
      { name: 'Rosemary', amount: 'a few sprigs' },
      { name: 'Salt', amount: 'to taste' },
      { name: 'Pepper', amount: 'to taste' },
    ],
  },
  {
    id: 'mushroom-risotto',
    title: 'Mushroom Risotto',
    description: 'Slow-stirred rice gone creamy with mushroom and butter.',
    image:
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=60',
    timeMinutes: 45,
    servings: 2,
    difficulty: 'Medium',
    tags: ['vegetarian', 'hearty', 'high-carb'],
    requiredIngredients: [
      { name: 'Rice', amount: '1.5 cups' },
      { name: 'Mushroom', amount: '200g' },
      { name: 'Garlic', amount: '2 cloves' },
      { name: 'Butter', amount: '2 tbsp' },
      { name: 'Stock', amount: '4 cups' },
    ],
    optionalIngredients: [
      { name: 'Parmesan', amount: 'to taste' },
      { name: 'Onion', amount: '1, diced' },
      { name: 'Thyme', amount: 'a few sprigs' },
    ],
  },
  {
    id: 'cheesy-chicken-rice-bowl',
    title: 'Cheesy Chicken Rice Bowl',
    description: 'A hearty bowl of chicken, rice, and melted cheese.',
    image:
      'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=60',
    timeMinutes: 25,
    servings: 2,
    difficulty: 'Easy',
    tags: ['high-protein', 'hearty', 'quick'],
    requiredIngredients: [
      { name: 'Chicken', amount: '300g' },
      { name: 'Rice', amount: '2 cups' },
      { name: 'Cheese', amount: '1 cup, shredded' },
      { name: 'Onion', amount: '1, diced' },
    ],
    optionalIngredients: [
      { name: 'Garlic', amount: '2 cloves' },
      { name: 'Chili', amount: '1 tsp flakes' },
      { name: 'Spring Onion', amount: '2 stalks' },
    ],
  },
];

function normalize(name: string) {
  return name.trim().toLowerCase();
}

export function getMatchPercent(recipe: Recipe, pantryIngredients: string[]): number {
  const pantry = new Set(pantryIngredients.map(normalize));
  const total = recipe.requiredIngredients.length;
  if (total === 0) return 100;
  const matched = recipe.requiredIngredients.filter((ingredient) =>
    pantry.has(normalize(ingredient.name))
  ).length;
  return Math.round((matched / total) * 100);
}

export function isIngredientInPantry(name: string, pantryIngredients: string[]): boolean {
  const pantry = new Set(pantryIngredients.map(normalize));
  return pantry.has(normalize(name));
}
