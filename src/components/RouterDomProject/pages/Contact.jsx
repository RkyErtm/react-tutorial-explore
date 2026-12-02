import React from 'react'
import '../../../css/pages.css'

function Contact() {
  return (
    <div className="page">
      <h1 className="contact-title">Contact</h1>
      <p className="contact-subtitle">Have a question? Send us a message.</p>

      <div className="contact-layout">
        <div className="contact-info">
          <div className="contact-info-item">
            <span>Email</span>
            info@myapp.com
          </div>
          <div className="contact-info-item">
            <span>Phone</span>
            +90 555 000 00 00
          </div>
          <div className="contact-info-item">
            <span>Address</span>
            Istanbul, Turkey
          </div>
        </div>

        {/* Sadece tasarım: form gönderilmez */}
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <label>
            Name
            <input type="text" placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" placeholder="you@example.com" />
          </label>
          <label>
            Message
            <textarea rows="4" placeholder="Write your message..." />
          </label>
          <button type="submit" className="contact-button">Send Message</button>
        </form>
      </div>
    </div>
  )
}

export default Contact
