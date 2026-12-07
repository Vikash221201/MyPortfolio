import CertificationCard from "../components/CertificationCard";
import SectionHeading from "../components/SectionHeading";
import { certificationsList } from "../data/certifications";

export default function Certifications() {
  return (
    <section className="content-section container" id="certifications">
      <SectionHeading
        number="05"
        label="TRAINING & CERTIFICATIONS"
        titleLead="Structured training and"
        titleAccent="coursework."
        description="Industry training and NPTEL certifications supporting full-stack development, Python data science, software engineering, and machine learning."
      />

      <div className="certifications-grid">
        {certificationsList.map((certification) => (
          <CertificationCard
            key={certification.id}
            certification={certification}
          />
        ))}
      </div>
    </section>
  );
}
