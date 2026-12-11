import { BookOpen, Cloud, LineChart, Sparkles } from 'lucide-react';

export default function AuthLayout({ children, variant }) {
  const isRegister = variant === 'register';

  return (
    <main className={`mbu-auth-page${isRegister ? ' is-register' : ''}`}>
      <section className="mbu-auth-story" aria-label="Mohan Babu University Digital Library">
        <img className="mbu-auth-campus" src="/assets/library-building-hero-crop.png" alt="" />
        <div className="mbu-auth-story-tint" />
        <div className="mbu-auth-brand">
          <img src="/images/mbu-logo.png" alt="Mohan Babu University" />
          <span />
          <em>Learners Today<br />Leaders Tomorrow</em>
        </div>
        <div className="mbu-auth-story-copy">
          <span className="mbu-auth-kicker">WELCOME TO YOUR</span>
          <h2>ACADEMIC<br /><strong>LIBRARY SPACE</strong></h2>
          <p>Discover trusted resources. Learn with purpose. Grow with confidence.</p>
        </div>
        <span className="mbu-auth-slogan">Learn<br />Practice<br />Grow</span>
        <div className="mbu-auth-story-footer">
          <span><BookOpen size={15} /> Study Materials</span>
          <i />
          <span><LineChart size={15} /> Data Science</span>
          <i />
          <span><Cloud size={15} /> Cloud Computing</span>
        </div>
        <Sparkles className="mbu-auth-sparkle" size={22} aria-hidden="true" />
      </section>

      <section className="mbu-auth-panel">
        <div className="mbu-auth-card">
          {children}
        </div>
      </section>
    </main>
  );
}
