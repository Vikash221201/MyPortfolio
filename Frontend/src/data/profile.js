/**
 * Centralized personal profile and site configuration.
 * Update social URLs, resume file path, or Django API settings here.
 */
export const profile = {
  brandMark: "VK.",
  fullName: "Vikash Kumar Mistry",
  initials: "VK",
  roleTitle: "Software Developer | Backend & Full-Stack Development | AI/ML Enthusiast",
  availabilityBadge: "MCA Student (2025–2027) · Open to Entry-Level Developer Roles",
  location: "Sodpur, West Bengal, India",
  shortLocation: "West Bengal, India",
  email: "saddlepoint84430@gmail.com",
  phone: "+91 9875564348",
  githubUrl: "https://github.com/Vikash221201",
  githubHandle: "github.com/Vikash221201",
  // Leave empty ("") or null until a valid LinkedIn profile URL is supplied.
  linkedinUrl: "",
  // Place your actual PDF at: Frontend/public/documents/Vikash_Kumar_Mistry_Resume.pdf
  resumePath: "/documents/Vikash_Kumar_Mistry_Resume.pdf",
  resumeFileName: "Vikash_Kumar_Mistry_Resume.pdf",
  hero: {
    greeting: "Hello, I'm Vikash Kumar Mistry",
    headline: "Building Software Solutions with Code, Logic and Innovation.",
    supportingText:
      "An MCA student and aspiring software developer focused on Java backend development, full-stack applications, microservices and machine learning.",
    introParagraph:
      "I am an MCA student and aspiring software developer interested in building practical, scalable and reliable software solutions. My technical interests include Java backend development, full-stack applications, database management, microservices architecture and machine learning. I enjoy problem-solving, learning new technologies and developing projects that connect theoretical knowledge with practical implementation.",
  },
  about: {
    headingLead: "Connecting computer science fundamentals with",
    headingAccent: "practical software systems.",
    subtitle:
      "Academic foundation, engineering interests, and a grounded approach to building reliable applications.",
    paragraphs: [
      "I am currently pursuing a Master of Computer Applications (MCA) at Brainware University (2025–2027), building on a strong undergraduate foundation in computer applications (BCA, CGPA 9.58).",
      "My core development focus lies in Java backend engineering with Spring Boot and Spring Security, full-stack web development using the MERN stack, relational and NoSQL database management, and microservices architecture.",
      "I also explore applied machine learning—such as convolutional neural network (CNN) image classification—and enjoy bridging theoretical computer science concepts like OOP, DBMS, and Data Structures & Algorithms with working software projects.",
    ],
    highlights: [
      {
        label: "Current Degree",
        value: "MCA (Pursuing)",
        detail: "Brainware University · SGPA 9.28",
      },
      {
        label: "Undergraduate",
        value: "BCA · 9.58 CGPA",
        detail: "Brainware University (2022–2025)",
      },
      {
        label: "Target Roles",
        value: "Entry-Level Developer",
        detail: "Java Backend · Full-Stack · Software Engineering · AI/ML",
      },
      {
        label: "Engineering Focus",
        value: "Clean & Scalable Systems",
        detail: "Microservices, REST APIs, Databases & ML Integration",
      },
    ],
  },
  contactApi: {
    // Configure VITE_API_BASE_URL in .env when connecting the Django REST Framework backend.
    endpoint: import.meta.env.VITE_API_BASE_URL
      ? `${import.meta.env.VITE_API_BASE_URL.replace(/\/$/, "")}/api/contact/`
      : "",
  },
};
