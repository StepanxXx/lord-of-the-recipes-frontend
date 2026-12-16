import Copyright from '@/components/Copyright/Copyright';
import Logo from '@/components/Logo/Logo';
import NetworkLinks from '@/components/NetworkLinks/NetworkLinks';
import css from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={`container ${css.top}`}>
        <Logo />
        <NetworkLinks />
      </div>
      <div className={css.bottom}>
        <Copyright initialYear={new Date().getFullYear()} />
      </div>
    </footer>
  );
}
