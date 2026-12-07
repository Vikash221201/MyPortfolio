import { useEffect } from "react";
import { createPortal } from "react-dom";
import {
  CheckCircle2,
  Container,
  Database,
  ExternalLink,
  Lock,
  Radio,
  Server,
  X,
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import {
  CnnWorkflowDiagram,
  MicroservicesArchitectureDiagram,
} from "./ProjectVisuals";

export default function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const details = project.architectureDetails || {};

  return createPortal(
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="project-modal" onClick={(e) => e.stopPropagation()}>
        <div className="project-modal-header">
          <div>
            <span className="modal-category-label">
              {project.number} · {project.category}
            </span>
            <h2 id="project-modal-title">{project.title}</h2>
          </div>

          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} />
          </button>
        </div>

        <div className="project-modal-body">
          <section className="modal-section">
            <h3>System Overview &amp; Problem Statement</h3>
            <p className="modal-lead">{project.overview}</p>
            <div className="modal-callout">
              <strong>Problem Being Addressed:</strong> {project.problem}
            </div>
            {details.systemOverview && (
              <p className="modal-paragraph">{details.systemOverview}</p>
            )}
          </section>

          {/* Architecture Diagrams for Project 1 and Project 2 */}
          {project.id === "ecommerce-microservices" && (
            <section className="modal-section">
              <h3>Microservices Architecture Diagram</h3>
              <MicroservicesArchitectureDiagram />
            </section>
          )}

          {project.id === "rice-leaf-disease-detection" && (
            <section className="modal-section">
              <h3>System Workflow Diagram</h3>
              <CnnWorkflowDiagram />
            </section>
          )}

          {/* Microservices Deep Dive */}
          {details.services && (
            <section className="modal-section">
              <h3 className="modal-heading-icon">
                <Server size={18} className="accent-text" aria-hidden="true" />
                <span>Service Responsibilities (6 Microservices)</span>
              </h3>
              <div className="modal-grid-2">
                {details.services.map((service) => (
                  <div key={service.name} className="modal-info-card">
                    <h4>{service.name}</h4>
                    <p>{service.role}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {details.authFlow && (
            <section className="modal-section">
              <h3 className="modal-heading-icon">
                <Lock size={18} className="accent-text" aria-hidden="true" />
                <span>Authentication &amp; Authorization (Spring Security + JWT + BCrypt)</span>
              </h3>
              <ul className="modal-bullet-list" role="list">
                {details.authFlow.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={15} className="accent-text shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {details.kafkaFlow && (
            <section className="modal-section">
              <h3 className="modal-heading-icon">
                <Radio size={18} className="accent-text" aria-hidden="true" />
                <span>Apache Kafka Event-Driven Communication Flow</span>
              </h3>
              <ul className="modal-bullet-list" role="list">
                {details.kafkaFlow.map((step) => (
                  <li key={step}>
                    <CheckCircle2 size={15} className="accent-text shrink-0" aria-hidden="true" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {(details.databaseArchitecture || details.dockerOverview) && (
            <section className="modal-section modal-grid-2">
              {details.databaseArchitecture && (
                <div className="modal-info-card">
                  <h4 className="modal-heading-icon">
                    <Database size={16} className="accent-text" aria-hidden="true" />
                    <span>Database-per-Service Architecture</span>
                  </h4>
                  <p>{details.databaseArchitecture}</p>
                </div>
              )}

              {details.dockerOverview && (
                <div className="modal-info-card">
                  <h4 className="modal-heading-icon">
                    <Container size={16} className="accent-text" aria-hidden="true" />
                    <span>Docker &amp; Docker Compose Overview</span>
                  </h4>
                  <p>{details.dockerOverview}</p>
                </div>
              )}
            </section>
          )}

          {/* CNN Workflow Breakdown */}
          {details.workflowSteps && (
            <section className="modal-section">
              <h3>End-to-End Prediction Workflow</h3>
              <div className="modal-grid-2">
                {details.workflowSteps.map((wf) => (
                  <div key={wf.step} className="modal-info-card">
                    <span className="modal-step-num">Step {wf.step}</span>
                    <h4>{wf.title}</h4>
                    <p>{wf.detail}</p>
                  </div>
                ))}
              </div>
              {details.integrationNotes && (
                <p className="modal-paragraph mt-sm">{details.integrationNotes}</p>
              )}
            </section>
          )}

          {/* Module Breakdown for Projects 3, 4, 5 */}
          {details.modules && (
            <section className="modal-section">
              <h3>Key Modules &amp; Implementation</h3>
              <div className="modal-grid-2">
                {details.modules.map((mod) => (
                  <div key={mod.name} className="modal-info-card">
                    <h4>{mod.name}</h4>
                    <p>{mod.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Features & Highlights */}
          <section className="modal-section">
            <h3>Implemented Features &amp; Technical Highlights</h3>
            <ul className="modal-bullet-list" role="list">
              {[...project.features, ...project.highlights].map((item) => (
                <li key={item}>
                  <CheckCircle2 size={15} className="accent-text shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="modal-section">
            <h3>Technology Stack</h3>
            <div className="project-tech-stack">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="project-modal-footer">
          <div className="modal-links">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <GithubIcon size={15} />
                <span>View on GitHub</span>
              </a>
            ) : (
              <span className="repo-placeholder-tag">
                <GithubIcon size={14} />
                <span>Repository link configurable in src/data/projects.js</span>
              </span>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            Close Details
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
