import YarnBall from './YarnBall';

// The signature running stitch: a dashed gold thread with a
// ball of yarn at its center, drawn between sections.
export default function StitchDivider() {
  return (
    <div className="stitch-divider" aria-hidden="true">
      <span className="stitch-ball">
        <YarnBall size={30} />
      </span>
    </div>
  );
}
