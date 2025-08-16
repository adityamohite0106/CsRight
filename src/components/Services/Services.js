import React, { useState } from 'react';
import './Services.css';

const Services = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'corporate', label: 'Corporate CSR' },
    { key: 'ngo', label: 'NGO Services' },
    { key: 'impact', label: 'Impact Measurement' },
    { key: 'tech', label: 'Technology' },
    { key: 'communication', label: 'Impact Communication' }
  ];

  const services = [
    // Corporate CSR
    { category: 'corporate', icon: '📝', title: 'Policy Drafting & Review', description: 'Design CSR policies aligned with Sec.135 and Schedule VII requirements.' },
    { category: 'corporate', icon: '📊', title: 'Budget Planning & Allocation', description: 'Strategic planning of CSR budgets to maximize impact and ensure compliance.' },
    { category: 'corporate', icon: '🔍', title: 'Partner NGO Due Diligence', description: 'Verify NGO credibility and CSR-readiness before partnership.' },
    { category: 'corporate', icon: '✅', title: 'MCA CSR-2 Filing', description: 'Accurate and timely CSR-2 submissions to MCA.' },
    { category: 'corporate', icon: '🌐', title: 'ESG & SDG Mapping', description: 'Integrate sustainability goals into corporate CSR strategy.' },
    { category: 'corporate', icon: '🛡️', title: 'Risk & Audit Support', description: 'Mitigate legal and operational CSR risks effectively.' },

    // NGO Services
    { category: 'ngo', icon: '🧾', title: 'CSR-1 Registration', description: 'Get your NGO registered to receive CSR funding.' },
    { category: 'ngo', icon: '📜', title: '12A & 80G Certification', description: 'Tax benefits for donations with legal compliance.' },
    { category: 'ngo', icon: '🏛️', title: 'NGO-Darpan & E-Anudaan Registration', description: 'Government-approved registrations for funding eligibility.' },
    { category: 'ngo', icon: '📋', title: 'CSR Readiness Audit', description: 'Ensure your NGO is audit-ready for corporate funding.' },
    { category: 'ngo', icon: '✍️', title: 'Proposal Writing & Fundraising', description: 'Craft winning CSR proposals to attract funding.' },
    { category: 'ngo', icon: '🧭', title: 'Governance Setup', description: 'Set up robust NGO governance for credibility and impact.' },

    // Impact Measurement
    { category: 'impact', icon: '🧠', title: 'MEL Frameworks', description: 'Design monitoring, evaluation, and learning systems.' },
    { category: 'impact', icon: '🧭', title: 'Theory of Change', description: 'Visualize and plan measurable impact pathways.' },
    { category: 'impact', icon: '💹', title: 'SROI Analysis', description: 'Measure social return on investment accurately.' },
    { category: 'impact', icon: '📈', title: 'Dashboards', description: 'Interactive dashboards to track CSR and impact KPIs.' },

    // Technology Solutions
    { category: 'tech', icon: '💳', title: 'NGO Websites & Donation Gateways', description: 'Build professional websites with secure donation portals.' },
    { category: 'tech', icon: '🤝', title: 'Donor CRM', description: 'Manage donors efficiently with CRM solutions.' },
    { category: 'tech', icon: '📅', title: 'Compliance Tracking Tools', description: 'Track CSR compliance and deadlines digitally.' },
    { category: 'tech', icon: '🖥️', title: 'CSR Reporting Dashboards', description: 'Visualize and report CSR data effortlessly.' },

    // Impact Communication
    { category: 'communication', icon: '📘', title: 'Annual Reports (BRSR/GRI-Aligned)', description: 'Create professional, auditor-ready impact reports.' },
    { category: 'communication', icon: '⭐', title: 'Case Studies', description: 'Document CSR success stories with measurable results.' },
    { category: 'communication', icon: '🎯', title: 'Donor Presentations', description: 'Pitch CSR projects effectively to potential donors.' },
    { category: 'communication', icon: '📣', title: 'Public Campaigns', description: 'Showcase impact and increase brand visibility.' }
  ];

  const filteredServices = activeFilter === 'all' 
    ? services 
    : services.filter(service => service.category === activeFilter);

  const handleFilterClick = (filterKey) => {
    setActiveFilter(filterKey);
  };

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="services-header text-center">
          <h2>Our Services — CSR Compliance, NGO Readiness & Impact</h2>
          <p>
            From strategy to execution, our end-to-end services cover every aspect of CSR compliance, impact measurement, and technology solutions for corporates and NGOs.
          </p>
        </div>

        <div className="service-filters" role="tablist" aria-label="Filter services by category">
          {filters.map((filter) => (
            <button
              key={filter.key}
              className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
              onClick={() => handleFilterClick(filter.key)}
              role="tab"
              aria-selected={activeFilter === filter.key}
              aria-pressed={activeFilter === filter.key}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="services-grid">
          {filteredServices.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                <span className="emoji" role="img" aria-label={service.title}>
                  {service.icon}
                </span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;