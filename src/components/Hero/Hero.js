import React from 'react';
import './Hero.css';

const Hero = () => {
  const handleScrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section className="hero" id="home" aria-label="Hero: CSR Compliance & Impact Advisory">
      <div className="hero-background"></div>
      <div className="hero-overlay"></div>
      
      <div className="container hero-content">
        <h1>Global-Standard CSR Advisory for India</h1>
        <p>
          End-to-end <strong>CSR compliance</strong> for corporates and NGOs — including{' '}
          <strong>CSR-2 filing</strong>, <strong>Sec.135</strong> &{' '}
          <strong>Schedule VII</strong> alignment, partner NGO due diligence, and{' '}
          <strong>BRSR/GRI</strong> impact reporting — audit-ready and outcomes-focused.
        </p>
        
        <div className="hero-buttons" role="group" aria-label="Primary actions">
          <button 
            className="btn btn-primary"
            onClick={() => handleScrollToSection('contact')}
            aria-label="Get CSR-Ready today"
          >
            Get CSR-Ready Today
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => handleScrollToSection('services')}
            aria-label="Explore CSR services"
          >
            Explore CSR Services
          </button>
        </div>
        
        <div className="trust-badges" aria-hidden="true">
          Powered by the IntegRaam Ecosystem — StarterRaam • StrategyRaam • ConnectRaam • CapacityRaam • AcceleratorRaam • GlobalRaam
        </div>
      </div>
    </section>
  );
};

export default Hero;