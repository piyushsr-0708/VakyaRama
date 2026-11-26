import Link from "next/link";
import { MainNavigation } from "@/components/main-navigation";

export function AppShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="app-frame">
      <aside className="sidebar">
        <Link aria-label="VākyaRama home" className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">व</span>
          <span className="brand-copy">
            <strong>VākyaRama</strong>
            <small>STORIES, EXPLORED</small>
          </span>
        </Link>

        <div className="nav-label">YOUR SPACE</div>
        <MainNavigation />

        <div className="sidebar-bottom">
          <div className="source-note">
            <span className="source-note-kicker">READ WITH CONTEXT</span>
            <p>Different tellings, each with its own voice.</p>
          </div>
          <div className="profile-row">
            <span className="avatar">VR</span>
            <span><strong>Welcome</strong><small>Reader space</small></span>
            <span className="profile-menu" aria-hidden="true">•••</span>
          </div>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="breadcrumb"><span>VĀKYARAMA</span><span className="crumb-divider">/</span><strong>YOUR SPACE</strong></div>
          <div className="topbar-right"><span className="status-dot" /> <span>Early foundation</span><span className="topbar-divider" /><button className="help-button" type="button" aria-label="Help">?</button></div>
        </header>
        <main id="main-content" className="content">{children}</main>
      </div>
    </div>
  );
}
