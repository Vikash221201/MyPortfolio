/**
 * Technical schematic visuals and architecture diagrams for portfolio projects.
 * Crafted cleanly in SVG/HTML to avoid generic stock images or fabricated screenshots.
 */

export function MicroservicesArchitectureDiagram() {
  return (
    <div className="diagram-frame" role="img" aria-label="E-Commerce Microservices Platform Architecture Diagram">
      <div className="diagram-header">
        <span className="diagram-badge">DOCKER COMPOSE ORCHESTRATION</span>
        <span className="diagram-subtitle">6-Service Spring Boot Architecture · Database-per-Service</span>
      </div>

      <svg
        viewBox="0 0 820 390"
        className="architecture-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker
            id="arrowBlue"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#3B82F6" />
          </marker>
          <marker
            id="arrowMuted"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
          </marker>
        </defs>

        {/* Docker Compose outer boundary */}
        <rect
          x="12"
          y="10"
          width="796"
          height="368"
          rx="10"
          fill="#0C1626"
          stroke="#23334A"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />

        {/* Client */}
        <rect x="30" y="148" width="96" height="62" rx="8" fill="#142238" stroke="#23334A" strokeWidth="1.5" />
        <text x="78" y="175" textAnchor="middle" fill="#F1F5F9" fontSize="12" fontWeight="700">Client</text>
        <text x="78" y="193" textAnchor="middle" fill="#94A3B8" fontSize="10">HTTP / REST</text>

        {/* Arrow Client -> API Gateway */}
        <line x1="126" y1="179" x2="164" y2="179" stroke="#3B82F6" strokeWidth="1.8" markerEnd="url(#arrowBlue)" />

        {/* API Gateway */}
        <rect x="168" y="128" width="128" height="102" rx="8" fill="#162844" stroke="#3B82F6" strokeWidth="1.8" />
        <text x="232" y="158" textAnchor="middle" fill="#F1F5F9" fontSize="12.5" fontWeight="700">API Gateway</text>
        <text x="232" y="177" textAnchor="middle" fill="#93C5FD" fontSize="10">Spring Security</text>
        <text x="232" y="193" textAnchor="middle" fill="#94A3B8" fontSize="10">JWT Validation</text>
        <text x="232" y="210" textAnchor="middle" fill="#94A3B8" fontSize="9.5">Request Routing</text>

        {/* Arrows Gateway -> 4 Core Services */}
        <path d="M 296 150 L 348 64" stroke="#3B82F6" strokeWidth="1.4" markerEnd="url(#arrowBlue)" />
        <path d="M 296 168 L 348 134" stroke="#3B82F6" strokeWidth="1.4" markerEnd="url(#arrowBlue)" />
        <path d="M 296 190 L 348 206" stroke="#3B82F6" strokeWidth="1.4" markerEnd="url(#arrowBlue)" />
        <path d="M 296 208 L 348 278" stroke="#3B82F6" strokeWidth="1.4" markerEnd="url(#arrowBlue)" />

        {/* 1. User Service */}
        <rect x="352" y="34" width="166" height="58" rx="8" fill="#142238" stroke="#23334A" strokeWidth="1.5" />
        <text x="435" y="57" textAnchor="middle" fill="#F1F5F9" fontSize="12" fontWeight="700">User Service</text>
        <text x="435" y="75" textAnchor="middle" fill="#94A3B8" fontSize="10">BCrypt · JWT Auth</text>

        {/* 2. Product Service */}
        <rect x="352" y="106" width="166" height="58" rx="8" fill="#142238" stroke="#23334A" strokeWidth="1.5" />
        <text x="435" y="129" textAnchor="middle" fill="#F1F5F9" fontSize="12" fontWeight="700">Product Service</text>
        <text x="435" y="147" textAnchor="middle" fill="#94A3B8" fontSize="10">Catalog &amp; Queries</text>

        {/* 3. Cart Service */}
        <rect x="352" y="178" width="166" height="58" rx="8" fill="#142238" stroke="#23334A" strokeWidth="1.5" />
        <text x="435" y="201" textAnchor="middle" fill="#F1F5F9" fontSize="12" fontWeight="700">Cart Service</text>
        <text x="435" y="219" textAnchor="middle" fill="#94A3B8" fontSize="10">Cart State</text>

        {/* 4. Order Service */}
        <rect x="352" y="250" width="166" height="58" rx="8" fill="#142238" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="435" y="273" textAnchor="middle" fill="#F1F5F9" fontSize="12" fontWeight="700">Order Service</text>
        <text x="435" y="291" textAnchor="middle" fill="#93C5FD" fontSize="10">Kafka Producer</text>

        {/* Kafka Broker + Notification Service */}
        <line x1="518" y1="279" x2="564" y2="279" stroke="#3B82F6" strokeWidth="1.8" markerEnd="url(#arrowBlue)" />
        <rect x="568" y="246" width="110" height="66" rx="8" fill="#101C2E" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="623" y="274" textAnchor="middle" fill="#93C5FD" fontSize="11.5" fontWeight="700">Apache Kafka</text>
        <text x="623" y="293" textAnchor="middle" fill="#94A3B8" fontSize="9.5">Event Stream</text>

        <line x1="678" y1="279" x2="698" y2="279" stroke="#3B82F6" strokeWidth="1.8" markerEnd="url(#arrowBlue)" />
        <path d="M 623 246 L 623 218 L 716 218 L 716 244" fill="none" stroke="none" />

        {/* Notification Service */}
        <rect x="568" y="152" width="218" height="62" rx="8" fill="#142238" stroke="#23334A" strokeWidth="1.5" />
        <text x="677" y="177" textAnchor="middle" fill="#F1F5F9" fontSize="12" fontWeight="700">Notification Service</text>
        <text x="677" y="196" textAnchor="middle" fill="#94A3B8" fontSize="10">Kafka Consumer · Async Alerts</text>

        {/* Arrow Kafka -> Notification */}
        <path d="M 623 246 L 623 218" stroke="#3B82F6" strokeWidth="1.8" markerEnd="url(#arrowBlue)" />

        {/* Database-per-Service Cluster */}
        <rect x="568" y="34" width="218" height="92" rx="8" fill="#101C2E" stroke="#23334A" strokeWidth="1.5" />
        <text x="677" y="56" textAnchor="middle" fill="#F1F5F9" fontSize="11.5" fontWeight="700">Database-per-Service Layer</text>
        <rect x="582" y="70" width="60" height="40" rx="5" fill="#142238" stroke="#23334A" />
        <text x="612" y="94" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontWeight="600">PostgreSQL</text>
        <rect x="647" y="70" width="60" height="40" rx="5" fill="#142238" stroke="#23334A" />
        <text x="677" y="94" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontWeight="600">MongoDB</text>
        <rect x="712" y="70" width="60" height="40" rx="5" fill="#142238" stroke="#23334A" />
        <text x="742" y="94" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontWeight="600">Redis</text>

        {/* Connectors to DB layer */}
        <line x1="518" y1="63" x2="564" y2="63" stroke="#64748B" strokeWidth="1.3" markerEnd="url(#arrowMuted)" />
        <line x1="518" y1="135" x2="544" y2="135" stroke="#64748B" strokeWidth="1.3" />
        <path d="M 544 135 L 544 84 L 564 84" fill="none" stroke="#64748B" strokeWidth="1.3" markerEnd="url(#arrowMuted)" />
        <path d="M 518 207 L 552 207 L 552 104 L 564 104" fill="none" stroke="#64748B" strokeWidth="1.3" markerEnd="url(#arrowMuted)" />

        {/* Footer legend inside SVG */}
        <text x="32" y="356" fill="#94A3B8" fontSize="10">
          Dockerized Spring Boot Services · Stateless JWT Auth · Async Kafka Event Flow
        </text>
      </svg>
    </div>
  );
}

