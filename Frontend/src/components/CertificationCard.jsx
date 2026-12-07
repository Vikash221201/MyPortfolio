import { Award, ExternalLink } from "lucide-react";

export default function CertificationCard({ certification }) {
  return (
    <article className="cert-card">
      <div className="cert-card-top">
        <div className="cert-icon-box" aria-hidden="true">
          <Award size={18} />
        </div>
        <span className="cert-category-badge">{certification.category}</span>
      </div>

      <h3 className="cert-title">{certification.title}</h3>
      <p className="cert-issuer">{certification.issuer}</p>

      <div className="cert-footer">
        {certification.credentialUrl ? (
          <a
            href={certification.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cert-link"
          >
            <span>View Credential</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        ) : (
          <span className="cert-placeholder-note">
            Credential link configurable
          </span>
        )}
      </div>
    </article>
  );
}
