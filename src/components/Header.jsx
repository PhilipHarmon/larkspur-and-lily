import { SITE_NAME } from '../config';
import YarnBall from './YarnBall';

const NAV = [
  { href: '#around-raleigh', label: 'Around Raleigh' },
  { href: '#stitch-together', label: 'Stitch Together' },
  { href: '#calendar', label: 'Calendar' },
  { href: '#projects', label: 'Project Ideas' },
  { href: '#learn', label: 'Learn & Watch' },
  { href: '#her-needles', label: 'From Her Needles' },
  { href: '#someday-shop', label: 'Someday, a Shop' },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="measure header-inner">
        <a className="brand" href="#top">
          <YarnBall size={36} />
          <span className="brand-name">{SITE_NAME}</span>
        </a>
        <nav className="site-nav" aria-label="Sections">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
