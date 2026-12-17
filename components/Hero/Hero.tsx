import Image from 'next/image';
import css from './Hero.module.css';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className={css.hero}>
      <div className={`container ${css.heroContainer}`}>
        <div className={css.content}>
          <h1 className={css.title}>Improve&nbsp;Your Culinary Talents</h1>
          <p className={css.description}>
            Amazing recipes for beginners in the world of cooking, enveloping
            you in the aromas and tastes of various cuisines.
          </p>
          <Link
            href="/recipe/add"
            className={css.linkBtn}
            aria-label="Add recipe"
          >
            Add&nbsp;recipe
          </Link>
          <div className={css.heroImgs}>
            <div className={css.heroSmallImgWrapper}>
              <Image
                src="/hero-small.avif"
                alt="Tiramisu dessert in a glass with cocoa powder and blueberries on a white plate"
                preload={true}
                fill
                sizes="(min-width: 768px) 128px, 77px"
                loading="eager"
                decoding="sync"
              />
            </div>
            <div className={css.heroBigImgWrapper}>
              <Image
                src="/hero-big.avif"
                alt="Sliced Beef Wellington in golden puff pastry on a wooden cutting board"
                preload={true}
                fill
                sizes="(min-width: 768px) 302px, 190px"
                loading="eager"
                decoding="sync"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
