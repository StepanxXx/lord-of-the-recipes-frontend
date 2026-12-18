import MainTitle from '@/components/MainTitle/MainTitle';
import Subtitle from '@/components/Subtitle/Subtitle';
import { getCachedTestimonials } from '@/lib/api/serverCache';
import TestimonialsSlider from './TestimonialsSlider';
import css from './Testimonials.module.css';

export default async function Testimonials() {
  const testimonials = await getCachedTestimonials();

  if (testimonials.length === 0) return null;

  return (
    <section className={css.section}>
      <div className="container">
        <div className={css.heading}>
          <Subtitle>What our customer say</Subtitle>
          <MainTitle as="h2">Testimonials</MainTitle>
        </div>
        <TestimonialsSlider testimonials={testimonials} />
      </div>
    </section>
  );
}
