export default function SectionHeading({ number, label, titleLead, titleAccent, description }) {
  return (
    <div className="section-heading">
      <p className="section-label">
        {number} — {label}
      </p>
      <h2>
        {titleLead}{" "}
        {titleAccent && <span className="accent-text">{titleAccent}</span>}
      </h2>
      {description && <p className="section-subtitle">{description}</p>}
    </div>
  );
}
