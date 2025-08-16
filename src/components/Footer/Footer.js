import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const corporateServices = [
    { name: 'Policy Drafting & Review', id: 'services' },
    { name: 'Budget Planning & Allocation', id: 'services' },
    { name: 'Partner NGO Due Diligence', id: 'services' },
    { name: 'MCA CSR-2 Filing', id: 'services' },
    { name: 'ESG & SDG Mapping', id: 'services' }
  ];

  const ngoServices = [
    { name: 'CSR-1 Registration', id: 'services' },
    { name: '12A & 80G Certification', id: 'services' },
    { name: 'NGO-Darpan & E-Anudaan', id: 'services' },
    { name: 'CSR Readiness Audit', id: 'services' },
    { name: 'Proposal Writing & Fundraising', id: 'services' }
  ];

  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/company/csright',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.38 4.27 5.47v6.27zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45z"/>
        </svg>
      )
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/csright',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.57A3.01 3.01 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.57A3.01 3.01 0 0 0 23.5 17.8 31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.75 15.5v-7l6 3.5-6 3.5z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/csright',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.9.26 2.4.43.6.23 1 .5 1.5.95.45.46.72.9.95 1.5.17.5.37 1.2.43 2.4.07 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.26 1.9-.43 2.4a3.83 3.83 0 0 1-.95 1.5c-.46.45-.9.72-1.5.95-.5.17-1.2.37-2.4.43-1.3.07-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.9-.26-2.4-.43a3.83 3.83 0 0 1-1.5-.95 3.83 3.83 0 0 1-.95-1.5c-.17-.5-.37-1.2-.43-2.4C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.26-1.9.43-2.4.23-.6.5-1 .95-1.5.46-.45.9-.72 1.5-.95.5-.17 1.2-.37 2.4-.43C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.4 0-4.7.07-.98.05-1.5.21-1.86.35-.47.18-.8.39-1.15.74-.35.35-.56.68-.74 1.15-.14.36-.3.88-.35 1.86C3.2 10.6 3.2 10.9 3.2 14s0 3.4.07 4.7c.05.98.21 1.5.35 1.86.18.47.39.8.74 1.15.35.35.68.56 1.15.74.36.14.88.3 1.86.35 1.3.07 1.6.07 4.7.07s3.4 0 4.7-.07c.98-.05 1.5-.21 1.86-.35.47-.18.8-.39 1.15-.74.35-.35.56-.68.74-1.15.14-.36.3-.88.35-1.86.07-1.3.07-1.6.07-4.7s0-3.4-.07-4.7c-.05-.98-.21-1.5-.35-1.86a2.52 2.52 0 0 0-.74-1.15 2.52 2.52 0 0 0-1.15-.74c-.36-.14-.88-.3-1.86-.35-1.3-.07-1.6-.07-4.7-.07Zm0 3.3a6.7 6.7 0 1 1 0 13.4 6.7 6.7 0 0 1 0-13.4Zm0 1.8a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8Zm5.4-2.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"/>
        </svg>
      )
    }
  ];

  return (
    <footer id="footer" className="footer" aria-label="Site footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Logo + About Column */}
          <div className="footer-brand">
            <button 
              className="footer-logo"
              onClick={() => handleLinkClick('home')}
              aria-label="CSRight home"
            >
              <strong>CSRight</strong>
            </button>
            <p>
              CSRight provides global-standard CSR advisory to corporates and NGOs in India. From compliance to impact, we enable measurable outcomes with predictable governance and modern, audit-ready solutions.
            </p>
          </div>

          {/* Corporate CSR Links */}
          <nav aria-label="Corporate CSR" className="footer-nav">
            <h4>Corporate CSR</h4>
            <ul>
              {corporateServices.map((service, index) => (
                <li key={index}>
                  <button 
                    className="footer-link"
                    onClick={() => handleLinkClick(service.id)}
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* NGO Services Links */}
          <nav aria-label="NGO Services" className="footer-nav">
            <h4>NGO Services</h4>
            <ul>
              {ngoServices.map((service, index) => (
                <li key={index}>
                  <button 
                    className="footer-link"
                    onClick={() => handleLinkClick(service.id)}
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Info & Social */}
          <div className="footer-contact">
            <h4>Connect With Us</h4>
            <div className="contact-info">
              <p>
                ✉️ <a href="mailto:hello@csright.com" className="footer-accent">hello@csright.com</a><br/>
                💬 <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noopener" className="footer-accent">WhatsApp Chat</a><br/>
                📍 Mumbai, India
              </p>
            </div>

            <div className="social-links">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  className="social-btn"
                  href={link.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>
            © {currentYear} CSRight Consulting. All Rights Reserved.{' '}
            <span className="footer-brand-note">
              CSRight® is a service brand of IntegRaam Impact Systems Pvt. Ltd.
            </span>
          </p>
          
          <div className="footer-bottom-links">
            <button 
              className="footer-mini-link"
              onClick={() => handleLinkClick('services')}
            >
              Services
            </button>
            <span aria-hidden="true">•</span>
            <button 
              className="footer-mini-link"
              onClick={() => handleLinkClick('updates')}
            >
              Insights
            </button>
            <span aria-hidden="true">•</span>
            <button 
              className="footer-mini-link"
              onClick={() => handleLinkClick('contact')}
            >
              Contact
            </button>
            <span aria-hidden="true">•</span>
            <button 
              className="footer-mini-link"
              onClick={() => handleLinkClick('home')}
              aria-label="Back to top"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;