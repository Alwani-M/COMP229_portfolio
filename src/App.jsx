// Import core libraries from React Router
import { Routes, Route } from "react-router-dom";

// Import Navbar component
import Navbar from "./components/Navbar";

// Import pages
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

// Main Application Component
export default function App() {
  return (
    <>
      {/* Site Title */}
      <h1>My Portfolio</h1>

      {/* Navigation Bar */}
      <Navbar />

      {/* Define all routes for the pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}