export function CnnWorkflowDiagram() {
  return (
    <div className="diagram-frame" role="img" aria-label="Rice Leaf Disease Detection CNN System Workflow Diagram">
      <div className="diagram-header">
        <span className="diagram-badge">CNN INFERENCE PIPELINE</span>
        <span className="diagram-subtitle">Real-Time Leaf Disease Classification · Web &amp; Android Integration</span>
      </div>

      <svg
        viewBox="0 0 820 230"
        className="architecture-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker
            id="arrowCnn"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#3B82F6" />
          </marker>
        </defs>

        <rect x="10" y="10" width="800" height="210" rx="10" fill="#0C1626" stroke="#23334A" strokeWidth="1.5" />

        {/* Step 1: Image Input */}
        <rect x="30" y="55" width="150" height="118" rx="8" fill="#142238" stroke="#23334A" strokeWidth="1.5" />
        {/* Stylized Rice Leaf Icon */}
        <path
          d="M 88 92 C 98 72, 120 72, 122 92 C 110 102, 95 102, 88 92 Z"
          fill="#1E3A5F"
          stroke="#3B82F6"
          strokeWidth="1.5"
        />
        <line x1="88" y1="92" x2="117" y2="82" stroke="#93C5FD" strokeWidth="1" />
        <text x="105" y="128" textAnchor="middle" fill="#F1F5F9" fontSize="12" fontWeight="700">1. Image Input</text>
        <text x="105" y="147" textAnchor="middle" fill="#94A3B8" fontSize="10">Rice Leaf Photo</text>

        <line x1="180" y1="114" x2="218" y2="114" stroke="#3B82F6" strokeWidth="1.8" markerEnd="url(#arrowCnn)" />

        {/* Step 2: Flask API */}
        <rect x="222" y="55" width="155" height="118" rx="8" fill="#142238" stroke="#23334A" strokeWidth="1.5" />
        <text x="299" y="98" textAnchor="middle" fill="#93C5FD" fontSize="10.5" fontWeight="700">PYTHON + FLASK</text>
        <text x="299" y="122" textAnchor="middle" fill="#F1F5F9" fontSize="12" fontWeight="700">2. Prediction API</text>
        <text x="299" y="143" textAnchor="middle" fill="#94A3B8" fontSize="10">Image Preprocessing</text>

        <line x1="377" y1="114" x2="415" y2="114" stroke="#3B82F6" strokeWidth="1.8" markerEnd="url(#arrowCnn)" />

        {/* Step 3: CNN Classifier */}
        <rect x="419" y="55" width="165" height="118" rx="8" fill="#162844" stroke="#3B82F6" strokeWidth="1.8" />
        {/* Neural layers graphic */}
        <circle cx="470" cy="84" r="4" fill="#93C5FD" />
        <circle cx="470" cy="98" r="4" fill="#93C5FD" />
        <circle cx="501" cy="79" r="4" fill="#3B82F6" />
        <circle cx="501" cy="92" r="4" fill="#3B82F6" />
        <circle cx="501" cy="105" r="4" fill="#3B82F6" />
        <circle cx="532" cy="91" r="4" fill="#F1F5F9" />
        <line x1="474" y1="84" x2="497" y2="79" stroke="#475569" strokeWidth="1" />
        <line x1="474" y1="84" x2="497" y2="92" stroke="#475569" strokeWidth="1" />
        <line x1="474" y1="98" x2="497" y2="92" stroke="#475569" strokeWidth="1" />
        <line x1="474" y1="98" x2="497" y2="105" stroke="#475569" strokeWidth="1" />
        <line x1="505" y1="79" x2="528" y2="91" stroke="#60A5FA" strokeWidth="1" />
        <line x1="505" y1="92" x2="528" y2="91" stroke="#60A5FA" strokeWidth="1" />
        <line x1="505" y1="105" x2="528" y2="91" stroke="#60A5FA" strokeWidth="1" />
        <text x="501" y="132" textAnchor="middle" fill="#F1F5F9" fontSize="12" fontWeight="700">3. CNN Classifier</text>
        <text x="501" y="151" textAnchor="middle" fill="#94A3B8" fontSize="10">Real-Time Inference</text>

        {/* Arrows to Android & Web */}
        <path d="M 584 96 L 626 74" stroke="#3B82F6" strokeWidth="1.8" markerEnd="url(#arrowCnn)" />
        <path d="M 584 132 L 626 154" stroke="#3B82F6" strokeWidth="1.8" markerEnd="url(#arrowCnn)" />

        {/* Android Client */}
        <rect x="630" y="36" width="160" height="66" rx="8" fill="#142238" stroke="#23334A" strokeWidth="1.5" />
        <text x="710" y="65" textAnchor="middle" fill="#F1F5F9" fontSize="12" fontWeight="700">Android App</text>
        <text x="710" y="83" textAnchor="middle" fill="#94A3B8" fontSize="10">Java &amp; XML Client</text>

        {/* Web Client */}
        <rect x="630" y="126" width="160" height="66" rx="8" fill="#142238" stroke="#23334A" strokeWidth="1.5" />
        <text x="710" y="155" textAnchor="middle" fill="#F1F5F9" fontSize="12" fontWeight="700">Web Application</text>
        <text x="710" y="173" textAnchor="middle" fill="#94A3B8" fontSize="10">HTML, CSS &amp; JavaScript</text>
      </svg>
    </div>
  );
}

