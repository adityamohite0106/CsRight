import React, { useEffect, useRef } from 'react';
import './About.css';

const About = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.2,
    });

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  const pillars = [
    {
      icon: '📌',
      title: 'End-to-End CSR & NGO Coverage',
      description: 'From CSR-1, 12A/80G, NGO-Darpan/E-Anudaan to corporate policy, budgeting, due diligence, and CSR-2 filing — every step of the CSR lifecycle under one system.',
      linkText: 'Explore services →',
      linkId: 'services'
    },
    {
      icon: '⚖️',
      title: 'Law + Strategy Fusion (Sec.135 • Schedule VII)',
      description: 'We blend statutory compliance with strategic CSR planning, SDG/ESG mapping, and board-ready governance for outcomes that withstand audits.',
      linkText: 'See how it works →',
      linkId: 'workflow'
    },
    {
      icon: '📊',
      title: 'Data-Driven Impact (MEL • ToC • SROI)',
      description: 'Robust MEL frameworks, Theory of Change, dashboards, and SROI quantify results and power BRSR/GRI-aligned reporting.',
      linkText: 'Learn more →',
      linkId: 'updates'
    },
    {
      icon: '🌐',
      title: 'Ecosystem Power (Starter → Global)',
      description: 'The IntegRaam network connects corporates, NGOs, and delivery partners for speed, compliance, and scale — from StarterRaam to GlobalRaam.',
      linkText: 'Talk to an expert →',
      linkId: 'contact'
    }
  ];

  const handleLinkClick = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section id="about" className="about-section" aria-label="About CSRight — CSR Compliance & Impact Advisory">
      <div className="container">
        <div className="about-header text-center">
          <h2>CSR Compliance & Impact Advisory in India — The CSRight Promise</h2>
          <p>
            <strong>Boards demand certainty. Communities expect measurable outcomes.</strong><br />
            CSRight turns CSR law into a predictable operating system — aligning <strong>Sec.135</strong>, <strong>Schedule VII</strong>, and <strong>CSR-2</strong> requirements with strategy, so filings are on time and <em>impact is easy to evidence</em>.
            Powered by the IntegRaam Ecosystem.
          </p>
        </div>

        <div className="pillars-grid" role="list" aria-label="CSRight Pillars">
          {pillars.map((pillar, index) => (
            <article
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="pillar-card"
              role="listitem"
            >
              <div className="pillar-icon" aria-hidden="true">
                {pillar.icon}
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
              <button
                className="pillar-link"
                onClick={() => handleLinkClick(pillar.linkId)}
              >
                {pillar.linkText}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;