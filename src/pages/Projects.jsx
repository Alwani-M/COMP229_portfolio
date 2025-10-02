export default function Projects() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>My Projects</h2>

      <div style={{ marginBottom: "20px" }}>
        <img src="/vite.svg" alt="Project 1" width="100" />
        <h3>Project One</h3>
        <p>A simple project showcasing my first steps in React development.</p>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <img src="/vite.svg" alt="Project 2" width="100" />
        <h3>Project Two</h3>
        <p>A basic website built with HTML, CSS, and JavaScript.</p>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <img src="/vite.svg" alt="Project 3" width="100" />
        <h3>Project Three</h3>
        <p>A Node.js app that explores backend logic and APIs.</p>
      </div>
    </div>
  );
}
