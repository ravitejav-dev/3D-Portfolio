import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer</h4>
                <h5>GlobalLogic (Client: Google) · Santa Clara, CA</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <div className="career-desc">
              <h6>Responsible AI, Agentic Evaluation &amp; Security · Dec 2025 to Present</h6>
              <ul>
                <li>Delivered 24 TypeScript/Angular apps to test browser AI agents; caught 40+ edge cases in production Gemini models</li>
                <li>Created an MCP server giving AI agents controlled tools in ReAct loops; built hybrid RAG retrieval for Gemini chat</li>
                <li>Designed a live auditing RPC service (Python, C++, Cloud Spanner); 255/255 backend tests pass</li>
                <li>Cut sandbox start-up latency 70% with warm-pool Docker and Kubernetes</li>
              </ul>
              <h6>Evaluation Plugins &amp; Data Solutions · Aug 2025 to Sep 2026</h6>
              <ul>
                <li>Ranked #1 of 11 developers: 2,000+ batches across 460+ ML data workflows</li>
                <li>Parallel FFmpeg pipeline: 1,800+ recordings into 40,000+ clips, 10x faster</li>
              </ul>
              <h6>LLM Serving &amp; Prompt Engineering · Oct 2024 to Aug 2025</h6>
              <ul>
                <li>PyTorch vision models for Gemini Nano, about 4x smaller via quantization, ONNX and TensorRT</li>
                <li>Speech recognition models with about 15% better word error rate</li>
                <li>Raised Gemini 2.0 Flash eval pass rate from about 56% to 85% with automated promptfoo tests</li>
              </ul>
            </div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Game Developer Intern</h4>
                <h5>MassDigi at WPI · Worcester, MA</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Built AI-driven NPC behavior in Unity and C# with finite state
              machines, behavior trees and MediaPipe pose tracking. Sustained 60+
              FPS through profiling and memory optimization, and fixed 30+
              integration defects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineering Intern (.NET Full-Stack)</h4>
                <h5>Wipro · Hyderabad, India</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Built .NET (C#) REST APIs and background worker services for core
              web applications, using SQL Server, MySQL and PostgreSQL.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
