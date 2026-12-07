/**
 * Portfolio projects strictly grounded in the authoritative resume.
 * Repository and live demo links remain null until verified URLs are provided.
 */
export const projectsList = [
  {
    id: "ecommerce-microservices",
    number: "01",
    featured: true,
    category: "Java Backend & Microservices",
    title: "E-Commerce Microservices Platform",
    overview:
      "A six-service Java and Spring Boot e-commerce backend built with database-per-service isolation, JWT security, Apache Kafka event streaming, and Docker Compose orchestration.",
    problem:
      "Monolithic e-commerce backends tightly couple user accounts, product catalogs, carts, orders, and notifications, making independent scaling, fault isolation, and clean data ownership difficult.",
    features: [
      "Six independent microservices: User, Product, Cart, Order, Notification, and API Gateway",
      "Database-per-service architecture using PostgreSQL, MongoDB, and Redis",
      "JWT-based authentication and authorization with Spring Security and BCrypt password hashing",
      "Event-driven order-notification workflow using Apache Kafka producer/consumer patterns",
      "Containerized service builds with Docker and local multi-container orchestration via Docker Compose",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Apache Kafka",
      "Docker",
    ],
    highlights: [
      "Enforced service boundaries so each microservice owns its persistence layer without cross-service database coupling.",
      "Centralized request routing at the API Gateway while securing user credentials with BCrypt hashing and stateless JWT tokens.",
      "Decoupled order placement from notification delivery through asynchronous Kafka topic events.",
    ],
    visualType: "microservices",
    githubUrl: null,
    liveUrl: null,
    architectureDetails: {
      systemOverview:
        "The platform separates core e-commerce capabilities into six focused Spring Boot services behind an API Gateway. Synchronous client requests enter through the API Gateway, while asynchronous cross-service communication—such as notifying customers after order creation—flows through Apache Kafka.",
      services: [
        {
          name: "API Gateway",
          role: "Single entry point routing external client requests to downstream microservices.",
        },
        {
          name: "User Service",
          role: "Manages user registration, authentication, BCrypt password hashing, and JWT issuance via Spring Security.",
        },
        {
          name: "Product Service",
          role: "Handles product catalog management and product queries within its dedicated datastore.",
        },
        {
          name: "Cart Service",
          role: "Maintains user shopping cart state and item updates independently from checkout.",
        },
        {
          name: "Order Service",
          role: "Processes order creation and acts as an Apache Kafka producer publishing order events.",
        },
        {
          name: "Notification Service",
          role: "Acts as an Apache Kafka consumer listening to order events to trigger asynchronous notifications.",
        },
      ],
      authFlow: [
        "Users register and authenticate through the User Service, where passwords are hashed using BCrypt before persistence.",
        "Spring Security validates credentials and issues signed JSON Web Tokens (JWT) for stateless authentication.",
        "Subsequent requests pass through the API Gateway with JWT validation so protected endpoints enforce authorization without server-side session state.",
      ],
      kafkaFlow: [
        "1. Client submits an order request via the API Gateway to the Order Service.",
        "2. Order Service persists the order in its own database and publishes an order event through an Apache Kafka producer.",
        "3. The Kafka broker decouples the producer from downstream consumers.",
        "4. Notification Service consumes the event asynchronously and handles notification dispatch without blocking order creation.",
      ],
      databaseArchitecture:
        "Follows the database-per-service pattern across PostgreSQL, MongoDB, and Redis so each microservice chooses an appropriate data model and manages its schema independently—eliminating shared-database bottlenecks.",
      dockerOverview:
        "Each microservice and supporting infrastructure component is containerized with Docker and coordinated locally using Docker Compose, ensuring reproducible environments and single-command local startup.",
    },
  },
  {
    id: "rice-leaf-disease-detection",
    number: "02",
    featured: false,
    category: "Machine Learning & Cross-Platform",
    title: "Rice Leaf Disease Detection System (CNN-Based)",
    overview:
      "A Convolutional Neural Network (CNN) image classification system that identifies rice leaf diseases from images and delivers real-time predictions across both Android and web applications.",
    problem:
      "Early identification of crop leaf diseases is critical for timely intervention, yet manual visual inspection can be slow and inaccessible without field-ready digital tools.",
    features: [
      "CNN-based image classification model trained to identify rice leaf diseases from leaf photographs",
      "Real-time disease prediction API served via Python and Flask",
      "Native Android client integration built with Java and XML",
      "Web application interface built with HTML, CSS, and JavaScript",
    ],
    technologies: ["Python", "Java", "XML", "Flask", "HTML", "CSS", "JavaScript"],
    highlights: [
      "Exposed the trained CNN inference pipeline through a lightweight Flask backend for real-time prediction requests.",
      "Supported two distinct client channels—an Android mobile app (Java/XML) and a responsive web client—backed by the same classification service.",
    ],
    visualType: "cnn-workflow",
    githubUrl: null,
    liveUrl: null,
    architectureDetails: {
      systemOverview:
        "The system connects a Python-based CNN image classifier wrapped in a Flask prediction service with both an Android mobile application and a browser-based web interface.",
      workflowSteps: [
        {
          step: "01",
          title: "Image Input",
          detail:
            "A user captures or uploads a rice leaf image through either the Android app (Java/XML) or the web interface (HTML/CSS/JS).",
        },
        {
          step: "02",
          title: "Flask API & Preprocessing",
          detail:
            "The Flask server receives the uploaded image and prepares it for inference using the Python processing pipeline.",
        },
        {
          step: "03",
          title: "CNN Image Classification",
          detail:
            "The Convolutional Neural Network extracts visual leaf patterns and classifies the image in real time.",
        },
        {
          step: "04",
          title: "Prediction Delivery",
          detail:
            "The classification result is returned from Flask and displayed directly inside the Android or web UI.",
        },
      ],
      integrationNotes:
        "By decoupling the CNN model inside a Python/Flask service, both the Java/XML Android application and the HTML/CSS/JavaScript web interface consume predictions consistently without duplicating model logic on the client.",
    },
  },
  {
    id: "lpg-gas-booking-system",
    number: "03",
    featured: false,
    category: "Full-Stack MERN Application",
    title: "LPG Gas Booking System",
    overview:
      "A full-stack MERN web application streamlining LPG cylinder booking, authentication, order tracking, and delivery management through custom REST APIs and a responsive React frontend.",
    problem:
      "Managing cylinder bookings, status visibility, and delivery coordination manually leads to booking delays and poor transparency for both customers and distributors.",
    features: [
      "User registration and authentication flow",
      "Cylinder booking workflow with persistent database records",
      "Booking status tracking for customers",
      "Delivery management capabilities backed by custom Express.js/Node.js APIs",
      "Responsive React.js user interface integrated with MongoDB persistence",
    ],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    highlights: [
      "Built custom RESTful backend endpoints in Express.js and Node.js connected to MongoDB schemas.",
      "Integrated frontend state and form workflows in React.js to deliver end-to-end CRUD and status tracking.",
    ],
    visualType: "mern-fullstack",
    githubUrl: null,
    liveUrl: null,
    architectureDetails: {
      systemOverview:
        "A three-tier MERN stack application connecting a responsive React.js single-page frontend to a Node.js and Express.js REST API layer backed by MongoDB.",
      modules: [
        {
          name: "User Authentication",
          detail: "Account access control separating customer booking actions from delivery management.",
        },
        {
          name: "Cylinder Booking & Tracking",
          detail: "End-to-end cylinder request submission with status visibility stored in MongoDB.",
        },
        {
          name: "Delivery Management",
          detail: "Backend endpoints allowing booking fulfillment and delivery state updates.",
        },
      ],
    },
  },
  {
    id: "edureka-homepage-clone",
    number: "04",
    featured: false,
    category: "Frontend Development",
    title: "Edureka Homepage Clone",
    overview:
      "A responsive frontend recreation of the Edureka homepage built with semantic HTML, CSS, and vanilla JavaScript, focusing on layout accuracy, UI components, and mobile responsiveness.",
    problem:
      "Recreating a content-rich educational platform landing page requires careful layout hierarchy, component alignment, and responsive breakpoints across viewports.",
    features: [
      "Recreated key homepage UI sections, navigation, and course showcase cards",
      "Interactive frontend behaviors implemented with vanilla JavaScript",
      "Mobile-friendly responsive layout adapting across desktop, tablet, and phone screens",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    highlights: [
      "Practiced clean semantic markup, CSS layout structuring, and DOM-driven interactivity without external UI frameworks.",
      "Ensured consistent spacing and responsive usability across smaller viewports.",
    ],
    visualType: "frontend-ui",
    githubUrl: null,
    liveUrl: null,
    architectureDetails: {
      systemOverview:
        "A pure HTML, CSS, and JavaScript frontend project focused on translating an established production homepage layout into clean, responsive web code.",
      modules: [
        {
          name: "Component Layout Structure",
          detail: "Header navigation, hero banners, category cards, and structured footer sections.",
        },
        {
          name: "Interactive JavaScript Features",
          detail: "DOM event handling for interactive UI controls and responsive menu behavior.",
        },
      ],
    },
  },
  {
    id: "personal-portfolio-v1",
    number: "05",
    featured: false,
    category: "Frontend Development",
    title: "Personal Portfolio Website (HTML/CSS/JS)",
    overview:
      "An earlier responsive personal portfolio built using HTML, CSS, and JavaScript to present projects, technical skills, and academic milestones in a user-friendly interface.",
    problem:
      "Needed a dedicated personal web presence to organize academic work, skills, and project summaries into a single accessible interface for visitors and recruiters.",
    features: [
      "Responsive multi-section layout showcasing projects, skills, and achievements",
      "Interactive and user-friendly navigation built with vanilla JavaScript",
      "Custom CSS styling crafted from scratch without third-party templates",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    highlights: [
      "Built the foundational web portfolio from scratch using core web standards.",
      "Served as the initial iteration that evolved into this React + Vite architectural redesign.",
    ],
    visualType: "portfolio-v1",
    githubUrl: null,
    liveUrl: null,
    architectureDetails: {
      systemOverview:
        "This earlier project was built with vanilla HTML, CSS, and JavaScript—distinct from the current React + Vite portfolio you are viewing, which represents a new component-driven iteration.",
      modules: [
        {
          name: "Core Web Standards",
          detail: "Structured semantic HTML sections paired with responsive CSS layouts.",
        },
        {
          name: "Interactive Navigation",
          detail: "Client-side JavaScript interactions for smooth section browsing.",
        },
      ],
    },
  },
];
