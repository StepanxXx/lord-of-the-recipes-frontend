'use client';

import Image from 'next/image';
import { useState } from 'react';
import { IMAGE_REMOTE_PATTERNS } from '@/lib/constants';

interface RecipeImageProps {
  src?: string;
  alt: string;
  sizes: string;
  fallback?: string;
  eager?: boolean;
}

function isSupportedSource(src: string) {
  if (src.startsWith('/') && !src.startsWith('//')) return true;

  const url = URL.parse(src);
  return IMAGE_REMOTE_PATTERNS.some(
    ({ protocol, hostname }) =>
      url?.protocol === `${protocol}:` && url.hostname === hostname
  );
}

export default function RecipeImage({
  src,
  alt,
  sizes,
  fallback,
  eager,
}: RecipeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const image =
    src && src !== failedSrc && isSupportedSource(src) ? src : fallback;

  if (!image) return null;

  return (
    <Image
      src={image}
      alt={alt}
      fill
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      onError={image === src ? () => setFailedSrc(src) : undefined}
    />
  );
}
