import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Cloud,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers3,
  Network,
  NotebookPen,
  UserRound,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { cloudResources } from '../data/cloudResources';
import { facultyProfile } from '../data/mockFaculty';
import { publicDashboardProfile } from '../data/publicDashboardProfile';
import { socialLinks } from '../data/socialLinks';
import { useAuth } from '../context/AuthContext';
import { getProfilePhotoUrl } from '../services/profilePhoto';
import './CloudLibraryPage.css';

const cloudLibraryRepositoryUrl = 'https://github.com/yasasvisri2006-ship-it/Digital-Library-System';

function GithubMark({ className }) {
  return (
    <svg className={className} aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1 1.87-.74 2.16-1.18.1-.73.39-1.23.7-1.51-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.08 1.15a10.68 10.68 0 0 1 5.6 0c2.13-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.29-2.62 5.23-5.11 5.51.4.35.75 1.03.75 2.08v3.09c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}

const cloudConnectItems = [
  { label: 'LinkedIn', url: socialLinks.linkedin, tone: 'linkedin' },
  { label: 'GitHub', url: socialLinks.github, tone: 'github' },
  { label: 'Resume', to: '/my-resume', icon: FileText, tone: 'resume' },
];

const shortcuts = [
  { title: 'AWS Training', icon: GraduationCap, url: cloudResources[0].url },
  { title: 'Cloud Fundamentals', icon: BookOpen, url: cloudResources[1].url },
  { title: 'Cloud Architecture', icon: Network, url: cloudResources[2].url },
  { title: 'Modules', icon: Layers3, to: '/cloud-aws/modules' },
  { title: 'My Learning Hub', icon: NotebookPen, to: '/cloud-aws/learning' },
];

function CloudWelcomeBanner() {
  return (
    <motion.section
      className="ds-welcome library-hero cloud-library-hero"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="ds-welcome-copy library-hero-copy">
        <span className="library-hero-eyebrow">CLOUD COMPUTING LEARNING SPACE</span>
        <h1>Welcome to the<br /><em>Cloud Computing Library</em></h1>
        <p className="library-hero-subtitle">Discover. Learn. Grow.</p>
        <p className="library-hero-description">
          Explore cloud concepts, official AWS learning resources, and a personal space for your progress, lab notes, and certificates.
        </p>
        <div className="cloud-library-actions">
          <Link to="/cloud-aws/learning" className="library-hero-action">
            Explore Cloud Learning <ArrowRight size={16} />
          </Link>
          <a
            href={cloudLibraryRepositoryUrl}
            className="cloud-library-github"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubMark /> View on GitHub <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </motion.section>
  );
}

function CloudQuickAccessPanel() {
  return (
    <section className="ds-panel cloud-quick-access" aria-labelledby="cloud-quick-access-heading">
      <div className="ds-section-heading">
        <span className="ds-section-icon"><Cloud size={17} /></span>
        <div>
          <span className="ds-eyebrow">START EXPLORING</span>
          <h2 id="cloud-quick-access-heading">Quick Access</h2>
        </div>
      </div>
      <div className="ds-quick-grid cloud-quick-grid">
        {shortcuts.map(({ title, icon: Icon, to, url }, index) => {
          const contents = (
            <>
              <span className="ds-quick-icon"><Icon size={20} strokeWidth={1.8} /></span>
              <strong>{title}</strong>
              <span className="ds-card-number">0{index + 1}</span>
              <ArrowUpRight className="ds-quick-arrow" size={14} />
            </>
          );
          return to ? (
            <Link className="ds-quick-card rose" key={title} to={to} aria-label={title}>
              {contents}
            </Link>
          ) : (
            <a className="ds-quick-card rose" key={title} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${title} (opens in a new tab)`}>
              {contents}
            </a>
          );
        })}
      </div>
    </section>
  );
}

function FeaturedCloudResources() {
  return (
    <section className="ds-panel cloud-featured-resources" aria-labelledby="cloud-resources-heading">
      <div className="ds-section-heading">
        <span className="ds-section-icon"><BookOpen size={17} /></span>
        <div>
          <span className="ds-eyebrow">TRUSTED LEARNING LINKS</span>
          <h2 id="cloud-resources-heading">Featured Resources</h2>
        </div>
        <Link to="/cloud-aws/learning" className="ds-view-all">View All <ArrowRight size={14} /></Link>
      </div>
      <div className="cloud-resource-list">
        {cloudResources.map(({ title, description, url }) => (
          <a href={url} key={url} target="_blank" rel="noopener noreferrer">
            <span className="cloud-resource-icon"><Cloud size={16} /></span>
            <span className="cloud-resource-copy"><strong>{title}</strong><small>{description}</small></span>
            <ArrowUpRight size={15} />
          </a>
        ))}
      </div>
    </section>
  );
}

function CloudStudentIdentityCard() {
  const { user } = useAuth();
  const displayedUser = user?.role === 'student' ? user : publicDashboardProfile;
  const studentProfile = displayedUser.studentProfile || {};
  const displayedBranch = studentProfile.branch === 'CSE (DS)'
    ? 'BTech CSE (DS)'
    : studentProfile.branch || 'Not provided';
  const [hasLogo, setHasLogo] = useState(true);
  const [failedPhotoUrl, setFailedPhotoUrl] = useState('');
  const studentPhotoUrl = displayedUser.isDemo
    ? '/images/student-photo.png'
    : getProfilePhotoUrl(studentProfile);
  const hasStudentPhoto = Boolean(studentPhotoUrl && failedPhotoUrl !== studentPhotoUrl);

  return (
    <article className="ds-id-card" aria-label="Cloud Computing student identity card">
      <div className="ds-id-header">
        {hasLogo
          ? <img src="/images/mbu-logo.png" alt="Mohan Babu University" onError={() => setHasLogo(false)} />
          : <span className="ds-id-brand"><strong>MBU</strong><small>MOHAN BABU UNIVERSITY</small></span>}
        <span className="ds-id-divider" />
        <span className="ds-id-title">CLOUD COMPUTING<br />LIBRARY</span>
      </div>
      <div className="ds-id-body">
        <div className="ds-id-person">
          <span className="ds-student-photo">
            {hasStudentPhoto
              ? <img src={studentPhotoUrl} alt={`${displayedUser.name} profile`} crossOrigin="use-credentials" onError={() => setFailedPhotoUrl(studentPhotoUrl)} />
              : <UserRound size={35} />}
          </span>
          <div className="ds-id-fields">
            <p><span>Name:</span><strong>{displayedUser.name}</strong></p>
            <p><span>Branch:</span><strong>{displayedBranch}</strong></p>
          </div>
        </div>
        <div className="ds-id-bottom">
          <p><span>Semester:</span><strong>{studentProfile.semester || 'Not provided'}</strong></p>
          <p><span>Registration Number:</span><strong>{studentProfile.studentId || 'Not provided'}</strong></p>
        </div>
      </div>
    </article>
  );
}

function CloudFacultyCard() {
  return (
    <article className="ds-faculty-card" aria-label="Faculty Information">
      <div className="ds-faculty-heading"><UserRound size={18} /><h2>Faculty Information</h2></div>
      <div className="ds-faculty-details">
        <p><span>Faculty Name</span><strong>{facultyProfile.name}</strong></p>
        <p><span>Designation</span><strong>{facultyProfile.title}</strong></p>
      </div>
    </article>
  );
}

function CloudConnectCard() {
  return (
    <section className="ds-connect-card cloud-connect-card" aria-labelledby="cloud-connect-heading">
      <div className="ds-connect-heading">
        <h2 id="cloud-connect-heading">Connect with me</h2>
        <span />
      </div>
      <div className="ds-connect-grid">
        {cloudConnectItems.map(({ label, url, to, icon: Icon, tone }) => {
          const contents = (
            <>
              <span className="ds-connect-icon">
                {tone === 'linkedin' ? <span className="ds-linkedin-mark" aria-hidden="true">in</span> : null}
                {tone === 'github' ? <GithubMark className="ds-github-mark" /> : null}
                {Icon ? <Icon size={17} strokeWidth={2} /> : null}
              </span>
              <strong>{label}</strong>
              <ExternalLink className="ds-connect-external" size={11} />
            </>
          );

          return to ? (
            <Link
              key={label}
              className={`ds-connect-item ${tone}`}
              to={to}
              aria-label={`${label} (opens resume section)`}
            >
              {contents}
            </Link>
          ) : (
            <a
              key={label}
              className={`ds-connect-item ${tone}`}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (opens in a new tab)`}
            >
              {contents}
            </a>
          );
        })}
      </div>
    </section>
  );
}

function CloudLearningNote() {
  return (
    <article className="ds-motivation-card cloud-learning-note">
      <Cloud size={28} strokeWidth={1.6} />
      <p>Learn cloud concepts<br />and practice safely</p>
    </article>
  );
}

export default function CloudLibraryPage() {
  return (
    <div className="ds-dashboard cloud-library-dashboard">
      <div className="ds-dashboard-primary">
        <CloudWelcomeBanner />
        <main className="ds-dashboard-main">
          <CloudQuickAccessPanel />
          <FeaturedCloudResources />
        </main>
      </div>
      <div className="ds-dashboard-profile-column">
        <div className="ds-dashboard-identity">
          <CloudStudentIdentityCard />
          <CloudFacultyCard />
        </div>
        <aside className="ds-dashboard-aside" aria-label="Cloud Computing information">
          <CloudConnectCard />
          <CloudLearningNote />
          <Link to="/cloud-aws/learning" className="ds-resume-link">
            <NotebookPen size={15} /> Open Cloud Learning Hub <ArrowRight size={14} />
          </Link>
        </aside>
      </div>
    </div>
  );
}
