import YarnBall from './YarnBall';

const FRAMES = [
  'The first finished piece gets this frame of honor.',
  'Saving this spot for something soft and green.',
  'Room here for a sweater worth showing off.',
  'A blanket-in-progress will rest here soon.',
  'This frame is waiting on a hat with a story.',
  'Reserved for whatever comes off the needles next.',
];

// Placeholder gallery: empty frames with a stitched border that
// still look like a yarn-shop window. Photos drop in later.
export default function Gallery() {
  return (
    <div className="gallery-grid">
      {FRAMES.map((caption) => (
        <div className="gallery-frame" key={caption}>
          <YarnBall size={44} />
          <p>{caption}</p>
        </div>
      ))}
    </div>
  );
}
