"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, Briefcase, Buildings, CalendarBlank, CaretDown, Check, CheckCircle,
  ChatCircleDots, Clock, FileText, Gavel, HouseLine, List, MagnifyingGlass,
  MapPin, PaperPlaneTilt, ShieldCheck, Sparkle, Star, UsersThree, X,
} from "@phosphor-icons/react";
import { lawyers, legalNeeds, testimonials } from "@/lib/mock-data";
import type { ChatMessage, Lawyer } from "@/lib/types";

const needIcons = { HouseLine, UsersThree, Briefcase, ShieldCheck, FileText, Gavel };

export default function Home() {
  const [query, setQuery] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedLawyer, setSelectedLawyer] = useState<Lawyer | null>(null);
  const [bookingStep, setBookingStep] = useState<"details" | "confirmed">("details");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "1", sender: "assistant", text: "Namaste! I’m Saathi, Legaluddy’s AI assistant. Tell me what happened in your own words—I’ll help you find the right next step." },
  ]);
  const [message, setMessage] = useState("");

  const filteredLawyers = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return lawyers;
    return lawyers.filter((lawyer) =>
      [lawyer.name, lawyer.title, lawyer.court, ...lawyer.specializations].join(" ").toLowerCase().includes(value),
    );
  }, [query]);

  function sendMessage(text = message) {
    if (!text.trim()) return;
    setMessages((current) => [
      ...current,
      { id: crypto.randomUUID(), sender: "user", text: text.trim() },
      { id: crypto.randomUUID(), sender: "assistant", text: "I understand. This looks like a matter where location, urgency and any available documents will help. I can ask three quick questions and match you with verified Lucknow lawyers." },
    ]);
    setMessage("");
  }

  function startBooking(lawyer: Lawyer) {
    setSelectedLawyer(lawyer);
    setBookingStep("details");
  }

  return (
    <main>
      <header className="nav-shell">
        <nav className="nav container">
          <a className="brand" href="#top" aria-label="Legaluddy home">
            <span className="brand-mark"><Gavel weight="fill" /></span>
            <span>Legal<span>uddy</span></span>
          </a>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#lawyers" onClick={() => setMenuOpen(false)}>Find a lawyer</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Legal services</a>
            <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
            <button className="nav-login">Lawyer login</button>
            <button className="button button-dark">Get started</button>
          </div>
          <button className="menu-button" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <List />}
          </button>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkle weight="fill" /> Legal help, made human</div>
            <h1>The right legal help,<br /><em>right when you need it.</em></h1>
            <p>Talk to verified lawyers in Lucknow, understand your options, and move forward with clarity—without the confusion.</p>
            <div className="search-box">
              <MagnifyingGlass size={22} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="What do you need help with?" />
              <button onClick={() => document.querySelector("#lawyers")?.scrollIntoView({ behavior: "smooth" })}>Find help <ArrowRight /></button>
            </div>
            <div className="trust-row">
              <span><CheckCircle weight="fill" /> Verified lawyers</span>
              <span><CheckCircle weight="fill" /> Clear pricing</span>
              <span><CheckCircle weight="fill" /> Private & secure</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="consult-card">
              <div className="consult-top">
                <span className="avatar avatar-large">AS</span>
                <div><strong>Adv. Aditi Srivastava</strong><small><span className="online-dot" /> Available now</small></div>
                <ShieldCheck className="verified-shield" weight="fill" />
              </div>
              <div className="consult-message">“I can review your rent agreement and explain every clause before you sign.”</div>
              <div className="appointment-row"><CalendarBlank /><div><small>Video consultation</small><strong>Today, 4:30 PM</strong></div><span>₹799</span></div>
              <button onClick={() => startBooking(lawyers[0])}>Book consultation <ArrowRight /></button>
            </div>
            <div className="floating-pill rating-pill"><Star weight="fill" /> <strong>4.9</strong><span>127 reviews</span></div>
            <div className="floating-pill match-pill"><Sparkle weight="fill" /><span><strong>98% match</strong>For your legal need</span></div>
          </div>
        </div>
      </section>

      <section className="section container" id="services">
        <div className="section-heading split-heading"><div><span>START HERE</span><h2>What can we help you with?</h2></div><p>Choose a category or simply tell our AI assistant what’s going on.</p></div>
        <div className="needs-grid">
          {legalNeeds.map((need) => {
            const Icon = needIcons[need.icon as keyof typeof needIcons];
            return <button className="need-card" key={need.label} onClick={() => { setQuery(need.label); document.querySelector("#lawyers")?.scrollIntoView({ behavior: "smooth" }); }}><span><Icon /></span><div><strong>{need.label}</strong><small>{need.detail}</small></div><ArrowRight className="card-arrow" /></button>;
          })}
        </div>
      </section>

      <section className="section soft-section" id="lawyers">
        <div className="container">
          <div className="section-heading split-heading"><div><span>VERIFIED EXPERTS</span><h2>Lawyers you can trust</h2></div><button className="text-button">View all lawyers <ArrowRight /></button></div>
          <div className="lawyer-grid">
            {filteredLawyers.map((lawyer) => <LawyerCard key={lawyer.id} lawyer={lawyer} onBook={startBooking} />)}
          </div>
          {!filteredLawyers.length && <div className="empty-state">No exact matches yet. Try “property”, “family”, or ask Saathi for help.</div>}
        </div>
      </section>

      <section className="section container" id="how">
        <div className="section-heading center"><span>SIMPLE BY DESIGN</span><h2>From worried to confident<br />in three clear steps</h2></div>
        <div className="steps">
          <div className="step"><span>01</span><div className="step-icon"><ChatCircleDots /></div><h3>Tell us what happened</h3><p>Use everyday language. Our assistant asks only the questions that matter.</p></div>
          <div className="step-line" />
          <div className="step"><span>02</span><div className="step-icon"><UsersThree /></div><h3>Meet your best matches</h3><p>Compare verified lawyers by expertise, court, availability and transparent fees.</p></div>
          <div className="step-line" />
          <div className="step"><span>03</span><div className="step-icon"><CalendarBlank /></div><h3>Book and move forward</h3><p>Choose a slot, pay securely and manage everything from one calm place.</p></div>
        </div>
      </section>

      <section className="assistant-banner">
        <div className="container assistant-inner">
          <div className="assistant-symbol"><Sparkle weight="fill" /></div>
          <div><span>MEET SAATHI</span><h2>Not sure where to begin?</h2><p>Describe your situation privately. Our AI assistant will help you understand the next step—not overwhelm you with legal jargon.</p></div>
          <button className="button button-light" onClick={() => setChatOpen(true)}>Start a conversation <ChatCircleDots weight="fill" /></button>
        </div>
      </section>

      <section className="section container testimonial-section">
        <div className="section-heading center"><span>REAL EXPERIENCES</span><h2>A little less worry goes a long way</h2></div>
        <div className="testimonial-grid">
          {testimonials.map((item) => <blockquote key={item.name}><div className="stars">★★★★★</div><p>“{item.quote}”</p><footer><span className="mini-avatar">{item.name.slice(0, 1)}</span><div><strong>{item.name}</strong><small>{item.matter}</small></div></footer></blockquote>)}
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-grid"><div><a className="brand brand-light" href="#top"><span className="brand-mark"><Gavel weight="fill" /></span><span>Legal<span>uddy</span></span></a><p>Your trusted legal companion, starting in Lucknow.</p></div><div><strong>For clients</strong><a href="#lawyers">Find a lawyer</a><a href="#services">Legal services</a><a href="#how">How it works</a></div><div><strong>For lawyers</strong><a href="#">Join Legaluddy</a><a href="#">Lawyer login</a><a href="#">Partner support</a></div><div><strong>Need help?</strong><a href="#">support@legaluddy.in</a><a href="#">Lucknow, Uttar Pradesh</a></div></div>
        <div className="container footer-bottom"><span>© 2026 Legaluddy. Prototype experience.</span><span>Privacy · Terms · Disclaimer</span></div>
      </footer>

      <button className="chat-fab" onClick={() => setChatOpen(true)} aria-label="Open Saathi assistant"><ChatCircleDots weight="fill" /><span>Ask Saathi</span></button>

      {chatOpen && <ChatPanel messages={messages} message={message} setMessage={setMessage} sendMessage={sendMessage} onClose={() => setChatOpen(false)} />}
      {selectedLawyer && <BookingModal lawyer={selectedLawyer} step={bookingStep} setStep={setBookingStep} onClose={() => setSelectedLawyer(null)} />}
    </main>
  );
}

