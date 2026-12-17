export type RecipeCategory = {
  id: string;
  name: string;
};

export type RecipeArea = {
  id: string;
  name: string;
};

export type Ingredient = {
  id: string;
  name: string | null;
  img: string | null;
};

export interface AddedIngredient {
  id: string;
  measure: string;
}

export interface AddRecipeFormValues {
  thumb: File | null;
  title: string;
  description: string;
  category: string;
  area: string;
  time: number;
  instructions: string;
  ingredients: AddedIngredient[];
}

export interface RecipeDraft {
  values: AddRecipeFormValues & { thumb: null };
  ingredientId: string;
  measure: string;
}
