import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              RAVITEJA
              <br />
              <span>VELANATI</span>
            </h1>
            <p className="hero-pitch">
              I build and test AI systems: LLM evaluation, AI agents and ML
              models, at GlobalLogic (client: Google).
            </p>
            <div className="hero-actions">
              <a className="primary" href="/Raviteja_Velanati.pdf" target="_blank" rel="noopener noreferrer" data-cursor="disable">
                Resume
              </a>
              <a href="mailto:ravitejavelanati11@gmail.com" data-cursor="disable">
                Email me
              </a>
            </div>
          </div>
          <div className="landing-info">
            <span className="sr-only">AI/ML Engineer and Software Developer</span>
            <h3 aria-hidden="true">AI & LLM</h3>
            <h2 className="landing-info-h2" aria-hidden="true">
              <div className="landing-h2-1">Software</div>
              <div className="landing-h2-2">Developer</div>
            </h2>
            <h2 aria-hidden="true">
              <div className="landing-h2-info">Developer</div>
              <div className="landing-h2-info-1">Software</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
