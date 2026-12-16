import Link from 'next/link';
import css from './PathInfo.module.css';

interface PathInfoProps {
  current: string;
}

export default function PathInfo({ current }: PathInfoProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={css.list}>
        <li className={css.item}>
          <Link className={css.link} href="/">
            Home
          </Link>
          <span aria-hidden="true">/</span>
        </li>
        <li className={css.current} aria-current="page">
          {current}
        </li>
      </ol>
    </nav>
  );
}
