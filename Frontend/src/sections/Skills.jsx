import SectionHeading from "../components/SectionHeading";
import SkillCard from "../components/SkillCard";
import { skillCategories } from "../data/skills";

export default function Skills() {
  return (
    <section className="content-section container" id="skills">
      <SectionHeading
        number="02"
        label="TECHNICAL SKILLS"
        titleLead="Technologies and engineering"
        titleAccent="fundamentals."
        description="Skills grouped across languages, frontend, backend, databases, core CS concepts, and DevOps tooling from my academic and project work."
      />

      <div className="skills-category-grid">
        {skillCategories.map((category) => (
          <SkillCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
