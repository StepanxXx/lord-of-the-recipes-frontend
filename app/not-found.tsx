import Link from 'next/link';
import MainTitle from '@/components/MainTitle/MainTitle';
import css from './not-found.module.css';

export default function NotFound() {
  return (
    <section className={`container ${css.section}`}>
      <MainTitle>Page not found</MainTitle>
      <Link href="/" className={css.link}>
        Back to home
      </Link>
    </section>
  );
}
