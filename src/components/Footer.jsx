import { SITE_NAME, SITE_TAGLINE } from '../config';
import StitchDivider from './StitchDivider';

export default function Footer() {
  return (
    <footer className="site-footer">
      <StitchDivider />
      <div className="measure">
        <p className="footer-name">{SITE_NAME}</p>
        <p>{SITE_TAGLINE} · For Jess</p>
        <p className="made-with">Made with love, after bedtime.</p>
      </div>
    </footer>
  );
}
