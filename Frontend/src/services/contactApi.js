import { profile } from "../data/profile";

/**
 * Submits the contact form payload.
 * When profile.contactApi.endpoint (VITE_API_BASE_URL) is configured for Django REST Framework,
 * this sends a POST JSON request. Otherwise it clearly reports prototype mode.
 */
export async function submitContactMessage(payload) {
  const endpoint = profile.contactApi.endpoint;

  if (!endpoint) {
    return {
      ok: true,
      mode: "prototype",
      message:
        "Frontend prototype mode: your message passed validation, but no backend server is connected yet. Please reach out directly via email below.",
    };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let errorDetail = "Unable to submit your message right now. Please email directly.";
    try {
      const data = await response.json();
      if (data?.detail) {
        errorDetail = data.detail;
      }
    } catch {
      // Ignore JSON parsing failure on non-JSON error responses.
    }
    throw new Error(errorDetail);
  }

  return {
    ok: true,
    mode: "api",
    message: "Thank you! Your message has been sent successfully.",
  };
}
