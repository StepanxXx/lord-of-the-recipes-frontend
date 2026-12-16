'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import css from './Nav.module.css';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/recipe/add', label: 'Add recipe' },
];

interface NavProps {
  variant?: 'header' | 'menu';
  onNavigate?: () => void;
}

export default function Nav({ variant = 'header', onNavigate }: NavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main">
      <ul className={`${css.list} ${css[variant]}`}>
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className={`${css.link} ${pathname === href ? css.active : ''}`}
              aria-current={pathname === href ? 'page' : undefined}
              onClick={onNavigate}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
