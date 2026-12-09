/** Compact, text-only inner-page heading (no image, no breadcrumbs, no eyebrow). */
export default function PageHead({ title, lead, children, id }) {
  return (
    <section className="page-head" id={id}>
      <div className="wrap page-head__inner">
        <div className="page-head__text" data-reveal>
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
        </div>
        {children && <div className="page-head__aside" data-reveal>{children}</div>}
      </div>
    </section>
  );
}
