// One card shape for every kind of listing on the site:
// shops, clubs, events, patterns, channels, collections, and
// the someday-a-shop routes. Items without a URL in the content
// pack simply render without links — never a guessed link.
export default function InfoCard({ item }) {
  const meta = [];
  if (item.address) meta.push({ label: 'Find it', value: item.address });
  if (item.phone) meta.push({ label: 'Call', value: item.phone });
  if (item.schedule) meta.push({ label: 'When', value: item.schedule });
  if (item.place) meta.push({ label: 'Where', value: item.place });
  if (item.when) meta.push({ label: 'When', value: item.when });

  return (
    <article className="card">
      {item.area && <span className="card-area">{item.area}</span>}
      <h3>{item.name}</h3>
      {item.subtitle && <p className="card-subtitle">{item.subtitle}</p>}
      {item.designer && <p className="card-subtitle">by {item.designer}</p>}
      {item.tags && (
        <div className="tag-row">
          {item.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      )}
      {item.flag && <p className="flag">{item.flag}</p>}
      <p className="card-blurb">{item.blurb}</p>
      {meta.map((m) => (
        <p className="card-meta" key={m.label + m.value}>
          <span className="meta-label">{m.label}</span>
          {m.value}
        </p>
      ))}
      {item.note && <p className="card-note">{item.note}</p>}
      {item.links && item.links.length > 0 && (
        <div className="card-links">
          {item.links.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
