// Home Page
export default function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Welcome to My Portfolio</h2>
      <p>
        This is my personal portfolio site where I share information about who I am, 
        some of my projects, and the services I can provide. 
      </p>

      <h3>My Mission</h3>
      <p>
        My mission is to keep learning, improving my skills, and using technology 
        to solve problems in creative ways.
      </p>

      {/* link to About page */}
      <a 
        href="/about"
        style={{
          display: "inline-block",
          marginTop: "15px",
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          borderRadius: "5px",
          textDecoration: "none"
        }}
      >
        Learn More About Me
      </a>
    </div>
  );
}
