import { GraduationCap } from "lucide-react";

export default function EducationTimeline({ items }) {
  return (
    <div className="education-timeline">
      {items.map((item) => (
        <article
          key={item.id}
          className={
            item.isHighlighted
              ? "timeline-card timeline-card-highlighted"
              : "timeline-card"
          }
        >
          <div className="timeline-marker" aria-hidden="true">
            <span className="timeline-dot" />
          </div>

          <div className="timeline-content">
            <div className="timeline-meta-row">
              <span className="timeline-period">{item.period}</span>
              <span className="timeline-level-badge">{item.level}</span>
            </div>

            <div className="timeline-title-row">
              <div>
                <h3>{item.degree}</h3>
                <p className="timeline-institution">
                  <GraduationCap size={16} aria-hidden="true" />
                  <span>{item.institution}</span>
                </p>
              </div>

              <div className="timeline-score-box">
                <span className="score-label">{item.scoreLabel}</span>
                <strong className="score-value">{item.scoreValue}</strong>
              </div>
            </div>

            {item.details && <p className="timeline-details">{item.details}</p>}
          </div>
        </article>
      ))}
    </div>
  );
}
