// Ingredient -> product keyword matcher.
//
// IMPORTANT DATA-MODELING NOTE:
// There is NO real relationship between DummyJSON recipes and products. This is
// a naive keyword match only: we strip quantities/units from an ingredient
// string and keep the last 1-2 significant words, then search products by that
// term. Treat any "Buy this ingredient" result as a fuzzy suggestion, not real
// relational data.

// Common measurement units / filler words to drop.
const STOP_WORDS = new Set([
  'cup', 'cups', 'tbsp', 'tablespoon', 'tablespoons', 'tsp', 'teaspoon',
  'teaspoons', 'g', 'gram', 'grams', 'kg', 'ml', 'l', 'liter', 'litre',
  'oz', 'ounce', 'ounces', 'lb', 'lbs', 'pound', 'pounds', 'pinch', 'dash',
  'clove', 'cloves', 'slice', 'slices', 'can', 'cans', 'pack', 'package',
  'of', 'a', 'an', 'the', 'to', 'for', 'and', 'or', 'with', 'into', 'fresh',
  'chopped', 'minced', 'diced', 'sliced', 'ground', 'large', 'small', 'medium',
  'ripe', 'boneless', 'skinless', 'optional', 'taste', 'finely', 'roughly',
]);

// Turn "2 cups fresh chopped tomatoes" -> "tomatoes".
export function extractSearchTerm(ingredient) {
  if (!ingredient || typeof ingredient !== 'string') {
    return '';
  }
  const words = ingredient
    .toLowerCase()
    // strip anything in parentheses, e.g. "(optional)"
    .replace(/\([^)]*\)/g, ' ')
    // strip digits, fractions and punctuation
    .replace(/[0-9¼½¾⅓⅔⅛/.,;:]+/g, ' ')
    .split(/\s+/)
    .map(w => w.trim())
    .filter(Boolean)
    .filter(w => !STOP_WORDS.has(w));

  if (words.length === 0) {
    return '';
  }
  // Keep the last 1-2 significant words — usually the actual food noun.
  return words.slice(-2).join(' ');
}

export default extractSearchTerm;
