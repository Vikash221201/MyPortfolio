import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { ProjectCardVisual } from "./ProjectVisuals";

export default function ProjectCard({ project, onOpenDetails }) {
  const isFeatured = project.featured;

  return (
    <article
      className={
        isFeatured ? "project-card project-card-featured" : "project-card"
      }
    >
      <div className="project-card-top">
        <div className="project-meta-left">
          <span className="project-number">{project.number}</span>
          <span className="project-category">{project.category}</span>
        </div>
        {isFeatured && (
          <span className="featured-pill">
            <Layers size={13} aria-hidden="true" />
            <span>Featured Architecture</span>
          </span>
        )}
      </div>

      <ProjectCardVisual visualType={project.visualType} title={project.title} />

      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-overview">{project.overview}</p>

        <div className="project-problem-box">
          <span className="project-sub-label">Problem Addressed</span>
          <p>{project.problem}</p>
        </div>

        <div className="project-highlights-wrap">
          <span className="project-sub-label">Key Features &amp; Implementation</span>
          <ul className="project-feature-list" role="list">
            {project.features.slice(0, isFeatured ? 5 : 3).map((feature) => (
              <li key={feature}>
                <CheckCircle2 size={14} className="accent-text shrink-0" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="project-tech-stack" aria-label="Technology Stack">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="project-card-footer">
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => onOpenDetails(project)}
        >
          <span>View Technical Details</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>

        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
            <GithubIcon size={15} />
            <span>Repository</span>
          </a>
        ) : (
          <span className="repo-placeholder-tag" title="Repository link can be configured in src/data/projects.js">
            <GithubIcon size={14} />
            <span>Repo link configurable</span>
          </span>
        )}
      </div>
    </article>
  );
}
