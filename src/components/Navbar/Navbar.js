import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} aria-label="Primary navigation">
      <div className="navbar-container">
        <div className="navbar-brand">
          <a href="#home" onClick={(e) => handleLinkClick(e, 'home')} aria-label="CSRight home">
            <strong>CSRight</strong>
          </a>
        </div>

        <button
          className={`mobile-menu-toggle ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={handleMenuToggle}
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-menu ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>About</a>
          <a href="#services" onClick={(e) => handleLinkClick(e, 'services')}>Services</a>
          <a href="#workflow" onClick={(e) => handleLinkClick(e, 'workflow')}>Workflow</a>
          <a href="#portfolio" onClick={(e) => handleLinkClick(e, 'portfolio')}>Portfolio</a>
          <a href="#updates" onClick={(e) => handleLinkClick(e, 'updates')}>Updates</a>
          <a 
            href="#contact" 
            className="navbar-cta"
            onClick={(e) => handleLinkClick(e, 'contact')}
            aria-label="Contact CSRight"
          >
            Get CSR-Ready
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;