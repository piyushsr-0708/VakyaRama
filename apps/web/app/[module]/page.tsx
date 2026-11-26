import Link from "next/link";
import { notFound } from "next/navigation";
import { modules } from "@/lib/modules";

export function generateStaticParams() {
  return modules
    .filter(({ href }) => href !== "/discover")
    .map(({ href }) => ({ module: href.slice(1) }));
}

export default async function ModulePage({ params }: { params: Promise<{ module: string }> }) {
  const { module: slug } = await params;
  const moduleInfo = modules.find((item) => item.href === `/${slug}`);
  if (!moduleInfo) notFound();

  return (
    <div className="module-page page-enter">
      <Link className="back-link" href="/">← <span>All modules</span></Link>
      <div className={`module-hero ${moduleInfo.tone}`}>
        <span className="module-hero-icon" aria-hidden="true">{moduleInfo.icon}</span>
        <span className="card-status"><span /> PLANNED · IN DEVELOPMENT</span>
        <h1>VākyaRama {moduleInfo.name}</h1>
        <p>{moduleInfo.description}</p>
      </div>
      <section className="module-placeholder">
        <span className="placeholder-glyph" aria-hidden="true">✳</span>
        <div><p className="eyebrow">A FOUNDATION, NOT A FEATURE DEMO</p><h2>This experience is taking shape.</h2><p>{moduleInfo.detail}</p></div>
      </section>
      <div className="module-boundary"><span className="boundary-check">✓</span><p><strong>Source traditions remain distinct.</strong> Valmiki Ramayana and Ramcharitmanas will be represented separately, with their own source identity.</p></div>
      <footer className="page-footer"><span>VākyaRama · {moduleInfo.name}</span><span>FEATURES IN DEVELOPMENT</span></footer>
    </div>
  );
}
