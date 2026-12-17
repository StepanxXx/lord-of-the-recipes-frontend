import RecipeContent from './RecipeContent';

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <RecipeContent key={id} id={id} />;
}
