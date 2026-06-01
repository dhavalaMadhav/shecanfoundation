import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Globe, Lightbulb } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Heart size={15} />,
      title: 'Empathy-First Mentoring',
      desc: 'Developing structured learning environments based on active listening, continuous validation, and peer networks.'
    },
    {
      icon: <Globe size={15} />,
      title: 'Equitable Tech Access',
      desc: 'Providing baseline compute hardware, network allocations, and server credits in high-need locales.'
    },
    {
      icon: <Lightbulb size={15} />,
      title: 'Practical Innovation',
      desc: 'Enforcing robust engineering methods, real deployments, and operational tools over dry slides.'
    }
  ];

  const team = [
    {
      name: 'Anjali Sharma',
      role: 'Founder & Director',
      image: '👩🏽‍💼',
      bio: 'Ex-Tech executive with 15+ years curating enterprise product structures. Focused on scaling tech opportunities.'
    },
    {
      name: 'Rohan Mehra',
      role: 'Head of Engineering',
      image: '👨🏻‍💻',
      bio: 'Systems Architect and educator. Standardizes frontend, API, database, and pipeline curriculums.'
    },
    {
      name: 'Dr. Priya Nair',
      role: 'Corporate Placement Lead',
      image: '👩🏼‍🔬',
      bio: 'Spearheading industrial recruitment pipelines and corporation internships to match alumni to vacancies.'
    }
  ];

  const timeline = [
    {
      year: '2022',
      title: 'Inception in Pune',
      desc: 'Formulated operational protocols with an initial cohort of 25 candidates studying Python models.'
    },
    {
      year: '2023',
      title: 'Multi-City Scaling',
      desc: 'Expanded technical labs to Bangalore and Hyderabad. Secured 50 weekly industry mentors.'
    },
    {
      year: '2024',
      title: 'Enterprise Partnerships',
      desc: 'Established fast-track hiring pipelines with 12 technology partners for direct apprentice placement.'
    },
    {
      year: '2025',
      title: 'Digital LMS Deployment',
      desc: 'Rolled out a custom asynchronous curriculum portal, extending bootcamps to remote rural applicants.'
    },
    {
      year: '2026',
      title: '12,000 Graduates reached',
      desc: 'Boasting a 98% placement rate into active technology teams, backed entirely by volunteer mentors.'
    }
  ];

  return (
    <div style={{ boxSizing: 'border-box' }}>
      
      {/* 1. VISION HERO */}
      <section className="section-pad">
        <div className="max-container" style={{ textAlign: 'center' }}>
          <span className="text-caption" style={{ padding: '6px 14px', borderRadius: '20px', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-color)' }}>
            Overview
          </span>
          <h1 className="text-hero" style={{ marginTop: '24px', marginBottom: '24px' }}>
            Bridging the gap in tech.
          </h1>
          <p className="text-body" style={{ maxWidth: '680px', margin: '0 auto', fontSize: '16.5px' }}>
            She Can Foundation is a registered non-profit organization designed as a premium skills-enablement model. By providing focused software engineering curriculums, executive leadership coaching, and industry connections, we prepare young women to secure high-growth digital careers.
          </p>
        </div>
      </section>

      {/* 2. VALUES */}
      <section className="max-container" style={{ paddingBottom: '64px' }}>
        <div className="grid-layout-3">
          {values.map((val, idx) => (
            <div key={idx} className="glass-panel" style={{ padding: '32px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px'
                }}
              >
                {val.icon}
              </div>
              <h3 className="text-card" style={{ marginBottom: '12px' }}>{val.title}</h3>
              <p className="text-body" style={{ margin: 0, fontSize: '13.5px' }}>{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TEAM */}
      <section className="section-pad" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="max-container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 className="text-section" style={{ margin: 0 }}>
              Team
            </h2>
            <p className="text-body" style={{ marginTop: '8px' }}>The leadership team coordinating our engineering programs.</p>
          </div>

          <div className="grid-layout-3">
            {team.map((member, idx) => (
              <div key={idx} className="glass-panel glass-card-hover" style={{ padding: '32px', background: 'var(--bg-card)', textAlign: 'center', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>{member.image}</div>
                <h3 className="text-card" style={{ marginBottom: '4px' }}>{member.name}</h3>
                <span className="text-caption" style={{ color: 'var(--text-muted)' }}>
                  {member.role}
                </span>
                <p className="text-body" style={{ marginTop: '16px', fontSize: '13px', margin: '16px 0 0 0' }}>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CHRONICLES TIMELINE */}
      <section className="section-pad">
        <div className="max-container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 className="text-section" style={{ margin: 0 }}>
              Chronology
            </h2>
            <p className="text-body" style={{ marginTop: '8px' }}>Tracking our development and scaling achievements.</p>
          </div>

          {/* SAAS LINEAR TIMELINE */}
          <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
            {/* Center Line */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: '50%',
                width: '1px',
                background: 'var(--border-color)',
                transform: 'translateX(-50%)',
                opacity: 0.8
              }}
              className="timeline-line"
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {timeline.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4 }}
                    style={{
                      display: 'flex',
                      justifyContent: isEven ? 'flex-start' : 'flex-end',
                      width: '100%',
                      position: 'relative'
                    }}
                    className="timeline-item-container"
                  >
                    {/* Node Dot */}
                    <div
                      style={{
                        position: 'absolute',
                        left: '50%',
                        top: '20px',
                        transform: 'translateX(-50%)',
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: '#FFFFFF',
                        border: '2px solid var(--bg-primary)',
                        zIndex: 2
                      }}
                      className="timeline-node"
                    />

                    {/* Content Box */}
                    <div
                      className="glass-panel"
                      style={{
                        width: '45%',
                        padding: '24px',
                        position: 'relative',
                        background: 'var(--bg-card)'
                      }}
                      className="timeline-content-card glass-panel"
                    >
                      <span
                        style={{
                          fontSize: '14px',
                          fontWeight: 700,
                          color: '#FFFFFF',
                          display: 'block',
                          marginBottom: '4px'
                        }}
                      >
                        {item.year}
                      </span>
                      <h4 className="text-card" style={{ fontSize: '15px', marginBottom: '6px' }}>
                        {item.title}
                      </h4>
                      <p className="text-body" style={{ fontSize: '13px', margin: 0 }}>
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .timeline-line {
            left: 20px !important;
          }
          .timeline-node {
            left: 20px !important;
            transform: translateX(-50%) !important;
          }
          .timeline-item-container {
            justify-content: flex-end !important;
          }
          .timeline-content-card {
            width: calc(100% - 50px) !important;
          }
        }
      `}</style>
    </div>
  );
};

export default About;
