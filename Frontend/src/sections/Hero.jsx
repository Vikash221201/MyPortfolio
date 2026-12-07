import { ArrowDownRight, Mail, MapPin, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import ResumeButton from "../components/ResumeButton";
import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section className="hero-section container" id="home">
      <div className="hero-content">
        <div className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          <span>{profile.availabilityBadge}</span>
        </div>

        <p className="hero-greeting">{profile.hero.greeting}</p>

        <h1 className="hero-title">
          Building Software Solutions with{" "}
          <span className="accent-text">Code, Logic and Innovation.</span>
        </h1>

        <p className="hero-supporting">{profile.hero.supportingText}</p>
        <p className="hero-intro">{profile.hero.introParagraph}</p>

        <div className="hero-meta">
          <span className="hero-location">
            <MapPin size={15} className="accent-text" aria-hidden="true" />
            <span>{profile.shortLocation}</span>
          </span>
          <span className="meta-separator" aria-hidden="true">·</span>
          <span className="hero-positioning">{profile.roleTitle}</span>
        </div>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            <span>Explore Projects</span>
            <ArrowDownRight size={16} aria-hidden="true" />
          </a>

          <ResumeButton className="btn btn-secondary" label="Download Resume" />

          <a href="#contact" className="btn btn-outline">
            <Mail size={15} aria-hidden="true" />
            <span>Contact Me</span>
          </a>
        </div>

        <div className="hero-socials">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <GithubIcon size={16} />
            <span>{profile.githubHandle}</span>
          </a>

          {profile.linkedinUrl ? (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <LinkedinIcon size={16} />
              <span>LinkedIn</span>
            </a>
          ) : null}
        </div>
      </div>

      <div className="hero-visual" aria-label="Developer Profile Summary Card">
        <div className="profile-card">
          <div className="profile-card-header">
            <div className="profile-card-tag">
              <Terminal size={14} className="accent-text" aria-hidden="true" />
              <span>DEVELOPER PROFILE</span>
            </div>
            <span className="profile-status-badge">Fresher · Entry-Level</span>
          </div>

          <div className="profile-identity">
            <div className="profile-monogram" aria-hidden="true">
              <span>{profile.initials}</span>
            </div>
            <div>
              <h2 className="profile-name">{profile.fullName}</h2>
              <p className="profile-degree">MCA Student · Brainware University</p>
            </div>
          </div>

          <div className="profile-divider" />

          <dl className="profile-spec-list">
            <div className="profile-spec-row">
              <dt>Primary Focus</dt>
              <dd>Java Backend &amp; Full-Stack</dd>
            </div>
            <div className="profile-spec-row">
              <dt>Core Stack</dt>
              <dd>Spring Boot · MERN · Python</dd>
            </div>
            <div className="profile-spec-row">
              <dt>Architecture</dt>
              <dd>Microservices · Kafka · Docker</dd>
            </div>
            <div className="profile-spec-row">
              <dt>Academic Record</dt>
              <dd>MCA 9.28 SGPA · BCA 9.58 CGPA</dd>
            </div>
            <div className="profile-spec-row">
              <dt>Location</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>

          <div className="profile-card-footer">
            <span>JAVA · SPRING BOOT · MERN · ML</span>
            <a href="#projects" className="profile-card-link">
              5 Projects →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
