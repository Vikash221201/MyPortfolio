import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data/profile";
import ResumeButton from "./ResumeButton";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0.05,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function handleNavClick() {
    setMobileMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Primary Navigation">
        <a href="#home" className="brand-logo" aria-label={`${profile.fullName} Home`}>
          VK<span className="accent-text">.</span>
        </a>

        <ul className="nav-links" role="list">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeSection === item.id ? "nav-link active" : "nav-link"}
                aria-current={activeSection === item.id ? "page" : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <ResumeButton
            className="btn btn-outline btn-sm nav-resume-btn"
            label="Download Resume"
            compact
          />
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <ul className="mobile-nav-list container" role="list">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={
                    activeSection === item.id ? "mobile-nav-link active" : "mobile-nav-link"
                  }
                  onClick={handleNavClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="mobile-drawer-cta">
              <ResumeButton
                className="btn btn-primary btn-full"
                label="Download Resume"
                compact
              />
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
