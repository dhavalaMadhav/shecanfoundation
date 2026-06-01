import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, MessageSquare, Award, ArrowRight, Compass, ShieldCheck } from 'lucide-react';
import Modal from '../components/UI/Modal';

const Programs = ({ setCurrentPage }) => {
  const [selectedProgram, setSelectedProgram] = useState(null);

  const programs = [
    {
      id: 'codeshe',
      icon: <Cpu size={18} />,
      title: 'CodeShe: Tech Bootcamps',
      shortDesc: 'Intensive full-stack software development courses covering modern React frameworks and Express APIs.',
      longDesc: 'Our primary software engineering track prepares candidates for active developer roles. We cover programming logic, front-end state management, secure database schemas with Mongoose, and structural deployments. Candidates build functional, hosted portfolios of real-world projects.',
      duration: '12 Weeks (Part-Time / Hybrid)',
      eligibility: 'Women aged 18-28. High school or degree diploma. Prior coding interest is helpful, but zero prior background is fully supported.',
      syllabus: ['Advanced JavaScript (ES6+) & React Components', 'RESTful API Engineering in Node/Express', 'Mongoose Database Modeling & Security', 'Dockerizing & Cloud Deployments (CI/CD)']
    },
    {
      id: 'speakup',
      icon: <MessageSquare size={18} />,
      title: 'SpeakUp: Communications',
      shortDesc: 'Strategic public speaking, corporate navigation, confidence training, and wage negotiation.',
      longDesc: 'Technical skills require professional delivery. SpeakUp grooms candidates in professional writing, presentation design, cross-functional project management, strategic salary negotiation, and confident group leadership.',
      duration: '6 Weeks (Interactive Cohorts)',
      eligibility: 'Open to final-year students, early-career engineers, and working professionals looking to transition to leadership.',
      syllabus: ['Executive Presentation & Public Speaking', 'Structured Conflict Resolution & Negotiation', 'ATS Resume Engineering & Portfolio Audits', 'LinkedIn Networking & Strategic Job Hunt']
    },
    {
      id: 'stemgirls',
      icon: <Compass size={18} />,
      title: 'STEM Girls Initiative',
      shortDesc: 'Weekend robotics bootcamps and early logic-building experiments for school-level girls.',
      longDesc: 'Fostering STEM interest at an early age. We partner with government schools to deliver hands-on robotics workshops, basic programmatic logic tracks, and scientific experiment kits to encourage girls to pursue STEM careers.',
      duration: 'Ongoing (Weekend Workshops)',
      eligibility: 'School girls in grades 9-12 from partnering government or municipal schools.',
      syllabus: ['Algorithmic Logic with Scratch & Blocks', 'Introduction to Microcontrollers & Robotics', 'Applied Scientific Experiments', 'Collaborative Group Science Projects']
    },
    {
      id: 'accelerator',
      icon: <Award size={18} />,
      title: 'Career Accelerator',
      shortDesc: 'Individual mock technical interview loops, portfolio audits, and direct placement lines.',
      longDesc: 'A finishing school for job-ready candidates. We match bootcamp graduates with senior software leaders for intensive coding mock interviews, portfolio reviews, LinkedIn audits, and direct referral loops.',
      duration: '8 Weeks (Individual Mentoring)',
      eligibility: 'Final-year students, bootcamp graduates, or unemployed women actively searching for technology roles.',
      syllabus: ['Data Structures & Algorithmic Mock Loops', 'ATS-Optimized Resume Engineering', 'LinkedIn Networking & Audits', 'Direct Partner Referrals & Fast-Track Paths']
    }
  ];

  const handleApplyRedirect = () => {
    setSelectedProgram(null);
    setCurrentPage('contact');
    window.location.hash = '#contact';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* HEADER */}
      <section className="section-pad">
        <div className="max-container" style={{ textAlign: 'center' }}>
          <span className="text-caption" style={{ padding: '6px 14px', borderRadius: '20px', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-color)' }}>
            Initiatives
          </span>
          <h1 className="text-hero" style={{ marginTop: '24px', marginBottom: '24px' }}>
            Curated tracks for scale.
          </h1>
          <p className="text-body" style={{ maxWidth: '650px', margin: '0 auto', fontSize: '16px' }}>
            From school-level science exposure to rigorous corporate finishing tracks, we formulate standard learning frameworks designed to accelerate employment.
          </p>
        </div>
      </section>

      {/* PROGRAMS GRID */}
      <section className="max-container" style={{ paddingBottom: '120px' }}>
        <div className="grid-layout-3">
          {programs.map((prog, idx) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-panel glass-card-hover"
              style={{
                padding: '32px',
                background: 'var(--bg-card)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%'
              }}
            >
              <div>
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
                    marginBottom: '24px'
                  }}
                >
                  {prog.icon}
                </div>
                <h3 className="text-card" style={{ marginBottom: '12px' }}>
                  {prog.title}
                </h3>
                <p className="text-body" style={{ fontSize: '13.5px', marginBottom: '24px', margin: 0 }}>
                  {prog.shortDesc}
                </p>
              </div>

              <button
                className="btn-glass"
                onClick={() => setSelectedProgram(prog)}
                style={{ padding: '0 16px', fontSize: '12.5px', alignSelf: 'flex-start', marginTop: '16px', height: '36px' }}
              >
                Learn More <ArrowRight size={13} />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DETAIL MODAL */}
      <Modal
        isOpen={!!selectedProgram}
        onClose={() => setSelectedProgram(null)}
        title={selectedProgram?.title || ''}
      >
        {selectedProgram && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <p className="text-body" style={{ margin: 0 }}>
              {selectedProgram.longDesc}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div style={{ padding: '16px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                <h4 style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <ShieldCheck size={14} /> Duration
                </h4>
                <p style={{ margin: 0, fontSize: '13px', color: '#FFFFFF', fontWeight: 600 }}>{selectedProgram.duration}</p>
              </div>

              <div style={{ padding: '16px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                <h4 style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <ShieldCheck size={14} /> Eligibility
                </h4>
                <p style={{ margin: 0, fontSize: '12.5px', color: '#FFFFFF', lineHeight: 1.4 }}>{selectedProgram.eligibility}</p>
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '12px', fontWeight: 700, color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
                Key Syllabus Specifications
              </h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingLeft: '16px', color: 'var(--text-secondary)', fontSize: '13.5px', margin: 0 }}>
                {selectedProgram.syllabus.map((topic, i) => (
                  <li key={i} style={{ lineHeight: 1.4 }}>{topic}</li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
              <button className="btn-glass-primary" onClick={handleApplyRedirect} style={{ flex: 1, height: '44px' }}>
                Apply to Program <ArrowRight size={15} />
              </button>
              <button className="btn-glass" onClick={() => setSelectedProgram(null)} style={{ height: '44px', padding: '0 20px' }}>
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Programs;
