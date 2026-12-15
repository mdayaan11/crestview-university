'use client';

import { FormEvent, useState } from 'react';
import { Menu, X, CheckCircle2, ArrowRight } from 'lucide-react';

const HIGHLIGHTS = [{"title": "College of Arts & Sciences", "desc": "Foundational humanities, social sciences, and natural science programs centered on critical thinking.", "tag": "Bachelor of Arts & Science"}, {"title": "School of Engineering & Computing", "desc": "Hands-on curricula covering software engineering, data science, and mechanical systems.", "tag": "B.S. & M.S. Programs"}, {"title": "School of Business & Leadership", "desc": "Accredited coursework in corporate finance, strategic marketing, and organizational management.", "tag": "BBA & MBA"}, {"title": "Health Sciences & Nursing", "desc": "Rigorous laboratory and clinical practice preparing graduates for direct healthcare roles.", "tag": "Pre-Med & BSN"}, {"title": "Graduate & Professional Studies", "desc": "Flexible advanced degrees designed for career enhancement, research, and doctoral preparation.", "tag": "Master's & Doctoral"}];
const TAKEAWAYS = ["Over sixty accredited degree pathways spanning arts, sciences, business, and health", "Close faculty collaboration facilitated by small seminar courses and laboratory cohorts", "Comprehensive career counseling, internship networks, and alumni mentorship", "Vibrant student life featuring collegiate athletics, fine arts, and community service"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      setErrorMsg('Please enter your name, a valid email address, and a message.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      {/* 1. Top Navigation Bar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/90 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#" className="text-lg font-bold tracking-tight text-white">
            Crestview University
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-300">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#highlights" className="hover:text-white transition-colors">Highlights</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg text-slate-200 hover:bg-slate-800 transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden px-4 pb-4 pt-2 flex flex-col gap-3 text-sm text-slate-300 bg-slate-950 border-b border-slate-800">
            <a href="#about" onClick={() => setMenuOpen(false)} className="py-1 hover:text-white">About</a>
            <a href="#highlights" onClick={() => setMenuOpen(false)} className="py-1 hover:text-white">Highlights</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="py-1 hover:text-white">Contact</a>
          </div>
        )}
      </header>

      <main>
        {/* 2. Hero Section */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 border-b border-slate-900">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
              Empowering Curious Minds Through Rigorous Academic Discovery
            </h1>
            <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10">
              Pursue accredited undergraduate and graduate degrees guided by dedicated faculty mentors in a supportive campus community.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#contact"
                style={{ backgroundColor: '#1E3A8A' }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-slate-950 hover:opacity-90 transition-opacity"
              >
                Apply for Admission <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#highlights"
                className="inline-flex items-center px-6 py-3 rounded-lg font-semibold text-slate-100 border border-slate-700 hover:bg-slate-900 transition-colors"
              >
                Schedule a Campus Tour
              </a>
            </div>
          </div>
        </section>

        {/* 3. 3-Card Highlights Grid */}
        <section id="highlights" className="py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="text-2xl sm:text-4xl font-bold text-white mb-2">What We Offer</h2>
              <p className="text-slate-400"></p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HIGHLIGHTS.map((item: any, idx: number) => (
                <article
                  key={idx}
                  className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 hover:border-slate-600 hover:-translate-y-1 transition-all duration-200"
                >
                  <span
                    style={{ color: '#1E3A8A' }}
                    className="inline-block text-xs font-semibold uppercase tracking-wider mb-3"
                  >
                    {item.tag || 'Highlight'}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. About / How It Works */}
        <section id="about" className="py-20 px-4 sm:px-6 bg-slate-900/40 border-y border-slate-900">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Dedicated to Scholarly Excellence and Community Impact</h2>
              <p className="text-slate-300 leading-relaxed">Crestview University delivers rigorous academic instruction paired with experiential research opportunities. Our diverse student body engages in collaborative study, faculty mentorship, and active student organizations to prepare for meaningful careers and community leadership.</p>
            </div>
            <ul className="space-y-3">
              {TAKEAWAYS.map((point: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-200 bg-slate-900/90 border border-slate-800 rounded-xl p-4">
                  <CheckCircle2 style={{ color: '#1E3A8A' }} className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Contact / Inquiry Form */}
        <section id="contact" className="py-20 px-4 sm:px-6">
          <div className="max-w-2xl mx-auto rounded-2xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Connect with Admissions</h2>
            <p className="text-sm text-slate-400 mb-6">Speak directly with an admissions counselor about prerequisites, deadlines, financial aid, or visiting campus.</p>
            {submitted ? (
              <div className="rounded-xl bg-emerald-950/60 border border-emerald-700/60 p-6 text-emerald-200">
                <p className="font-semibold mb-1">Inquiry received</p>
                <p className="text-sm text-emerald-300/90">Thanks {name} — your message has been recorded.</p>
                <button
                  type="button"
                  onClick={() => { setSubmitted(false); setName(''); setEmail(''); setMessage(''); }}
                  className="mt-4 text-xs underline text-emerald-200"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {errorMsg && (
                  <p className="text-sm text-rose-300 bg-rose-950/50 border border-rose-800/60 rounded-lg px-4 py-2.5">
                    {errorMsg}
                  </p>
                )}
                <div>
                  <label className="block text-sm text-slate-300 mb-1.5">Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-slate-400"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1.5">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-slate-400"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-slate-400"
                  />
                </div>
                <button
                  type="submit"
                  style={{ backgroundColor: '#1E3A8A' }}
                  className="w-full py-3 rounded-lg font-semibold text-slate-950 hover:opacity-90 transition-opacity"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* 6. Compact Footer */}
      <footer className="border-t border-slate-800 py-8 px-4 sm:px-6 text-sm text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Crestview University. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#highlights" className="hover:text-white transition-colors">Highlights</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
