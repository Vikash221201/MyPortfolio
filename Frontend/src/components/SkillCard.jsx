import { Code2, Cpu, Database, Layout, Server, Wrench } from "lucide-react";

const iconMap = {
  Code2,
  Layout,
  Server,
  Database,
  Cpu,
  Wrench,
};

export default function SkillCard({ category }) {
  const Icon = iconMap[category.iconName] || Code2;

  return (
    <article className="skill-category-card">
      <div className="skill-card-header">
        <div className="skill-icon-box" aria-hidden="true">
          <Icon size={20} />
        </div>
        <div>
          <h3>{category.title}</h3>
          <p className="skill-card-desc">{category.description}</p>
        </div>
      </div>

      <ul className="skill-pill-list" role="list">
        {category.items.map((item) => (
          <li key={item} className="skill-pill">
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
