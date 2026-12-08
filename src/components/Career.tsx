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
                <h3 className="career-role">Software Developer</h3>
                <p className="career-company">GlobalLogic (Client: Google) · Santa Clara, CA</p>
              </div>
              <p className="career-year">NOW</p>
            </div>
            <div className="career-desc">
              <h4 className="career-project">Responsible AI, Agentic Evaluation &amp; Security · Dec 2025 to Present</h4>
              <ul>
                <li>Delivered 24 TypeScript/Angular apps to test browser AI agents; caught 40+ edge cases in production Gemini models</li>
                <li>Created an MCP server giving AI agents controlled tools in ReAct loops; built hybrid RAG retrieval for Gemini chat</li>
                <li>Designed a live auditing RPC service (Python, C++, Cloud Spanner); 255/255 backend tests pass</li>
                <li>Cut sandbox start-up latency 70% with warm-pool Docker and Kubernetes</li>
              </ul>
              <h4 className="career-project">Evaluation Plugins &amp; Data Solutions · Aug 2025 to Sep 2026</h4>
              <ul>
                <li>Ranked #1 of 11 developers: 2,000+ batches across 460+ ML data workflows</li>
                <li>Parallel FFmpeg pipeline: 1,800+ recordings into 40,000+ clips, 10x faster</li>
              </ul>
              <h4 className="career-project">LLM Serving &amp; Prompt Engineering · Oct 2024 to Aug 2025</h4>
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
                <h3 className="career-role">Game Developer Intern</h3>
                <p className="career-company">MassDigi at WPI · Worcester, MA</p>
              </div>
              <p className="career-year">2023</p>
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
                <h3 className="career-role">Software Engineering Intern (.NET Full-Stack)</h3>
                <p className="career-company">Wipro · Hyderabad, India</p>
              </div>
              <p className="career-year">2022</p>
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
