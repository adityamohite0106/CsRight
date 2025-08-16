import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    iam: '',
    need: '',
    message: '',
    consent: false,
    website: '' // Honeypot field
  });
  const [formStatus, setFormStatus] = useState({ message: '', type: '' });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic client-side validation
    const required = ['name', 'email', 'phone', 'iam', 'need', 'message'];
    for (const field of required) {
      if (!formData[field]) {
        setFormStatus({
          message: 'Please fill in all required fields (marked *).',
          type: 'error'
        });
        return;
      }
    }

    // Honeypot check
    if (formData.website) {
      setFormStatus({
        message: 'Submission blocked (spam detected).',
        type: 'error'
      });
      return;
    }

    if (!formData.consent) {
      setFormStatus({
        message: 'Please consent to being contacted about this inquiry.',
        type: 'error'
      });
      return;
    }

    // If you have a backend endpoint, send fetch() here.
    // For now, show instant success UX:
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      iam: '',
      need: '',
      message: '',
      consent: false,
      website: ''
    });
    
    setFormStatus({
      message: '✅ Thanks! Your message has been sent. We\'ll get back within 1 business day.',
      type: 'success'
    });

    // Clear status after 5 seconds
    setTimeout(() => {
      setFormStatus({ message: '', type: '' });
    }, 5000);
  };

  const serviceAreas = [
    'Corporate CSR',
    'NGO Readiness',
    'Impact Measurement (MEL/SROI)',
    'Technology & Dashboards',
    'Reporting (BRSR/GRI)'
  ];

  const organizationTypes = [
    'Corporate',
    'NGO',
    'Foundation',
    'Other'
  ];

  return (
    <section id="contact" className="contact-section" aria-label="Contact CSRight">
      <div className="container">
        <div className="contact-grid">
          {/* Contact Info Column */}
          <div className="contact-info">
            <h2>Ready to get CSR-Ready?</h2>
            <p>
              Compliance is mandatory. Impact is optional. <strong>We make both inevitable.</strong> Tell us about your organization and goals — we'll respond within <strong>1 business day</strong>.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <span>✉️</span>
                <span>Email: <a href="mailto:hello@csright.com">hello@csright.com</a></span>
              </div>
              <div className="contact-item">
                <span>💬</span>
                <span>WhatsApp: <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noopener">Click to Chat</a></span>
              </div>
              <div className="contact-item">
                <span>📍</span>
                <span>Address: CSRight Consulting, Mumbai, India</span>
              </div>
            </div>

            <div className="service-tags">
              <span className="tag primary">CSR-2 Filing</span>
              <span className="tag">NGO Readiness</span>
              <span className="tag">MEL & SROI</span>
              <span className="tag">BRSR/GRI</span>
            </div>

            <p className="office-hours">Office hours: Mon–Fri · 10:00–18:00 IST</p>
          </div>

          {/* Contact Form Column */}
          <div className="contact-form-container">
            <form id="contactForm" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="company">Organization</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Company / NGO"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@company.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98XXXXXX00"
                    pattern="^\\+?[0-9\\s\\-()]{7,15}$"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="iam">I am a *</label>
                  <select
                    id="iam"
                    name="iam"
                    value={formData.iam}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Choose one</option>
                    {organizationTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="need">Service Area *</label>
                  <select
                    id="need"
                    name="need"
                    value={formData.need}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select an area</option>
                    {serviceAreas.map((area) => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Briefly describe your requirement"
                    required
                  ></textarea>
                </div>

                {/* Honeypot field */}
                <div className="honeypot">
                  <label htmlFor="website">Website</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    tabIndex="-1"
                    autoComplete="off"
                  />
                </div>

                <div className="form-group full-width consent-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      id="consent"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleInputChange}
                      required
                    />
                    <span className="checkmark"></span>
                    I consent to CSRight contacting me about this inquiry. <em>(No spam — ever.)</em>
                  </label>
                </div>

                <div className="form-help full-width">
                  You can also email <a href="mailto:hello@csright.com">hello@csright.com</a> or WhatsApp us using the link above.
                </div>

                <div className="form-group full-width">
                  <button type="submit" className="submit-btn">
                    Send Message
                  </button>
                </div>
              </div>

              {formStatus.message && (
                <div className={`form-status ${formStatus.type}`} role="status" aria-live="polite">
                  {formStatus.message}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;