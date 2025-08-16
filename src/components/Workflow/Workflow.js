import React, { useEffect, useRef } from 'react';
import './Workflow.css';

const Workflow = () => {
  const stepsRef = useRef([]);

  useEffect(() => {
    const handleIntersection = (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('animate-in');
          }, index * 150); // Stagger animation
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.3,
    });

    stepsRef.current.forEach((step) => {
      if (step) observer.observe(step);
    });

    return () => {
      stepsRef.current.forEach((step) => {
        if (step) observer.unobserve(step);
      });
    };
  }, []);

  const steps = [
    {
      icon: '🧠',
      title: 'Consultation & Needs Assessment',
      description: 'We analyze your CSR goals, legal obligations, and organizational context to create a tailored plan.',
      position: 'left'
    },
    {
      icon: '🧾',
      title: 'Compliance & Readiness Audit',
      description: 'We ensure legal compliance, assess NGO partners, and identify process gaps before implementation.',
      position: 'right'
    },
    {
      icon: '🎯',
      title: 'Strategic CSR Planning',
      description: 'Define budgets, impact targets, and project priorities aligned with Sec.135 & Schedule VII requirements.',
      position: 'left'
    },
    {
      icon: '🤝',
      title: 'Implementation & Partner Onboarding',
      description: 'Onboard verified NGOs, execute projects, and ensure resources are allocated for maximum impact.',
      position: 'right'
    },
    {
      icon: '📈',
      title: 'Monitoring & Evaluation',
      description: 'Track project progress with dashboards, MEL frameworks, and impact KPIs in real time.',
      position: 'left'
    },
    {
      icon: '📣',
      title: 'Reporting & Stakeholder Communication',
      description: 'Generate BRSR/GRI reports, case studies, and stakeholder updates with full transparency.',
      position: 'right'
    }
  ];

  return (
    <section id="workflow" className="workflow-section" aria-label="How CSRight Works — 6-Step CSR Process">
      <div className="container">
        <div className="workflow-header text-center">
          <h2>Our 6-Step CSR Process</h2>
          <p>
            From initial consultation to stakeholder communication, we guide corporates and NGOs with a predictable,
            transparent, and measurable CSR workflow.
          </p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line" aria-hidden="true">
            <div className="timeline-progress"></div>
          </div>

          {steps.map((step, index) => (
            <div
              key={index}
              ref={(el) => (stepsRef.current[index] = el)}
              className={`timeline-step ${step.position}`}
              role="listitem"
            >
              <div className="timeline-content">
                <div className="step-icon" aria-hidden="true">
                  <span className="emoji" role="img" aria-label={step.title}>
                    {step.icon}
                  </span>
                </div>
                <div className="step-text">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
              <div className="timeline-dot" aria-hidden="true"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;