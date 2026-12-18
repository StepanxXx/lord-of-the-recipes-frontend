import Link from 'next/link';
import css from './Logo.module.css';

interface LogoProps {
  onClick?: () => void;
}

export default function Logo({ onClick }: LogoProps) {
  return (
    <Link href="/" className={css.logo} onClick={onClick}>
      foodies
    </Link>
  );
}
