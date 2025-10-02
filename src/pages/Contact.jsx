// Contact Page
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
  });
  const navigate = useNavigate();

  // update form fields
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // capture data then go back home
  function handleSubmit(e) {
    e.preventDefault();
    console.log("contact form:", form); // proof we captured it
    navigate("/"); // redirect to Home page
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Contact</h2>

      {/* simple info panel */}
      <div style={{ marginBottom: 12 }}>
        <p><strong>Email:</strong> mohamed.alwani09.com</p>
        <p><strong>Phone:</strong> +1 (437) 477-0333</p>
        <p><strong>City:</strong> Mississauga, ON</p>
      </div>

      {/*  interactive form */}
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 8, maxWidth: 420 }}>
        <input name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} required />
        <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} required />
        <input name="phone" placeholder="Contact Number" value={form.phone} onChange={handleChange} />
        <input type="email" name="email" placeholder="Email Address" value={form.email} onChange={handleChange} required />
        <textarea name="message" placeholder="Message" rows="4" value={form.message} onChange={handleChange} />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
