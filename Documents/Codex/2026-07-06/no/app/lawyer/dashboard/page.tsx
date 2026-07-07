"use client";

import Link from "next/link";
import { useState } from "react";
import { PortalShell } from "@/components/PortalShell";
import { appointments, cases, enquiries } from "@/lib/portal-data";
import { ArrowRight, Bank, Bell, Briefcase, CalendarBlank, CaretRight, ChartLineUp, Check, Clock, CurrencyInr, FileText, House, Lightning, ListChecks, Star, UserCircle, UsersThree, VideoCamera, Wallet, X } from "@phosphor-icons/react";

const nav = [
  { href: "/lawyer/dashboard", label: "Overview", icon: House },
  { href: "/lawyer/dashboard#enquiries", label: "Enquiries", icon: UsersThree },
  { href: "/lawyer/dashboard#appointments", label: "Appointments", icon: CalendarBlank },
  { href: "/lawyer/dashboard#matters", label: "Case matters", icon: Briefcase },
  { href: "/lawyer/dashboard#documents", label: "Documents", icon: FileText },
  { href: "/lawyer/dashboard#finance", label: "Finance", icon: Wallet },
  { href: "/lawyer/onboarding", label: "My profile", icon: UserCircle },
];

export default function LawyerDashboard() {
  const [enquiryState, setEnquiryState] = useState<Record<string,string>>({});
  const [instant, setInstant] = useState(true);
  const [selected, setSelected] = useState<typeof enquiries[number] | null>(null);
  return <PortalShell role="Lawyer" name="Aditi Srivastava" subtitle="Verified advocate" initials="AS" nav={nav}>
    <div className="portal-content lawyer-dashboard">
      <section className="dashboard-welcome"><div><span>MONDAY, 6 JULY</span><h1>Good evening, Aditi <i>✦</i></h1><p>You have 3 new enquiries and 3 consultations scheduled today.</p></div><div className="availability-control"><span className="live-dot"/><div><small>Accepting bookings</small><strong>{instant ? "Instant booking is on" : "Manual approval only"}</strong></div><button className={instant ? "on" : ""} onClick={() => setInstant(!instant)}><i/></button></div></section>

      <section className="metric-grid">
        <Metric icon={UsersThree} color="violet" label="New enquiries" value="12" trend="+18% this week" />
        <Metric icon={CalendarBlank} color="coral" label="Appointments" value="8" trend="3 scheduled today" />
        <Metric icon={CurrencyInr} color="yellow" label="This month" value="₹48,620" trend="+12.4% from June" />
        <Metric icon={Star} color="blue" label="Profile rating" value="4.9" trend="127 verified reviews" />
      </section>

      <div className="dashboard-columns">
        <section className="portal-card enquiry-card" id="enquiries"><CardHeader eyebrow="CLIENT REQUESTS" title="New enquiries" action="View all" />
          <div className="enquiry-list">{enquiries.map((item) => { const state = enquiryState[item.id] || item.status; return <article key={item.id} onClick={() => setSelected(item)}><span className="client-avatar" style={{background:item.color}}>{item.initials}</span><div className="enquiry-copy"><div><strong>{item.client}</strong>{item.urgency === "High" && <i>Urgent</i>}</div><p>{item.matter}</p><small>{item.category} · {item.received}</small></div><div className="enquiry-side"><strong>₹{item.fee}</strong>{state === "New" ? <div><button className="decline" onClick={(e) => {e.stopPropagation();setEnquiryState({...enquiryState,[item.id]:"Declined"});}}><X/></button><button className="accept" onClick={(e) => {e.stopPropagation();setEnquiryState({...enquiryState,[item.id]:"Accepted"});}}><Check/> Accept</button></div> : <span className={`status-${state.toLowerCase()}`}>{state}</span>}</div></article>; })}</div>
        </section>
        <section className="portal-card today-card" id="appointments"><CardHeader eyebrow="TODAY" title="Your schedule" action="Calendar" />
          <div className="appointment-list">{appointments.map((item) => <article key={item.time}><div className="appointment-time"><strong>{item.time}</strong><small>{item.period}</small></div><i style={{background:item.color}}/><div><strong>{item.client}</strong><p>{item.matter}</p><small>{item.mode === "Video call" ? <VideoCamera/> : <Bell/>}{item.mode}</small></div><button><CaretRight/></button></article>)}</div>
          <button className="add-slot">+ Add available slot</button>
        </section>
      </div>

      <div className="dashboard-columns lower-columns">
        <section className="portal-card matters-card" id="matters"><CardHeader eyebrow="ACTIVE WORK" title="Case matters" action="View all matters" /><div className="matter-table"><div className="matter-head"><span>Matter</span><span>Court & stage</span><span>Next date</span><span>Status</span></div>{cases.map((item)=><article key={item.id}><div><small>{item.id}</small><strong>{item.title}</strong><span>{item.client}</span></div><div><strong>{item.court}</strong><span>{item.stage}</span></div><div><CalendarBlank/><strong>{item.next}</strong></div><span className={`matter-${item.status.toLowerCase()}`}>{item.status}</span></article>)}</div></section>
        <section className="portal-card earnings-card" id="finance"><CardHeader eyebrow="EARNINGS" title="July overview" action="Finance"/><div className="earning-total"><small>Available for payout</small><strong>₹18,460</strong><span><ChartLineUp/> +12.4% this month</span></div><div className="earning-bars"><div><span>Consultations</span><i><b style={{width:"78%"}}/></i><strong>₹31,160</strong></div><div><span>Documents</span><i><b style={{width:"46%"}}/></i><strong>₹17,460</strong></div></div><div className="next-payout"><span><Bank/></span><div><small>Next payout</small><strong>Tomorrow · Bank •••• 4832</strong></div><strong>₹7,182</strong></div></section>
      </div>
    </div>
    {selected && <EnquiryDrawer item={selected} status={enquiryState[selected.id] || selected.status} onAccept={() => setEnquiryState({...enquiryState,[selected.id]:"Accepted"})} onClose={() => setSelected(null)} />}
  </PortalShell>;
}

