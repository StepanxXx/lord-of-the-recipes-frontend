import type { Metadata } from 'next';
import { getRecipe } from '@/lib/api/recipes';
import RecipeContent from './RecipeContent';

interface RecipePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: RecipePageProps): Promise<Metadata> {
  const { id } = await params;
  const recipe = await getRecipe(id, AbortSignal.timeout(5000)).catch(
    () => null
  );

  if (!recipe) return { title: 'Recipe' };

  return {
    title: recipe.title,
    description:
      recipe.description ??
      `Ingredients and cooking instructions for ${recipe.title}.`,
    openGraph: {
      type: 'article',
      siteName: 'Foodies',
      url: './',
      images: [{ url: recipe.thumb ?? '/opengraph-image', alt: recipe.title }],
    },
  };
}

export default async function RecipePage({ params }: RecipePageProps) {
  const { id } = await params;
  return <RecipeContent key={id} id={id} />;
}
