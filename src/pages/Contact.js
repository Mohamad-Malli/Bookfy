import React from "react";
import "../styles/Contact.css";

export default function Contact() {
  return (
    <div className="contact">
      <h2>Contact Us</h2>
      <p>We’d love to hear from you! Send us a message below.</p>

      <form>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" required></textarea>
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
