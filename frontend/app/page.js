'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      router.push('/dashboard');
    } else {
      setChecking(false);
    }
  }, []);

  if (checking) return (
    <div style={styles.loadingScreen}>
      <div style={styles.loadingLogo}>⚡</div>
    </div>
  );

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.navLogo}>
          <div style={styles.navLogoIcon}>⚡</div>
          <span style={styles.navLogoText}>RiskAI</span>
        </div>
        <div style={styles.navLinks}>
          <button onClick={() => router.push('/login')} style={styles.loginBtn}>
            Sign In
          </button>
          <button onClick={() => router.push('/signup')} style={styles.signupBtn}>
            Get Started Free
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroBadge}>
          🤖 Powered by Random Forest ML + Groq LLaMA AI
        </div>
        <h1 style={styles.heroTitle}>
          Predict Project Risks
          <span style={styles.heroAccent}> Before They Happen</span>
        </h1>
        <p style={styles.heroSubtitle}>
          RiskAI uses dual AI technology — a Machine Learning model trained on 8,000 projects 
          and a Large Language Model — to predict your project's risk level instantly and give 
          you actionable management strategies.
        </p>
        <div style={styles.heroButtons}>
          <button onClick={() => router.push('/signup')} style={styles.heroPrimaryBtn}>
            Start Predicting Risks →
          </button>
          <button onClick={() => router.push('/login')} style={styles.heroSecondaryBtn}>
            Sign In
          </button>
        </div>

        {/* Stats Row */}
        <div style={styles.statsRow}>
          {[
            { value: '8,000+', label: 'Training Records' },
            { value: '87.81%', label: 'ML Accuracy' },
            { value: '2 AIs', label: 'Dual Prediction' },
            { value: '4', label: 'Risk Levels' },
          ].map((stat, i) => (
            <div key={i} style={styles.statItem}>
              <p style={styles.statValue}>{stat.value}</p>
              <p style={styles.statLabel}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section style={styles.section}>
        <div style={styles.sectionBadge}>How It Works</div>
        <h2 style={styles.sectionTitle}>Get your risk prediction in 3 steps</h2>
        <div style={styles.stepsGrid}>
          {[
            {
              step: '01',
              icon: '📝',
              title: 'Enter Project Details',
              desc: 'Fill in your project name, type and parameters using our smart step-by-step wizard. Each project type has its own tailored parameters.',
            },
            {
              step: '02',
              icon: '🤖',
              title: 'Dual AI Analysis',
              desc: 'Our Random Forest ML model (87.81% accuracy) and Groq LLaMA AI independently analyze your project and predict the risk level.',
            },
            {
              step: '03',
              icon: '📊',
              title: 'Get Insights & Suggestions',
              desc: 'View detailed risk analytics, charts, comparison between both AIs, and get AI-generated actionable suggestions to manage your risk.',
            },
          ].map((item, i) => (
            <div key={i} style={styles.stepCard} className="card-hover">
              <div style={styles.stepNumber}>{item.step}</div>
              <div style={styles.stepIcon}>{item.icon}</div>
              <h3 style={styles.stepTitle}>{item.title}</h3>
              <p style={styles.stepDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ ...styles.section, background: '#f0f4ff' }}>
        <div style={styles.sectionBadge}>Features</div>
        <h2 style={styles.sectionTitle}>Everything you need to manage project risk</h2>
        <div style={styles.featuresGrid}>
          {[
            { icon: '🤖', title: 'Dual AI Prediction', desc: 'Compare predictions from Random Forest ML model and Groq LLaMA 3 AI side by side.' },
            { icon: '📊', title: 'Risk Analytics', desc: 'Beautiful charts showing risk distribution, trends over time and project comparisons.' },
            { icon: '💡', title: 'Smart Suggestions', desc: 'AI-generated actionable advice specific to your project type and risk level.' },
            { icon: '⚡', title: 'Real-time Recalculation', desc: 'Risk is automatically recalculated every time you open a project to stay current.' },
            { icon: '🔒', title: 'Secure Authentication', desc: 'JWT-based authentication with bcrypt password hashing keeps your data safe.' },
            { icon: '📁', title: 'Project Management', desc: 'Create, edit, search and delete projects with a clean Jira-inspired dashboard.' },
          ].map((feature, i) => (
            <div key={i} style={styles.featureCard} className="card-hover">
              <span style={styles.featureIcon}>{feature.icon}</span>
              <h3 style={styles.featureTitle}>{feature.title}</h3>
              <p style={styles.featureDesc}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Risk Levels */}
      <section style={styles.section}>
        <div style={styles.sectionBadge}>Risk Levels</div>
        <h2 style={styles.sectionTitle}>Four levels of risk assessment</h2>
        <div style={styles.riskGrid}>
          {[
            { level: 'Low', color: '#22c55e', icon: '✅', desc: 'Project has manageable risk. Standard monitoring recommended.' },
            { level: 'Medium', color: '#f59e0b', icon: '⚠️', desc: 'Moderate risk detected. Enhanced monitoring and mitigation needed.' },
            { level: 'High', color: '#f97316', icon: '🔶', desc: 'Significant risk factors present. Immediate action plans required.' },
            { level: 'Critical', color: '#ef4444', icon: '🚨', desc: 'Severe risk detected. Project may need restructuring or escalation.' },
          ].map((risk, i) => (
            <div key={i} style={{
              ...styles.riskCard,
              borderTop: `4px solid ${risk.color}`,
              boxShadow: `0 4px 24px ${risk.color}20`,
            }} className="card-hover">
              <span style={styles.riskIcon}>{risk.icon}</span>
              <h3 style={{ ...styles.riskLevel, color: risk.color }}>{risk.level} Risk</h3>
              <p style={styles.riskDesc}>{risk.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section style={{ ...styles.section, background: '#f0f4ff' }}>
        <div style={styles.sectionBadge}>Technology</div>
        <h2 style={styles.sectionTitle}>Built with modern technology</h2>
        <div style={styles.techGrid}>
          {[
            { name: 'Next.js', icon: '▲', desc: 'Frontend' },
            { name: 'Node.js + Express', icon: '🟢', desc: 'Backend' },
            { name: 'MongoDB', icon: '🍃', desc: 'Database' },
            { name: 'Python + Flask', icon: '🐍', desc: 'ML Server' },
            { name: 'Random Forest', icon: '🌲', desc: 'ML Model' },
            { name: 'Groq LLaMA', icon: '✨', desc: 'LLM' },
          ].map((tech, i) => (
            <div key={i} style={styles.techCard}>
              <span style={styles.techIcon}>{tech.icon}</span>
              <p style={styles.techName}>{tech.name}</p>
              <p style={styles.techDesc}>{tech.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Ready to predict your project risks?</h2>
        <p style={styles.ctaSubtitle}>Join RiskAI and get instant AI-powered risk predictions for free.</p>
        <button onClick={() => router.push('/signup')} style={styles.ctaBtn}>
          Get Started Free →
        </button>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerLogo}>
          <span>⚡</span>
          <span style={styles.footerLogoText}>RiskAI</span>
        </div>
        <p style={styles.footerText}>
          AI-Powered Smart Risk Prediction • Final Year Project • MERN Stack + Python ML
        </p>
        <p style={styles.footerCopy}>© 2026 RiskAI. Built with ❤️ using Next.js, Node.js, MongoDB & Python.</p>
      </footer>
    </div>
  );
}

const styles = {
  loadingScreen: {
    minHeight: '100vh', display: 'flex', alignItems: 'center',
    justifyContent: 'center', background: '#f0f4ff',
  },
  loadingLogo: {
    fontSize: '48px', animation: 'pulse 1s infinite',
  },
  container: { minHeight: '100vh', background: '#ffffff' },

  // Navbar
  navbar: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '16px 80px', background: '#ffffff',
    borderBottom: '1px solid #dde3f0', position: 'sticky',
    top: 0, zIndex: 100,
  },
  navLogo: { display: 'flex', alignItems: 'center', gap: '10px' },
  navLogoIcon: {
    width: '36px', height: '36px', background: '#0052cc',
    borderRadius: '8px', display: 'flex', alignItems: 'center',
    justifyContent: 'center', fontSize: '18px',
  },
  navLogoText: { fontSize: '20px', fontWeight: '700', color: '#172b4d' },
  navLinks: { display: 'flex', alignItems: 'center', gap: '12px' },
  loginBtn: {
    padding: '8px 20px', borderRadius: '8px',
    border: '1px solid #dde3f0', background: 'transparent',
    color: '#44546f', fontSize: '14px', cursor: 'pointer',
    fontWeight: '500',
  },
  signupBtn: {
    padding: '8px 20px', borderRadius: '8px', border: 'none',
    background: '#0052cc', color: '#fff', fontSize: '14px',
    cursor: 'pointer', fontWeight: '600',
  },

  // Hero
  hero: {
    padding: '80px 80px 60px',
    background: 'linear-gradient(135deg, #f0f4ff 0%, #e8f0fe 100%)',
    textAlign: 'center',
  },
  heroBadge: {
    display: 'inline-block', padding: '6px 16px', borderRadius: '20px',
    background: '#e8f0fe', border: '1px solid #0052cc30',
    color: '#0052cc', fontSize: '13px', fontWeight: '500',
    marginBottom: '24px',
  },
  heroTitle: {
    fontSize: '52px', fontWeight: '800', color: '#172b4d',
    lineHeight: '1.2', marginBottom: '20px', margin: '0 auto 20px',
    maxWidth: '800px',
  },
  heroAccent: { color: '#0052cc' },
  heroSubtitle: {
    fontSize: '18px', color: '#44546f', lineHeight: '1.7',
    maxWidth: '640px', margin: '0 auto 40px',
  },
  heroButtons: {
    display: 'flex', gap: '16px', justifyContent: 'center',
    marginBottom: '60px',
  },
  heroPrimaryBtn: {
    padding: '14px 32px', borderRadius: '12px', border: 'none',
    background: '#0052cc', color: '#fff', fontSize: '16px',
    fontWeight: '600', cursor: 'pointer',
    boxShadow: '0 4px 24px #0052cc40',
  },
  heroSecondaryBtn: {
    padding: '14px 32px', borderRadius: '12px',
    border: '1px solid #dde3f0', background: '#ffffff',
    color: '#44546f', fontSize: '16px', cursor: 'pointer',
  },
  statsRow: {
    display: 'flex', justifyContent: 'center', gap: '48px',
    padding: '32px', background: '#ffffff', borderRadius: '16px',
    border: '1px solid #dde3f0', boxShadow: '0 4px 24px #0052cc10',
    maxWidth: '700px', margin: '0 auto',
  },
  statItem: { textAlign: 'center' },
  statValue: { fontSize: '28px', fontWeight: '800', color: '#0052cc', margin: '0 0 4px' },
  statLabel: { fontSize: '13px', color: '#8590a2', margin: 0 },

  // Sections
  section: {
    padding: '80px',
    textAlign: 'center',
  },
  sectionBadge: {
    display: 'inline-block', padding: '4px 14px', borderRadius: '20px',
    background: '#e8f0fe', color: '#0052cc', fontSize: '12px',
    fontWeight: '600', marginBottom: '16px', textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  sectionTitle: {
    fontSize: '36px', fontWeight: '700', color: '#172b4d',
    marginBottom: '48px', margin: '0 auto 48px', maxWidth: '600px',
  },

  // Steps
  stepsGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px', maxWidth: '1000px', margin: '0 auto',
  },
  stepCard: {
    background: '#ffffff', borderRadius: '16px', padding: '32px 24px',
    border: '1px solid #dde3f0', boxShadow: '0 2px 8px #0052cc08',
    textAlign: 'left',
  },
  stepNumber: {
    fontSize: '13px', fontWeight: '700', color: '#0052cc',
    marginBottom: '16px', letterSpacing: '1px',
  },
  stepIcon: { fontSize: '36px', marginBottom: '16px' },
  stepTitle: { fontSize: '18px', fontWeight: '600', color: '#172b4d', marginBottom: '12px' },
  stepDesc: { fontSize: '14px', color: '#44546f', lineHeight: '1.7', margin: 0 },

  // Features
  featuresGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px', maxWidth: '1000px', margin: '0 auto',
  },
  featureCard: {
    background: '#ffffff', borderRadius: '14px', padding: '24px',
    border: '1px solid #dde3f0', textAlign: 'left',
    boxShadow: '0 2px 8px #0052cc08',
  },
  featureIcon: { fontSize: '28px', display: 'block', marginBottom: '12px' },
  featureTitle: { fontSize: '15px', fontWeight: '600', color: '#172b4d', marginBottom: '8px' },
  featureDesc: { fontSize: '13px', color: '#44546f', lineHeight: '1.6', margin: 0 },

  // Risk Levels
  riskGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '20px', maxWidth: '1000px', margin: '0 auto',
  },
  riskCard: {
    background: '#ffffff', borderRadius: '14px', padding: '24px',
    border: '1px solid #dde3f0', textAlign: 'left',
  },
  riskIcon: { fontSize: '28px', display: 'block', marginBottom: '12px' },
  riskLevel: { fontSize: '16px', fontWeight: '700', marginBottom: '8px' },
  riskDesc: { fontSize: '13px', color: '#44546f', lineHeight: '1.6', margin: 0 },

  // Tech Stack
  techGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)',
    gap: '16px', maxWidth: '1000px', margin: '0 auto',
  },
  techCard: {
    background: '#ffffff', borderRadius: '12px', padding: '20px 16px',
    border: '1px solid #dde3f0', textAlign: 'center',
    boxShadow: '0 2px 8px #0052cc08',
  },
  techIcon: { fontSize: '28px', display: 'block', marginBottom: '8px' },
  techName: { fontSize: '13px', fontWeight: '600', color: '#172b4d', margin: '0 0 4px' },
  techDesc: { fontSize: '11px', color: '#8590a2', margin: 0 },

  // CTA
  ctaSection: {
    padding: '80px', textAlign: 'center',
    background: 'linear-gradient(135deg, #0052cc 0%, #0065ff 100%)',
  },
  ctaTitle: { fontSize: '36px', fontWeight: '700', color: '#ffffff', marginBottom: '16px' },
  ctaSubtitle: { fontSize: '16px', color: 'rgba(255,255,255,0.8)', marginBottom: '32px' },
  ctaBtn: {
    padding: '16px 40px', borderRadius: '12px', border: 'none',
    background: '#ffffff', color: '#0052cc', fontSize: '16px',
    fontWeight: '700', cursor: 'pointer',
    boxShadow: '0 4px 24px rgba(0,0,0,0.2)',
  },

  // Footer
  footer: {
    padding: '40px 80px', background: '#172b4d',
    textAlign: 'center',
  },
  footerLogo: {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    gap: '8px', fontSize: '20px', marginBottom: '12px',
  },
  footerLogoText: { fontWeight: '700', color: '#ffffff' },
  footerText: { fontSize: '13px', color: '#8590a2', marginBottom: '8px' },
  footerCopy: { fontSize: '12px', color: '#606080', margin: 0 },
};