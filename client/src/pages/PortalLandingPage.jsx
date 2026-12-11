import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Cloud, Database, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import './PortalLandingPage.css';

const domains = [
  {
    title: 'Data Science',
    description: 'Access study materials, resources, and tools for Data Science.',
    to: '/dashboard',
    icon: Database,
    label: 'Explore Data Science',
  },
  {
    title: 'Cloud Computing',
    description: 'Access resources and learning materials for Cloud Computing.',
    to: '/cloud-aws',
    icon: Cloud,
    label: 'Explore Cloud Computing',
  },
];

export default function PortalLandingPage() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="portal-welcome-page">
      <motion.section
        className="portal-welcome-content"
        aria-labelledby="portal-welcome-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <span className="portal-welcome-rule" aria-hidden="true" />
        <h1 id="portal-welcome-heading">
          Welcome to the{' '}
          <strong>Digital Library Portal</strong>
        </h1>
        <p className="portal-welcome-tagline">Explore. Learn. Grow.</p>
        <span className="portal-welcome-divider" aria-hidden="true" />

        <div className="portal-domain-picker">
          <h2><Sparkles size={16} aria-hidden="true" /> Choose Your Domain</h2>
          <div className="portal-domain-grid">
            {domains.map(({ title, description, to, icon: Icon, label }, index) => (
              <motion.div
                className="portal-domain-card-motion"
                key={title}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.12 + index * 0.12, ease: 'easeOut' }}
                whileHover={reduceMotion ? undefined : { y: -5, scale: 1.015 }}
                whileTap={reduceMotion ? undefined : { scale: 0.985 }}
              >
                <Link className="portal-domain-card" to={to} aria-label={label}>
                  <span className="portal-domain-icon"><Icon size={42} strokeWidth={1.7} /></span>
                  <strong className="portal-domain-title">{title}</strong>
                  <span className="portal-domain-description">{description}</span>
                  <span className="portal-domain-action">Explore <ArrowRight size={16} /></span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </main>
  );
}
