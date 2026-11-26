import Link from "next/link";
import { ModuleCard } from "@/components/module-card";
import { modules } from "@/lib/modules";

export default function HomePage() {
  return (
    <div className="dashboard page-enter">
      <section className="welcome-row">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> A SPACE TO READ, LEARN & IMAGINE</p>
          <h1>Stories hold many<br /><span>paths inward.</span></h1>
          <p className="welcome-description">Explore the living world of Rāmakathā, one thoughtful step at a time.</p>
          <Link className="primary-link" href="/explorer">Explore the platform <span aria-hidden="true">→</span></Link>
        </div>
        <div className="orbit-art" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <span className="orbit-sun">व</span><span className="orbit-star star-one">✳</span><span className="orbit-star star-two">✧</span><span className="orbit-caption">A SHARED SPACE<br />FOR DISTINCT VOICES</span>
        </div>
      </section>

      <section className="tradition-strip" aria-label="Traditions kept distinct">
        <div className="tradition-heading"><span className="mini-symbol">✳</span><span>Two traditions<br />in their own voice</span></div>
        <div className="tradition-item"><span className="tradition-mark mark-amber">वा</span><span><strong>Valmiki Ramayana</strong><small>A distinct textual tradition</small></span></div>
        <span className="tradition-rule" aria-hidden="true" />
        <div className="tradition-item"><span className="tradition-mark mark-green">रा</span><span><strong>Ramcharitmanas</strong><small>A distinct textual tradition</small></span></div>
        <span className="tradition-note">Sources are never silently combined.</span>
      </section>

      <section className="modules-section">
        <div className="section-heading"><div><p className="eyebrow">THE VĀKYARAMA EXPERIENCE</p><h2>Choose a path to begin</h2></div><span className="section-aside">FOUR CONNECTED MODULES <span>↘</span></span></div>
        <div className="module-grid">{modules.map((module, index) => <ModuleCard key={module.href} module={module} index={`0${index + 1}`} />)}</div>
      </section>

      <footer className="page-footer"><span>Built for careful reading and curious minds.</span><span>FOUNDATION BUILD · FEATURES IN DEVELOPMENT</span></footer>
    </div>
  );
}
