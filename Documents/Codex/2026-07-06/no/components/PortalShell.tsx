"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, CaretDown, ChatCircleDots, Gavel, List, MagnifyingGlass, X } from "@phosphor-icons/react";
import { useState } from "react";

export type PortalNavItem = { href: string; label: string; icon: React.ComponentType<{ weight?: "fill"; size?: number }> };

export function PortalShell({ role, name, subtitle, initials, nav, children }: { role: "Lawyer" | "Admin"; name: string; subtitle: string; initials: string; nav: PortalNavItem[]; children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <div className="portal-app">
    <aside className={`portal-sidebar ${open ? "is-open" : ""}`}>
      <div className="portal-brand-row"><Link className="brand" href="/"><span className="brand-mark"><Gavel weight="fill" /></span><span>Legal<span>uddy</span></span></Link><button onClick={() => setOpen(false)}><X /></button></div>
      <span className="portal-role">{role} workspace</span>
      <nav>{nav.map((item) => { const Icon = item.icon; const active = pathname === item.href || (item.href !== "/lawyer/dashboard" && pathname.startsWith(item.href)); return <Link key={item.label} className={active ? "active" : ""} href={item.href} onClick={() => setOpen(false)}><Icon weight={active ? "fill" : undefined} size={20} /><span>{item.label}</span>{item.label === "Enquiries" && <i>3</i>}</Link>; })}</nav>
      <div className="sidebar-help"><ChatCircleDots weight="fill" /><strong>Need a hand?</strong><p>Ask Saathi about your workspace.</p><button>Ask Saathi</button></div>
      <Link className="sidebar-profile" href="#"><span>{initials}</span><div><strong>{name}</strong><small>{subtitle}</small></div><CaretDown /></Link>
    </aside>
    <div className="portal-main">
      <header className="portal-topbar"><button className="portal-menu" onClick={() => setOpen(true)}><List /></button><div className="portal-search"><MagnifyingGlass /><input placeholder="Search clients, matters or bookings..." /></div><div className="portal-top-actions"><button className="notification"><Bell /><i>2</i></button><span className="top-avatar">{initials}</span></div></header>
      {children}
    </div>
    {open && <button className="sidebar-scrim" onClick={() => setOpen(false)} aria-label="Close menu" />}
  </div>;
}
