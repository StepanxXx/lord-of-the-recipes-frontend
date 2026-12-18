'use client';

import { useEffect, useState } from 'react';
import Icon from '@/components/Icon/Icon';
import type { Testimonial } from '@/lib/api/testimonials';
import css from './Testimonials.module.css';

const SLIDE_INTERVAL_MS = 5000;

interface TestimonialsSliderProps {
  testimonials: Testimonial[];
}

export default function TestimonialsSlider({
  testimonials,
}: TestimonialsSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = testimonials.length;

  useEffect(() => {
    if (count < 2) return;

    const timeout = window.setTimeout(() => {
      setActiveIndex(index => (index + 1) % count);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearTimeout(timeout);
  }, [activeIndex, count]);

  const currentIndex = activeIndex % count;

  return (
    <div className={css.slider} role="group" aria-label="Customer reviews">
      <Icon name="quotes" size={40} className={css.quotes} />
      <div className={css.slides}>
        {testimonials.map(({ id, testimonial, owner }, index) => (
          <figure
            key={id}
            className={css.slide}
            aria-hidden={index !== currentIndex}
          >
            <blockquote className={css.quote}>{testimonial}</blockquote>
            <figcaption className={css.author}>{owner.name}</figcaption>
          </figure>
        ))}
      </div>
      {count > 1 && (
        <div className={css.pagination} aria-label="Review pagination">
          {testimonials.map(({ id }, index) => (
            <button
              key={id}
              type="button"
              className={css.dot}
              aria-label={`Show review ${index + 1} of ${count}`}
              aria-current={index === currentIndex ? 'true' : undefined}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