function Metric({ icon:Icon, color, label, value, trend }: {icon:React.ComponentType<{weight?:"fill"}>,color:string,label:string,value:string,trend:string}) { return <article className="metric-card"><span className={`metric-icon ${color}`}><Icon weight="fill"/></span><div><small>{label}</small><strong>{value}</strong><span>{trend}</span></div></article>; }
function CardHeader({eyebrow,title,action}:{eyebrow:string;title:string;action:string}) { return <header className="card-header"><div><span>{eyebrow}</span><h2>{title}</h2></div><button>{action} <ArrowRight/></button></header>; }
function EnquiryDrawer({item,status,onAccept,onClose}:{item:typeof enquiries[number];status:string;onAccept:()=>void;onClose:()=>void}) { return <><button className="drawer-scrim" onClick={onClose}/><aside className="enquiry-drawer"><header><div><span>ENQUIRY {item.id}</span><h2>Review client request</h2></div><button onClick={onClose}><X/></button></header><div className="drawer-client"><span style={{background:item.color}}>{item.initials}</span><div><strong>{item.client}</strong><small>New Legaluddy client · Lucknow</small></div></div><div className="drawer-section"><span>LEGAL NEED</span><h3>{item.matter}</h3><p>The client has shared a short summary and would like an initial consultation to understand the available legal options.</p></div><div className="drawer-facts"><div><span><Briefcase/></span><small>Category</small><strong>{item.category}</strong></div><div><span><Clock/></span><small>Preferred slot</small><strong>Tomorrow, 11:30 AM</strong></div><div><span><VideoCamera/></span><small>Mode</small><strong>Video consultation</strong></div><div><span><CurrencyInr/></span><small>Your fee</small><strong>₹{item.fee}</strong></div></div><div className="drawer-ai"><Lightning weight="fill"/><div><strong>Saathi’s intake summary</strong><p>Property possession dispute in Lucknow jurisdiction. Client has a registered sale deed and two notices. Suggested preparation: review title chain and latest notice.</p></div></div><footer>{status === "Accepted" ? <button className="drawer-accepted"><Check/> Enquiry accepted</button> : <><button className="drawer-decline">Decline</button><button className="drawer-accept" onClick={onAccept}>Accept for ₹{item.fee} <ArrowRight/></button></>}</footer></aside></>; }
