export default function About() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>About Me</h2>

      <img 
        src="/me.jpeg" 
        alt="My Photo" 
        width="200" 
        style={{ borderRadius: "8px", marginBottom: "15px" }}
      />

      <p>
        My name is Mohamed Alwani. I am a student learning Web Application Development 
        and building my personal portfolio with React.
      </p>

      <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
        Download My Resume
      </a>
    </div>
  );
}
