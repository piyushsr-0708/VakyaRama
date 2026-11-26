"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationItems } from "@/lib/modules";

export function MainNavigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="main-nav">
      {navigationItems.map((item) => {
        const isCurrent = pathname === item.href;
        return (
          <Link
            aria-current={isCurrent ? "page" : undefined}
            className={`nav-link${isCurrent ? " nav-link-active" : ""}`}
            href={item.href}
            key={item.href}
          >
            <span className="nav-icon" aria-hidden="true">{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}
