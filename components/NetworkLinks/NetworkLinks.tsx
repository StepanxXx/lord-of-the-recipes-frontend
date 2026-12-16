import Icon from '@/components/Icon/Icon';
import css from './NetworkLinks.module.css';

const NETWORKS = [
  {
    name: 'Facebook',
    icon: 'facebook',
    href: 'https://www.facebook.com/goITclub/',
  },
  {
    name: 'Instagram',
    icon: 'instagram',
    href: 'https://www.instagram.com/goitclub/',
  },
  { name: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/c/GoIT' },
];

export default function NetworkLinks() {
  return (
    <ul className={css.list}>
      {NETWORKS.map(({ name, icon, href }) => (
        <li key={name}>
          <a
            className={css.link}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
          >
            <Icon name={icon} size={20} />
          </a>
        </li>
      ))}
    </ul>
  );
}