function LawyerCard({ lawyer, onBook }: { lawyer: Lawyer; onBook: (lawyer: Lawyer) => void }) {
  return <article className="lawyer-card">
    <div className="lawyer-top"><span className="avatar" style={{ background: lawyer.accent }}>{lawyer.initials}</span><div className="lawyer-title"><div><h3>{lawyer.name}</h3>{lawyer.verified && <ShieldCheck weight="fill" />}</div><p>{lawyer.title}</p></div><button aria-label="Save lawyer">♡</button></div>
    <div className="rating"><Star weight="fill" /> <strong>{lawyer.rating}</strong><span>({lawyer.reviews})</span><i /> <span>{lawyer.experience} years experience</span></div>
    <div className="lawyer-meta"><span><Buildings />{lawyer.court}</span><span><MapPin />{lawyer.location}</span></div>
    <div className="tags">{lawyer.specializations.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}</div>
    <div className="availability"><Clock /><div><small>Next available</small><strong>{lawyer.nextAvailable}</strong></div>{lawyer.autoAccept && <span className="auto-tag">Instant booking</span>}</div>
    <div className="lawyer-footer"><div><small>Consultation from</small><strong>₹{lawyer.fee}</strong></div><button onClick={() => onBook(lawyer)}>View & book <ArrowRight /></button></div>
  </article>;
}

