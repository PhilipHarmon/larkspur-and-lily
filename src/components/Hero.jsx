import { SITE_NAME, SITE_TAGLINE, SITE_SUBTITLE } from '../config';
import YarnBall from './YarnBall';

export default function Hero() {
  return (
    <div className="hero" id="top">
      <div className="measure hero-grid">
        <div>
          <p className="hero-kicker">For Jess, who makes warm things</p>
          <h1>{SITE_NAME}</h1>
          <p className="hero-tagline">{SITE_TAGLINE}</p>
          <p className="hero-sub">{SITE_SUBTITLE}</p>
          <span className="hero-for">Cast on with love, Christmas 2026</span>
        </div>
        <div className="photo-frame" role="img" aria-label="A framed space waiting for a photo of Jess knitting">
          <YarnBall size={72} />
          <p className="frame-title">Jess at her needles</p>
          <p>
            A favorite photo of Jess mid-project belongs in this frame — it&rsquo;s being saved for
            exactly that.
          </p>
        </div>
      </div>
    </div>
  );
}
