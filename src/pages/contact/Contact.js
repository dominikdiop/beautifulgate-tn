import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for subscribing with: ${email}`);
    setEmail('');
  };

  return (
    
    //
    <section className="newsletter">
        <section id="contact" className="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Caffeine</h2>
            <h3>Contact Us</h3>
            <p><strong>Email:</strong> thebeaufifulgate@gmail.com</p>
            <p><strong>Call Us:</strong> +************</p>
            <p><strong>Text Me:</strong> +**********</p>
          </div>
          <div className="contact-message">
            <h3>Enjoy Better And Better</h3>
            <p>Quality Coffee With Caffeine</p>
            <p className="address">***********<br />*************</p>
          </div>
        </div>
      </div>
    </section>
      <div className="container">
        <div className="newsletter-content">
          <h2>Stay Up To Date On All News And Offers.</h2>
          <form onSubmit={handleSubmit} className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn">Subscribe</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;