function ChatPanel({ messages, message, setMessage, sendMessage, onClose }: { messages: ChatMessage[]; message: string; setMessage: (v: string) => void; sendMessage: (v?: string) => void; onClose: () => void }) {
  return <aside className="chat-panel">
    <header><span className="assistant-avatar"><Sparkle weight="fill" /></span><div><strong>Saathi</strong><small><span /> AI legal assistant</small></div><button onClick={onClose}><X /></button></header>
    <div className="chat-notice"><ShieldCheck /> Your conversation is private. Saathi provides guidance, not legal advice.</div>
    <div className="messages">
      {messages.map((item) => <div key={item.id} className={`message ${item.sender}`}>{item.text}</div>)}
      {messages.length === 1 && <div className="quick-replies"><button onClick={() => sendMessage("I have a property or rent issue")}>Property or rent issue</button><button onClick={() => sendMessage("I need help with a family matter")}>Family matter</button><button onClick={() => sendMessage("I want to upload a legal document")}>Review a document</button></div>}
    </div>
    <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }}><input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Describe your legal concern..." /><button aria-label="Send"><PaperPlaneTilt weight="fill" /></button></form>
  </aside>;
}

function BookingModal({ lawyer, step, setStep, onClose }: { lawyer: Lawyer; step: "details" | "confirmed"; setStep: (v: "details" | "confirmed") => void; onClose: () => void }) {
  return <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}><section className="booking-modal"><button className="modal-close" onClick={onClose}><X /></button>
    {step === "details" ? <>
      <span className="modal-kicker">BOOK A CONSULTATION</span><h2>You’re in good hands</h2>
      <div className="modal-lawyer"><span className="avatar" style={{ background: lawyer.accent }}>{lawyer.initials}</span><div><strong>{lawyer.name}</strong><small>{lawyer.title}</small><span><Star weight="fill" /> {lawyer.rating} · {lawyer.experience} years</span></div></div>
      <label>Consultation type</label><div className="choice-row"><button className="choice active"><Check /> Video call</button><button className="choice">Phone call</button></div>
      <label>Available time</label><button className="time-choice"><CalendarBlank /><span><small>Earliest available</small><strong>{lawyer.nextAvailable}</strong></span><CaretDown /></button>
      <div className="price-line"><span>Consultation fee</span><strong>₹{lawyer.fee}</strong></div>
      <button className="confirm-button" onClick={() => setStep("confirmed")}>{lawyer.autoAccept ? "Confirm & pay" : "Send booking enquiry"} <ArrowRight /></button>
      <p className="secure-note"><ShieldCheck /> Secure payment · Full refund if the lawyer cannot attend</p>
    </> : <div className="success-state"><span><Check weight="bold" /></span><h2>{lawyer.autoAccept ? "Booking confirmed" : "Enquiry sent"}</h2><p>{lawyer.autoAccept ? `${lawyer.name} has been notified. Your consultation is scheduled for ${lawyer.nextAvailable}.` : `${lawyer.name} will respond to your request shortly. You’ll pay only after acceptance.`}</p><button className="confirm-button" onClick={onClose}>Done</button></div>}
  </section></div>;
}
