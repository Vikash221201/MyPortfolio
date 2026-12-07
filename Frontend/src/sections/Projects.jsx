import { useEffect, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import ProjectDetailModal from "../components/ProjectDetailModal";
import SectionHeading from "../components/SectionHeading";
import { projectsList } from "../data/projects";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    function syncFromHash() {
      const hash = window.location.hash;
      if (hash.startsWith("#project=")) {
        const projectId = hash.replace("#project=", "");
        const match = projectsList.find((p) => p.id === projectId);
        if (match) {
          setSelectedProject(match);
        }
      }
    }

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  function handleOpenDetails(project) {
    setSelectedProject(project);
    window.history.replaceState(null, "", `#project=${project.id}`);
  }

  function handleCloseDetails() {
    setSelectedProject(null);
    if (window.location.hash.startsWith("#project=")) {
      window.history.replaceState(null, "", "#projects");
    }
  }

  const featuredProject = projectsList.find((project) => project.featured);
  const otherProjects = projectsList.filter((project) => !project.featured);

  return (
    <section className="content-section container" id="projects">
      <SectionHeading
        number="03"
        label="SELECTED PROJECTS"
        titleLead="Engineering work and"
        titleAccent="system architecture."
        description="Practical projects spanning Spring Boot microservices, CNN-based machine learning, MERN full-stack systems, and responsive frontend development."
      />

      {featuredProject && (
        <div className="featured-project-wrapper">
          <ProjectCard
            project={featuredProject}
            onOpenDetails={handleOpenDetails}
          />
        </div>
      )}

      <div className="projects-grid">
        {otherProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpenDetails={handleOpenDetails}
          />
        ))}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={handleCloseDetails}
      />
    </section>
  );
}
