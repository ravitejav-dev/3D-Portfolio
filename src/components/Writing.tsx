import "./styles/Writing.css";

const posts = [
  {
    title: "An AI agent doesn't need to be hacked to cause damage",
    summary:
      "Excessive agency: tools an agent never needed, write access on a read-only job, big actions with no approval step, and a simple test for it.",
    tags: ["Agentic AI", "AI Safety", "AI Testing"],
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7529240988482207744/",
  },
  {
    title: "The flaky CI test that was really a missing environment variable",
    summary:
      "Why a test passed locally and failed on CI, and the habit that prevents it: make required config explicit or give it a safe default.",
    tags: ["Testing", "CI/CD", "Docker"],
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7409365601267326978/",
  },
];

const Writing = () => {
  return (
    <div className="writing-section" id="writing">
      <h2>
        Writing <span>&amp; notes</span>
      </h2>
      <p className="writing-sub">Short posts on testing AI systems and engineering habits</p>
      <div className="writing-list">
        {posts.map((post) => (
          <a
            className="writing-card"
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            key={post.url}
          >
            <h3>{post.title}</h3>
            <p>{post.summary}</p>
            <div className="writing-tags">
              {post.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <span className="writing-read">Read on LinkedIn ↗</span>
          </a>
        ))}
      </div>
      <a
        className="writing-all"
        href="https://www.linkedin.com/in/raviteja-velanati/recent-activity/all/"
        target="_blank"
        rel="noopener noreferrer"
      >
        All posts on LinkedIn ↗
      </a>
    </div>
  );
};

export default Writing;
