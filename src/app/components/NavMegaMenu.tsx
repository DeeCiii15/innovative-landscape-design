"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavChild } from "@/lib/nav";

export function NavMegaMenu({
  items,
  onNavigate,
}: {
  items: readonly NavChild[];
  onNavigate: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="nav-mega">
      {items.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-mega__hub${isActive ? " is-active" : ""}`}
            onClick={onNavigate}
          >
            <p className="nav-mega__title">{item.label}</p>
            <p className="nav-mega__blurb">{item.blurb}</p>
          </Link>
        );
      })}
    </div>
  );
}
