import type { Metadata } from 'next';

import AddRecipeForm from '@/components/AddRecipeForm/AddRecipeForm';
import MainTitle from '@/components/MainTitle/MainTitle';
import PathInfo from '@/components/PathInfo/PathInfo';
import Subtitle from '@/components/Subtitle/Subtitle';

import css from './AddRecipePage.module.css';

export const metadata: Metadata = {
  title: 'Add recipe',
  description:
    'Share your own recipe on Foodies: add a photo, ingredients, cooking time, and step-by-step instructions.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AddRecipePage() {
  return (
    <section className={css.section}>
      <div className="container">
        <div className={css.header}>
          <PathInfo current="Add recipe" />
          <MainTitle>Add recipe</MainTitle>
          <Subtitle>
            Reveal your culinary art, share your favorite recipe and create
            gastronomic masterpieces with us.
          </Subtitle>
        </div>
        <AddRecipeForm />
      </div>
    </section>
  );
}
