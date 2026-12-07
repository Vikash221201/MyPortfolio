import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FileDown, Info, X } from "lucide-react";
import { profile } from "../data/profile";

/**
 * Checks whether the configured resume PDF actually exists as a PDF asset
 * (avoiding Vite SPA fallback returning index.html as a corrupted PDF).
 */
export default function ResumeButton({ className = "btn btn-secondary", label = "Download Resume", compact = false }) {
  const [showMissingNotice, setShowMissingNotice] = useState(false);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    if (!showMissingNotice) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setShowMissingNotice(false);
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showMissingNotice]);

  async function handleResumeClick(event) {
    event.preventDefault();
    if (checking) return;
    setChecking(true);

    try {
      const response = await fetch(profile.resumePath, { method: "HEAD" });
      const contentType = response.headers.get("content-type") || "";
      if (response.ok && contentType.toLowerCase().includes("application/pdf")) {
        const link = document.createElement("a");
        link.href = profile.resumePath;
        link.download = profile.resumeFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        setShowMissingNotice(true);
      }
    } catch {
      setShowMissingNotice(true);
    } finally {
      setChecking(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleResumeClick}
        className={className}
        disabled={checking}
        aria-label="Download Resume PDF"
      >
        <FileDown size={compact ? 15 : 16} aria-hidden="true" />
        <span>{checking ? "Checking..." : label}</span>
      </button>

      {showMissingNotice &&
        createPortal(
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-notice-title"
            onClick={() => setShowMissingNotice(false)}
          >
            <div className="notice-dialog" onClick={(e) => e.stopPropagation()}>
              <div className="notice-header">
                <div className="notice-title-wrap">
                  <Info size={18} className="accent-text" aria-hidden="true" />
                  <h3 id="resume-notice-title">Resume PDF Coming Soon</h3>
                </div>
                <button
                  type="button"
                  className="icon-close-btn"
                  onClick={() => setShowMissingNotice(false)}
                  aria-label="Close resume notice"
                >
                  <X size={18} />
                </button>
              </div>
              <p className="notice-body">
                The downloadable PDF version of Vikash&apos;s resume is not attached
                yet. All verified academic qualifications, technical skills,
                projects, and certifications are available directly on this
                portfolio.
              </p>
              <p className="notice-body">
                If you would like a PDF copy right away, please reach out at{" "}
                <a href={`mailto:${profile.email}`} className="inline-link">
                  {profile.email}
                </a>
                .
              </p>
              <div className="notice-actions">
                <a
                  href={`mailto:${profile.email}?subject=Resume%20Request`}
                  className="btn btn-primary"
                  onClick={() => setShowMissingNotice(false)}
                >
                  Request via Email
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowMissingNotice(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
