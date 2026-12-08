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
            <p>
              Three projects for Google AI. Responsible AI and agentic evaluation:
              24 web apps (13 new, 11 upgraded) for testing browser AI agents that
              caught 40+ edge cases in production Gemini models, an MCP server for
              AI agents, hybrid RAG retrieval for Gemini chat, and an auditing RPC
              service that passed 255/255 backend tests. Evaluation plugins and
              data: ranked #1 of 11 developers in platform throughput. LLM serving:
              PyTorch vision models for Gemini Nano shrunk about 4x with
              quantization, ONNX and TensorRT, and speech models with about 15%
              better word error rate.
            </p>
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
              Built AI-driven NPC behavior systems in Unity (C#) using state
              machines and behavior trees. Created debugging/iteration tooling
              and improved runtime stability through profiling and optimizations.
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
              Developed web applications and backend services in C# and SQL on the
              .NET full-stack ecosystem, through structured mentoring and technical
              assessments.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
