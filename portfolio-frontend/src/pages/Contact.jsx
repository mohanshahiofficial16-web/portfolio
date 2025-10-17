import React, { useState } from "react";
import { FaLinkedin, FaGithub, FaTwitter, FaWhatsapp } from "react-icons/fa";
import "./contact.css"; // Custom CSS

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Validate form data
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = "Phone number must be 10 digits";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Form submitted:", formData);
      setIsSubmitted(true);
      // API call can be made here for form submission
    }
  };

  return (
    <div className="contact-section">
      <h2>Contact <span className="touch">Me</span></h2>
      <div className="contact-parent">
      <div className="contact-first">
        <p>Have a question or want to collaborate? <br/> Reach out, and I'll get back to you soon.</p>
       
          <div className="contact-methods">
            <div className="contact-method" onClick={() => navigator.clipboard.writeText("example@example.com")}>
             <i class="fa-solid fa-envelope"></i>
              <span>example@example.com</span>
              <div className="copy-indicator">Copied!</div>
            </div>
            <div className="contact-method" onClick={() => navigator.clipboard.writeText("+1234567890")}>
              <i className="fas fa-phone"></i>
              <span>+123 456 7890</span>
              <div className="copy-indicator">Copied!</div>
            </div>
            <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="contact-method">
              <FaWhatsapp />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        
        <div className="social-links">
        <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
          <FaLinkedin />
        </a>
        <a href="https://github.com/yourprofile" target="_blank" rel="noopener noreferrer">
          <FaGithub />
        </a>
        <a href="https://twitter.com/yourprofile" target="_blank" rel="noopener noreferrer">
          <FaTwitter />
        </a>
        </div>
      </div>
        <div className="contact-img"></div>
      
     
      </div>
      <div className="contact-form-container">
        <h1>Send a Message</h1>
        {isSubmitted ? (
          <div className="success-message">
            <p>Thank you for reaching out! I'll get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder=" "
              />
              <label htmlFor="name">Name</label>
              {errors.name && <span className="error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder=" "
              />
              <label htmlFor="email">Email</label>
              {errors.email && <span className="error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <input
                type="text"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder=" "
              />
              <label htmlFor="phone">Phone</label>
              {errors.phone && <span className="error">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder=" "
                rows="5"
              />
              <label htmlFor="message">Message</label>
              {errors.message && <span className="error">{errors.message}</span>}
            </div>

            <button type="submit" className="submit-button">
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactForm;