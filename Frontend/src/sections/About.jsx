import SectionHeading from "../components/SectionHeading";
import { profile } from "../data/profile";

export default function About() {
  const { about } = profile;

  return (
    <section className="content-section container" id="about">
      <SectionHeading
        number="01"
        label="ABOUT ME"
        titleLead={about.headingLead}
        titleAccent={about.headingAccent}
        description={about.subtitle}
      />

      <div className="about-grid">
        <div className="about-narrative-card">
          <h3>Academic Grounding &amp; Engineering Interests</h3>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="about-highlights-grid">
          {about.highlights.map((item) => (
            <div key={item.label} className="about-highlight-card">
              <span className="highlight-label">{item.label}</span>
              <strong className="highlight-value">{item.value}</strong>
              <p className="highlight-detail">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