export function ProjectCardVisual({ visualType, title }) {
  if (visualType === "microservices") {
    return (
      <div className="project-visual-box" aria-hidden="true">
        <svg viewBox="0 0 420 130" className="card-schematic-svg">
          <rect x="10" y="10" width="400" height="110" rx="8" fill="#0B1524" stroke="#23334A" />
          <rect x="26" y="42" width="84" height="44" rx="6" fill="#162844" stroke="#3B82F6" />
          <text x="68" y="61" textAnchor="middle" fill="#F1F5F9" fontSize="10" fontWeight="700">API Gateway</text>
          <text x="68" y="75" textAnchor="middle" fill="#93C5FD" fontSize="8">JWT / Security</text>

          <line x1="110" y1="64" x2="142" y2="34" stroke="#3B82F6" strokeWidth="1.2" />
          <line x1="110" y1="64" x2="142" y2="64" stroke="#3B82F6" strokeWidth="1.2" />
          <line x1="110" y1="64" x2="142" y2="94" stroke="#3B82F6" strokeWidth="1.2" />

          <rect x="144" y="20" width="76" height="24" rx="4" fill="#142238" stroke="#23334A" />
          <text x="182" y="35" textAnchor="middle" fill="#F1F5F9" fontSize="8.5">User / Product</text>

          <rect x="144" y="52" width="76" height="24" rx="4" fill="#142238" stroke="#23334A" />
          <text x="182" y="67" textAnchor="middle" fill="#F1F5F9" fontSize="8.5">Cart / Order</text>

          <rect x="144" y="84" width="76" height="24" rx="4" fill="#142238" stroke="#23334A" />
          <text x="182" y="99" textAnchor="middle" fill="#93C5FD" fontSize="8.5">Notification</text>

          <line x1="220" y1="64" x2="254" y2="64" stroke="#3B82F6" strokeWidth="1.2" strokeDasharray="3 2" />
          <rect x="256" y="42" width="66" height="44" rx="6" fill="#101C2E" stroke="#3B82F6" strokeDasharray="3 2" />
          <text x="289" y="62" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontWeight="700">Kafka</text>
          <text x="289" y="75" textAnchor="middle" fill="#94A3B8" fontSize="8">Events</text>

          <rect x="336" y="24" width="60" height="82" rx="6" fill="#142238" stroke="#23334A" />
          <text x="366" y="44" textAnchor="middle" fill="#F1F5F9" fontSize="8.5" fontWeight="700">DB / Service</text>
          <text x="366" y="63" textAnchor="middle" fill="#94A3B8" fontSize="8">PostgreSQL</text>
          <text x="366" y="78" textAnchor="middle" fill="#94A3B8" fontSize="8">MongoDB</text>
          <text x="366" y="93" textAnchor="middle" fill="#94A3B8" fontSize="8">Redis</text>
        </svg>
      </div>
    );
  }

  if (visualType === "cnn-workflow") {
    return (
      <div className="project-visual-box" aria-hidden="true">
        <svg viewBox="0 0 420 130" className="card-schematic-svg">
          <rect x="10" y="10" width="400" height="110" rx="8" fill="#0B1524" stroke="#23334A" />
          {/* Leaf badge */}
          <rect x="24" y="28" width="84" height="74" rx="6" fill="#142238" stroke="#23334A" />
          <path d="M 48 64 C 58 44, 80 44, 82 64 C 70 74, 56 74, 48 64 Z" fill="#1E3A5F" stroke="#3B82F6" strokeWidth="1.4" />
          <line x1="48" y1="64" x2="77" y2="54" stroke="#93C5FD" strokeWidth="1" />
          <text x="66" y="91" textAnchor="middle" fill="#94A3B8" fontSize="8.5">Leaf Input</text>

          <line x1="108" y1="65" x2="132" y2="65" stroke="#3B82F6" strokeWidth="1.4" />

          {/* CNN box */}
          <rect x="134" y="28" width="118" height="74" rx="6" fill="#162844" stroke="#3B82F6" />
          <circle cx="164" cy="52" r="3.5" fill="#93C5FD" />
          <circle cx="164" cy="68" r="3.5" fill="#93C5FD" />
          <circle cx="193" cy="48" r="3.5" fill="#3B82F6" />
          <circle cx="193" cy="60" r="3.5" fill="#3B82F6" />
          <circle cx="193" cy="72" r="3.5" fill="#3B82F6" />
          <circle cx="222" cy="60" r="3.5" fill="#F1F5F9" />
          <text x="193" y="91" textAnchor="middle" fill="#F1F5F9" fontSize="9" fontWeight="700">CNN · Flask API</text>

          <line x1="252" y1="54" x2="282" y2="42" stroke="#3B82F6" strokeWidth="1.4" />
          <line x1="252" y1="76" x2="282" y2="88" stroke="#3B82F6" strokeWidth="1.4" />

          <rect x="284" y="24" width="110" height="36" rx="5" fill="#142238" stroke="#23334A" />
          <text x="339" y="45" textAnchor="middle" fill="#F1F5F9" fontSize="9" fontWeight="600">Android (Java/XML)</text>

          <rect x="284" y="70" width="110" height="36" rx="5" fill="#142238" stroke="#23334A" />
          <text x="339" y="91" textAnchor="middle" fill="#F1F5F9" fontSize="9" fontWeight="600">Web App (HTML/JS)</text>
        </svg>
      </div>
    );
  }

  if (visualType === "mern-fullstack") {
    return (
      <div className="project-visual-box" aria-hidden="true">
        <svg viewBox="0 0 420 130" className="card-schematic-svg">
          <rect x="10" y="10" width="400" height="110" rx="8" fill="#0B1524" stroke="#23334A" />
          <rect x="26" y="34" width="102" height="62" rx="6" fill="#142238" stroke="#23334A" />
          <text x="77" y="60" textAnchor="middle" fill="#F1F5F9" fontSize="10" fontWeight="700">React.js UI</text>
          <text x="77" y="76" textAnchor="middle" fill="#94A3B8" fontSize="8">Booking &amp; Tracking</text>

          <line x1="128" y1="65" x2="158" y2="65" stroke="#3B82F6" strokeWidth="1.4" />

          <rect x="160" y="34" width="104" height="62" rx="6" fill="#162844" stroke="#3B82F6" />
          <text x="212" y="59" textAnchor="middle" fill="#F1F5F9" fontSize="10" fontWeight="700">Node + Express</text>
          <text x="212" y="76" textAnchor="middle" fill="#93C5FD" fontSize="8">Auth &amp; Delivery APIs</text>

          <line x1="264" y1="65" x2="294" y2="65" stroke="#3B82F6" strokeWidth="1.4" />

          <rect x="296" y="34" width="98" height="62" rx="6" fill="#142238" stroke="#23334A" />
          <text x="345" y="60" textAnchor="middle" fill="#F1F5F9" fontSize="10" fontWeight="700">MongoDB</text>
          <text x="345" y="76" textAnchor="middle" fill="#94A3B8" fontSize="8">Users &amp; Bookings</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="project-visual-box" aria-hidden="true">
      <svg viewBox="0 0 420 130" className="card-schematic-svg">
        <rect x="10" y="10" width="400" height="110" rx="8" fill="#0B1524" stroke="#23334A" />
        {/* Browser wireframe */}
        <rect x="26" y="22" width="368" height="86" rx="6" fill="#142238" stroke="#23334A" />
        <line x1="26" y1="40" x2="394" y2="40" stroke="#23334A" />
        <circle cx="40" cy="31" r="3" fill="#3B82F6" />
        <circle cx="50" cy="31" r="3" fill="#475569" />
        <circle cx="60" cy="31" r="3" fill="#475569" />
        <rect x="42" y="52" width="130" height="12" rx="3" fill="#1E3A5F" />
        <rect x="42" y="70" width="96" height="8" rx="2" fill="#23334A" />
        <rect x="42" y="84" width="76" height="12" rx="3" fill="#3B82F6" fillOpacity="0.45" />
        <rect x="196" y="52" width="84" height="44" rx="4" fill="#101C2E" stroke="#23334A" />
        <rect x="292" y="52" width="84" height="44" rx="4" fill="#101C2E" stroke="#23334A" />
        <title>{title}</title>
      </svg>
    </div>
  );
}
