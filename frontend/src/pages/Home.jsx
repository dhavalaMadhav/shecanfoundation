import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Cpu, Award, Users } from 'lucide-react';
import StatCounter from '../components/StatCounter';

const Home = ({ setCurrentPage }) => {
  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.location.hash = `#${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }
  };

  const impactAreas = [
    {
      icon: <BookOpen size={18} />,
      title: 'Digital Literacy',
      desc: 'Developing comprehensive, production-ready coding curricula for girls in underserved and remote regions.'
    },
    {
      icon: <Cpu size={18} />,
      title: 'STEM Mentorship',
      desc: 'Bridging classroom learnings with corporate expectations through 1-on-1 industry partnerships.'
    },
    {
      icon: <Award size={18} />,
      title: 'Leadership Tracks',
      desc: 'Formulating strategic negotiation training, confidence coaching, and corporate navigation toolkits.'
    }
  ];

  const stats = [
    { val: '12', suff: 'K+', label: 'Candidates Empowered' },
    { val: '45', suff: '+', label: 'Cohorts Scaffolded' },
    { val: '98', suff: '%', label: 'Direct Placement Rate' }
  ];

  const reviews = [
    {
      name: 'Priyanka Sen',
      role: 'Alumna / Software Engineer',
      avatar: '👩‍💻',
      quote: 'The engineering bootcamp was rigorous but transformative. It provided the baseline engineering concepts and the direct network referrals I needed to break into the tech industry.'
    },
    {
      name: 'Dr. Sneha Roy',
      role: 'Board Advisor / Tech Principal',
      avatar: '👩‍🔬',
      quote: 'At She Can, we teach robust software modeling and corporate communications. The metrics speak for themselves—candidates graduate fully prepared for modern engineering teams.'
    },
    {
      name: 'Tanya Iyer',
      role: 'Alumna / Product Designer',
      avatar: '🎨',
      quote: 'The leadership cohorts refined my communication strategies, which proved essential during wage negotiations. I highly recommend the foundation tracks.'
    }
  ];

  return (
    <div>
      
      {/* 1. HERO SECTION (Massive SaaS Typography) */}
      <section
        style={{
          minHeight: '85vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxSizing: 'border-box'
        }}
        className="section-pad"
      >
        <div className="max-container" style={{ textAlign: 'center' }}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}
          >
            <motion.span
              variants={itemVariants}
              className="text-caption"
              style={{
                display: 'inline-flex',
                padding: '6px 14px',
                borderRadius: '20px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-color)'
              }}
            >
              Empowering the Next Generation
            </motion.span>

            <motion.h1
              variants={itemVariants}
              className="text-hero"
              style={{ margin: 0 }}
            >
              She Can build.<br />She Can lead.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-body"
              style={{
                maxWidth: '680px',
                margin: '8px 0 8px 0',
                fontSize: '18px'
              }}
            >
              Equipping emerging female talent with full-stack coding skills, strategic corporate communication toolkits, and direct placement networks.
            </motion.p>

            <motion.div
              variants={itemVariants}
              style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '8px' }}
            >
              <button onClick={() => handleNavigate('contact')} className="btn-glass-primary">
                Volunteer Registry <ArrowRight size={14} />
              </button>
              <button onClick={() => handleNavigate('programs')} className="btn-glass">
                Browse Programs
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS SECTION (Borders Only, No Shadows) */}
      <section className="max-container" style={{ paddingBottom: '48px' }}>
        <div style={{ border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-xl)', padding: '48px 32px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '32px',
              textAlign: 'center'
            }}
          >
            {stats.map((stat, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <h3
                  style={{
                    fontSize: '48px',
                    fontWeight: 800,
                    letterSpacing: '-0.04em',
                    color: '#FFFFFF',
                    margin: 0
                  }}
                >
                  <StatCounter endValue={stat.val} suffix={stat.suff} />
                </h3>
                <span className="text-caption">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. IMPACT PILLARS (Whitespace & Grid Alternation) */}
      <section className="section-pad">
        <div className="max-container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 className="text-section" style={{ marginBottom: '16px' }}>
              Systemic Impact Framework
            </h2>
            <p className="text-body" style={{ maxWidth: '580px', margin: '0 auto' }}>
              Our curriculums address structural pipeline problems through targeted, metric-driven operations.
            </p>
          </div>

          <div className="grid-layout-3">
            {impactAreas.map((area, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4 }}
                className="glass-panel glass-card-hover"
                style={{ padding: '32px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', height: '100%' }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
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
                  {area.icon}
                </div>
                <h3 className="text-card" style={{ marginBottom: '12px' }}>
                  {area.title}
                </h3>
                <p className="text-body" style={{ margin: 0, fontSize: '13.5px' }}>
                  {area.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ALUMNI LOGS / REVIEWS */}
      <section className="section-pad" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="max-container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 className="text-section" style={{ marginBottom: '16px' }}>
              Alumni Outcomes
            </h2>
            <p className="text-body">Verified reports from early cohorts and career placements.</p>
          </div>

          <div className="grid-layout-3">
            {reviews.map((rev, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="glass-panel"
                style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px', background: 'var(--bg-card)', height: '100%', justifyContent: 'space-between' }}
              >
                <p className="text-body" style={{ margin: 0, fontStyle: 'italic' }}>
                  "{rev.quote}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '16px', marginTop: '16px' }}>
                  <div style={{ fontSize: '24px', background: 'var(--bg-secondary)', borderRadius: '50%', padding: '4px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{rev.avatar}</div>
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF', margin: 0 }}>{rev.name}</h4>
                    <p className="text-caption" style={{ textTransform: 'none', fontWeight: 400, marginTop: '2px' }}>{rev.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION */}
      <section className="section-pad">
        <div className="max-container">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="glass-panel"
            style={{
              padding: '64px 32px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '24px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)'
            }}
          >
            <Users size={28} style={{ color: '#FFFFFF' }} />
            <h2 className="text-section" style={{ maxWidth: '640px', margin: 0 }}>
              Join the mentoring loop.
            </h2>
            <p className="text-body" style={{ maxWidth: '540px', margin: 0 }}>
              Lend your technical engineering background, leadership tracks, or operational help to build direct placement pathways.
            </p>
            <button onClick={() => handleNavigate('contact')} className="btn-glass-primary" style={{ height: '44px' }}>
              Apply to Volunteer <ArrowRight size={14} />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
