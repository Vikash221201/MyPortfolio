import EducationTimeline from "../components/EducationTimeline";
import SectionHeading from "../components/SectionHeading";
import { educationList } from "../data/education";

export default function Education() {
  return (
    <section className="content-section container" id="education">
      <SectionHeading
        number="04"
        label="EDUCATION"
        titleLead="Academic foundation and"
        titleAccent="consistent performance."
        description="Postgraduate and undergraduate computer applications degrees alongside secondary academic qualifications."
      />

      <EducationTimeline items={educationList} />
    </section>
  );
}
