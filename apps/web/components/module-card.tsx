import Link from "next/link";
import type { ModuleInfo } from "@/lib/modules";

export function ModuleCard({ module, index }: { module: ModuleInfo; index: string }) {
  return (
    <Link className={`module-card ${module.tone}`} href={module.href}>
      <div className="card-topline"><span className="card-index">{index}</span><span className="card-arrow" aria-hidden="true">↗</span></div>
      <div className="card-icon" aria-hidden="true">{module.icon}</div>
      <h3>{module.name}</h3>
      <p>{module.summary}</p>
      <span className="card-status"><span /> IN DEVELOPMENT</span>
    </Link>
  );
}
