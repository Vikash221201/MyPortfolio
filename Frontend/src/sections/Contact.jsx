import { useState } from "react";
import { Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import ContactForm from "../components/ContactForm";
import SectionHeading from "../components/SectionHeading";
import { profile } from "../data/profile";

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  }

  return (
    <section className="content-section container contact-wrapper" id="contact">
      <SectionHeading
        number="06"
        label="CONTACT"
        titleLead="Open to software engineering"
        titleAccent="opportunities."
        description="Available for entry-level Software Developer, Java Backend, Full-Stack, and AI/ML roles. Send a message directly from your email to mine."
      />

      <div className="contact-layout">
        <div className="contact-info-panel">
          <h3>Direct Contact Information</h3>
          <p className="contact-info-intro">
            Recruiters, hiring managers, and engineering teams can reach me directly
            via email, phone, or GitHub.
          </p>

          <ul className="contact-detail-list" role="list">
            <li>
              <div className="contact-icon-box" aria-hidden="true">
                <Mail size={17} />
              </div>
              <div className="contact-detail-content">
                <span className="contact-detail-label">Email</span>
                <div className="contact-email-row">
                  <a href={`mailto:${profile.email}`} className="contact-detail-value">
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    className="copy-email-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={13} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </li>

            <li>
              <div className="contact-icon-box" aria-hidden="true">
                <Phone size={17} />
              </div>
              <div>
                <span className="contact-detail-label">Phone</span>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="contact-detail-value"
                >
                  {profile.phone}
                </a>
              </div>
            </li>

            <li>
              <div className="contact-icon-box" aria-hidden="true">
                <GithubIcon size={17} />
              </div>
              <div>
                <span className="contact-detail-label">GitHub</span>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-detail-value"
                >
                  {profile.githubHandle}
                </a>
              </div>
            </li>

            <li>
              <div className="contact-icon-box" aria-hidden="true">
                <MapPin size={17} />
              </div>
              <div>
                <span className="contact-detail-label">Location</span>
                <span className="contact-detail-value">{profile.location}</span>
              </div>
            </li>

            {profile.linkedinUrl ? (
              <li>
                <div className="contact-icon-box" aria-hidden="true">
                  <LinkedinIcon size={17} />
                </div>
                <div>
                  <span className="contact-detail-label">LinkedIn</span>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-detail-value"
                  >
                    View Profile
                  </a>
                </div>
              </li>
            ) : null}
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
