import React from 'react';

const ContactPage = () => {
  return (
    <div className="container">
      <h1 className="page-title">Contact Us</h1>
      <p className="page-description">
        We would love to hear from you. Please reach out with any inquiries or feedback.
      </p>
      <form className="contact-form">
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" required />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" required />

        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows="5" required></textarea>

        <button type="submit" className="btn">Send Message</button>
      </form>
    </div>
  );
};

export default ContactPage;