import { useEffect, useRef } from "react";
import "./styles/Projects.css";

const projects: {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  highlight: string;
  color: string;
  link?: string;
  caseStudy?: string;
}[] = [
  {
    title: "Agentic AI Evaluation Platform",
    subtitle: "Agent Trajectory Analysis",
    description:
      "GlobalLogic project: benchmarks LLM and multi-agent behavior on 10K+ test cases a day across containerized sandboxes. Automated retry logic and analysis of tool-call sequences and reasoning traces eliminated 95%+ of silent failures and prevented capability drift across 12+ model iterations.",
    tags: ["LLM Evaluation", "Multi-Agent", "Python", "LangGraph", "FastAPI", "Docker"],
    highlight: "10K+ Test Cases a Day",
    color: "#bb86fc",
    caseStudy: "/work/agentic-ai-evaluation.html",
  },
  {
    title: "AI Developer Tooling Assistant",
    subtitle: "Spec-to-Test Automation",
    description:
      "GlobalLogic project: a backend service that turns natural-language product specs into structured coding sequences and CI/CD test workflows, with strict output parsing and security guardrails. 30+ automation plugins, used by 8+ internal teams; feature-to-production time down 40%.",
    tags: ["Python", "TypeScript", "FastAPI", "AWS Lambda", "CI/CD"],
    highlight: "Used by 8+ Teams",
    color: "#64ffda",
    caseStudy: "/work/ai-developer-tooling.html",
  },
  {
    title: "Side-by-Side Evaluation Tooling",
    subtitle: "Human-in-the-Loop LLM Comparison",
    description:
      "Configured Side-by-Side human rating interfaces across 19 custom plugin builds for multi-model LLM comparison and indirect prompt injection evaluation.",
    tags: ["Human-in-the-Loop", "LLM Evaluation", "TypeScript", "Python", "Go"],
    highlight: "19 Custom Plugin Builds",
    color: "#ff9900",
  },
  {
    title: "Synthetic Data Framework",
    subtitle: "Repeatable Agent Test Environments",
    description:
      "Synthetic data seeding for 48 personas across 9 cloud services, with Playwright login automation and a Python QA suite confirming 100% numerical accuracy.",
    tags: ["Synthetic Data", "Python", "Playwright", "QA Automation", "Test Environments"],
    highlight: "48 Personas, 9 Services",
    color: "#4fc3f7",
  },
  {
    title: "Jobify",
    subtitle: "Job-Application Agent (Personal, Open Source)",
    description:
      "Chrome extension and Python app that finds live job postings, checks them against verified evidence, prepares applications, and stops whenever a decision needs a human. Dry run by default. Benchmarked on real application forms with hand-labeled answers: 99.7% field accuracy on 40 forms and 92.5% on 20 unseen ones.",
    tags: ["Python", "JavaScript", "Chrome Extension", "Agents", "Testing"],
    highlight: "Code on GitHub",
    color: "#ff6b9d",
    link: "https://github.com/ravitejav-dev/Jobify",
  },
];

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("project-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll(".project-card");
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="projects-section" id="projects" ref={sectionRef}>
      <div className="projects-header">
        <h2>
          Featured <span>Projects</span>
        </h2>
        <p className="projects-sub">
          Evaluation systems I built at GlobalLogic (Client: Google), plus one open-source project
        </p>
      </div>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div
            className="project-card"
            key={index}
            style={{
              animationDelay: `${index * 0.12}s`,
              "--project-color": project.color,
            } as React.CSSProperties}
          >
            <div className="project-number">0{index + 1}</div>
            <div className="project-highlight">
              <span
                className="project-highlight-dot"
                style={{ background: project.color }}
              />
              {project.highlight}
            </div>
            <h3 className="project-title">
              {project.link ? (
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  {project.title} ↗
                </a>
              ) : (
                project.title
              )}
            </h3>
            <h4 className="project-subtitle">{project.subtitle}</h4>
            <p className="project-desc">{project.description}</p>
            <div className="project-tags">
              {project.tags.map((tag, i) => (
                <span className="project-tag" key={i}>
                  {tag}
                </span>
              ))}
            </div>
            {project.caseStudy && (
              <a className="project-case" href={project.caseStudy}>
                Read the case study →
              </a>
            )}
            <div className="project-gradient" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
