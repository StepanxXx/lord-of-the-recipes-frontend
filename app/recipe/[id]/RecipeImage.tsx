import { useState, type ComponentProps } from 'react';

type RecipeImageProps = Omit<
  ComponentProps<'img'>,
  'src' | 'alt' | 'onError'
> & {
  src?: string;
  alt: string;
};

export default function RecipeImage({ src, alt, ...props }: RecipeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || src === failedSrc) {
    return null;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- Preserve API image URLs and the existing fallback.
    <img {...props} src={src} alt={alt} onError={() => setFailedSrc(src)} />
  );
}
