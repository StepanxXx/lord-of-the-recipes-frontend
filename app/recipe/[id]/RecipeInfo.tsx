import type { RecipeFavorites } from '@/hooks/useRecipeFavorites';
import type { RecipeDetails } from '@/lib/api/recipes';
import RecipeIngredients from './RecipeIngredients';
import RecipeMainInfo from './RecipeMainInfo';
import RecipePreparation from './RecipePreparation';

interface RecipeInfoProps {
  recipe: RecipeDetails;
  favorites: RecipeFavorites;
}

export default function RecipeInfo({ recipe, favorites }: RecipeInfoProps) {
  const { id, ingredients, instructions } = recipe;

  return (
    <RecipeMainInfo recipe={recipe}>
      <RecipeIngredients ingredients={ingredients} />
      <RecipePreparation
        instructions={instructions}
        isFavorite={favorites.ids?.has(id) ?? false}
        isFavoriteDisabled={
          favorites.disabled || favorites.pendingIds.includes(id)
        }
        hasFavoriteError={favorites.hasError}
        onToggleFavorite={() => favorites.toggle(id)}
      />
    </RecipeMainInfo>
  );
}
