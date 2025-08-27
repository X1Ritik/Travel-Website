import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="help-container">
      <header className="help-header">
        <h1>Help Center</h1>
      </header>
      
      <main className="help-content">
        <section className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-item">
            <h3>How do I book a trip?</h3>
            <p>You can book a trip by selecting your destination, choosing a travel type, and clicking the "Book Place" button.</p>
          </div>
          <div className="faq-item">
            <h3>What payment methods do you accept?</h3>
            <p>We accept various payment methods including credit/debit cards, PayPal, and more.</p>
          </div>
        </section>

        <section className="contact-section">
          <h2>Contact Us</h2>
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name:</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message:</label>
              <textarea id="message" name="message" rows="5" required></textarea>
            </div>
            <button type="submit" className="submit-btn">Send</button>
          </form>
        </section>
      </main>

      <footer className="help-footer">
        <p>&copy; 2024 TripWise. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Contact;
