import type { RecipeDetails } from '@/lib/api/recipes';
import RecipeIngredients from './RecipeIngredients';
import RecipeMainInfo from './RecipeMainInfo';
import RecipePreparation from './RecipePreparation';

interface RecipeInfoProps {
  recipe: RecipeDetails;
}

export default function RecipeInfo({ recipe }: RecipeInfoProps) {
  const { ingredients, instructions } = recipe;

  return (
    <RecipeMainInfo recipe={recipe}>
      <RecipeIngredients ingredients={ingredients} />
      <RecipePreparation instructions={instructions} />
    </RecipeMainInfo>
  );
}
