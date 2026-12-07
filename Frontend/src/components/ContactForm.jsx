import { useState } from "react";
import { AlertCircle, CheckCircle2, ExternalLink, Mail } from "lucide-react";
import { profile } from "../data/profile";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validateForm(values) {
  const errors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = "Please enter your email address.";
  }

  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = "Please provide a brief subject (at least 3 characters).";
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please enter a message (at least 10 characters).";
  }

  return errors;
}

function buildEmailLinks(values) {
  const cleanName = values.name.trim();
  const cleanEmail = values.email.trim();
  const cleanSubject = values.subject.trim();
  const bodyText = `Hi Vikash,\n\n${values.message.trim()}\n\n--\n${cleanName}\n${cleanEmail}`;

  const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
    cleanSubject
  )}&body=${encodeURIComponent(bodyText)}`;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}&su=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(bodyText)}`;

  return { mailtoUrl, gmailUrl };
}

export default function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status) {
      setStatus(null);
    }
  }

  function validateAndPrepare() {
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: "error",
        text: "Please complete the highlighted fields before opening your email client.",
      });
      return null;
    }
    return buildEmailLinks(formData);
  }

  function handleMailtoSubmit(event) {
    event.preventDefault();
    const links = validateAndPrepare();
    if (!links) return;

    window.location.href = links.mailtoUrl;
    setStatus({
      type: "success",
      text: `Your default email app is opening with a draft addressed to ${profile.email}. If it did not open, use "Open in Gmail" below.`,
    });
  }

  function handleGmailClick() {
    const links = validateAndPrepare();
    if (!links) return;

    window.open(links.gmailUrl, "_blank", "noopener,noreferrer");
    setStatus({
      type: "success",
      text: `Opened a pre-filled Gmail compose window addressed to ${profile.email}.`,
    });
  }

  return (
    <div className="contact-form-card">
      <div className="composer-header">
        <h3>Send an Email Directly</h3>
        <p>
          Fill in your details and message below to open a pre-filled draft from
          your email to <span className="accent-text">{profile.email}</span>.
        </p>
      </div>

      <form onSubmit={handleMailtoSubmit} noValidate className="contact-form">
        <div className="form-row-two">
          <div className="form-field">
            <label htmlFor="contact-name">
              Your Name <span className="required-mark">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Recruiter or Hiring Manager Name"
              value={formData.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
            />
            {errors.name && (
              <span id="contact-name-error" className="field-error">
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">
              Your Email <span className="required-mark">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="name@company.com"
              value={formData.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
            />
            {errors.email && (
              <span id="contact-email-error" className="field-error">
                {errors.email}
              </span>
            )}
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="contact-subject">
            Subject <span className="required-mark">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            placeholder="e.g., Entry-Level Software Developer Opportunity"
            value={formData.subject}
            onChange={handleChange}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          />
          {errors.subject && (
            <span id="contact-subject-error" className="field-error">
              {errors.subject}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-message">
            Message <span className="required-mark">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows="4"
            placeholder="Share details about the role, interview schedule, or team inquiry..."
            value={formData.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
          />
          {errors.message && (
            <span id="contact-message-error" className="field-error">
              {errors.message}
            </span>
          )}
        </div>

        {status && (
          <div
            className={`form-status form-status-${status.type}`}
            role="status"
            aria-live="polite"
          >
            {status.type === "error" ? (
              <AlertCircle size={17} aria-hidden="true" />
            ) : (
              <CheckCircle2 size={17} aria-hidden="true" />
            )}
            <div className="form-status-body">
              <p>{status.text}</p>
            </div>
          </div>
        )}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            <Mail size={15} aria-hidden="true" />
            <span>Send via Email App</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleGmailClick}
          >
            <ExternalLink size={15} aria-hidden="true" />
            <span>Open in Gmail</span>
          </button>
        </div>
      </form>
    </div>
  );
}
