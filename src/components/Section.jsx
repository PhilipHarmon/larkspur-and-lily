export default function Section({ id, kicker, title, intro, children }) {
  return (
    <section className="section" id={id}>
      <div className="measure">
        <div className="section-head">
          {kicker && <p className="section-kicker">{kicker}</p>}
          <h2>{title}</h2>
          {intro && <p className="section-intro">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
