import { unstable_cache } from 'next/cache';
import { getAreas } from '@/lib/api/areas';
import { getCategories } from '@/lib/api/categories';
import { getIngredients } from '@/lib/api/ingredients';
import { getTestimonials } from '@/lib/api/testimonials';

const STATIC_LIST_REVALIDATE_SECONDS = 3600;

const fetchCachedCategories = unstable_cache(
  () => getCategories(),
  ['categories'],
  { revalidate: STATIC_LIST_REVALIDATE_SECONDS }
);

const fetchCachedAreas = unstable_cache(() => getAreas(), ['areas'], {
  revalidate: STATIC_LIST_REVALIDATE_SECONDS,
});

const fetchCachedIngredients = unstable_cache(
  () => getIngredients(),
  ['ingredients'],
  { revalidate: STATIC_LIST_REVALIDATE_SECONDS }
);

const fetchCachedTestimonials = unstable_cache(
  () => getTestimonials(),
  ['testimonials'],
  { revalidate: STATIC_LIST_REVALIDATE_SECONDS }
);

// Catch outside unstable_cache so failed requests do not cache fallback values.
export const getCachedCategories = () =>
  fetchCachedCategories().catch(() => []);

export const getCachedAreas = () => fetchCachedAreas().catch(() => undefined);

export const getCachedIngredients = () =>
  fetchCachedIngredients().catch(() => undefined);

export const getCachedTestimonials = () =>
  fetchCachedTestimonials().catch(() => []);
