import "./Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="projects-header">
        <p className="section-subtitle">What I've Built</p>
        <h2>Projects</h2>
        <p className="projects-intro">
          A collection of projects I've built while learning and
          exploring software development.
        </p>
      </div>

      <div className="projects-container">

        {/* AI Email Reply Generator */}

        <div className="project-card">

          <div className="project-image">
            <div className="project-placeholder">
              AI Email Reply Generator
            </div>
          </div>

          <div className="project-content">

            <h3>AI Email Reply Generator</h3>

            <p>
              An AI-powered web application that generates professional email replies
              based on the user's email content and selected tone. It helps users save time
              by automatically creating relevant, well-structured, and context-aware email responses.
            </p>

            <div className="project-tech">
              <span>Java</span>
              <span>SpringBoot</span>
              <span>Rest-API</span>
              <span>GEMINI-API-URL</span>
              <span>React.js</span>
            </div>

            <div className="project-links">
              <a href="https://github.com/AyushKesh08/ai-email-reply-generator-backend.git" target="_blank">GitHub</a>
              <a href="https://ai-generated-emails-reply.vercel.app" target="_blank">Live Demo</a>
            </div>

          </div>

        </div>


        {/* Smart Water Monitoring System Over Web */}

        <div className="project-card">

          <div className="project-image">
            <div className="project-placeholder">
              Smart Water Monitoring System Over Web
            </div>
          </div>

          <div className="project-content">

            <h3>Smart Water Monitoring System Over Web</h3>

            <p>
              An IoT-based web application that monitors water quality in real time using ESP32 and sensors.
              The system collects pH, TDS, and temperature readings and sends the data to a Spring Boot backend over Wi-Fi.
              Users can monitor live water quality parameters through a responsive React dashboard.
            </p>

            <div className="project-tech">
              <span>ESP32</span>
              <span>IoT Sensors (pH, TDS, DS18B20)</span>
              <span>Java</span>
              <span>SpringBoot</span>
              <span>React.js</span>
              <span>Rest-API</span>
            </div>

            <div className="project-links">
              <a href="https://github.com/AyushKesh08/smart-water-monitoring-system-over-web.git" target="_blank">GitHub</a>
              <a href="https://smart-water-monitoring-system-nine.vercel.app" target="_blank">Live Demo</a>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Projects;
