import { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent]       = useState(false);
  const [sending, setSending] = useState(false);
  const [mailtoFallback, setMailtoFallback] = useState('');
  const [errorReason, setErrorReason]       = useState('');
  const formRef    = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (EMAILJS_PUBLIC_KEY) {
      emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    }
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-info-col', { opacity: 0, x: -50 }, {
        opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '#contact', start: 'top 68%' },
      });
      gsap.fromTo('.contact-form-col', { opacity: 0, x: 50 }, {
        opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '#contact', start: 'top 68%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setMailtoFallback('');
    setErrorReason('');
    setSent(false);

    const mailtoLink = `mailto:vaibhavkushwah2801@gmail.com?subject=${encodeURIComponent(form.subject || 'Contact from Portfolio')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  form.name,
          from_email: form.email,
          name:       form.name,
          email:      form.email,
          subject:    form.subject,
          title:      form.subject,
          message:    form.message,
          to_name:    'Vaibhav',
          reply_to:   form.email,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 5000);
    } catch (err) {
      console.error('EmailJS error:', err);
      setErrorReason(err?.text || err?.message || (typeof err === 'string' ? err : ''));
      setMailtoFallback(mailtoLink);
    } finally {
      setSending(false);
    }
  };

  const contactItems = [
    {
      icon: '📧',
      label: 'Email',
      value: 'vaibhavkushwah2801@gmail.com',
      link: 'mailto:vaibhavkushwah2801@gmail.com',
      target: '_self',
    },
    {
      icon: '💼',
      label: 'GitHub',
      value: 'github.com/vaibhavk-2801',
      link: 'https://github.com/vaibhavk-2801',
      target: '_blank',
    },
    {
      icon: '🔗',
      label: 'LinkedIn',
      value: 'linkedin.com/in/vaibhav-kushwaha2801',
      link: 'https://www.linkedin.com/in/vaibhav-kushwaha2801',
      target: '_blank',
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 overflow-hidden" style={{ background: '#050510' }}>
      <div className="orb w-96 h-96 left-0 top-1/2 -translate-y-1/2 -translate-x-1/2" style={{ background: 'rgba(108,99,255,0.1)' }} />
      <div className="orb w-80 h-80 right-0 bottom-0 translate-x-1/2"              style={{ background: 'rgba(0,212,255,0.06)' }} />

      <div className="max-w-7xl mx-auto px-6">

        {/* ── Header ── */}
        <div className="text-center mb-16">
          <div className="section-tag">Contact</div>
          <h2 className="text-4xl sm:text-5xl font-black font-display text-white mb-4">
            Let's Build Something <span className="gradient-text">Amazing</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Have a project in mind? Let's turn your vision into reality.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* ── Left column — contact info ── */}
          <div className="contact-info-col flex flex-col gap-6">
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-xl font-bold font-display text-white mb-6">Get in Touch</h3>
              <div className="flex flex-col gap-4">
                {contactItems.map(item => (
                  <a
                    key={item.label}
                    href={item.link}
                    target={item.target}
                    rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200 hover:bg-white/5 group"
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)' }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-mono">{item.label}</div>
                      <div className="text-sm font-semibold text-slate-200 group-hover:text-primary-400 transition-colors">
                        {item.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <div
              className="glass-card p-6 rounded-2xl"
              style={{ border: '1px solid rgba(16,185,129,0.2)', background: 'rgba(16,185,129,0.03)' }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="availability-pulse" />
                <span className="text-sm font-semibold text-emerald-400">Currently Available</span>
              </div>
              <p className="text-slate-400 text-sm">
                Available for freelance projects, full-time roles, and exciting collaborations.
                Response within 24 hours.
              </p>
            </div>
          </div>

          {/* ── Right column — contact form ── */}
          <form
            ref={formRef}
            className="contact-form-col glass-card p-10 rounded-2xl flex flex-col gap-6"
            onSubmit={handleSubmit}
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-mono font-semibold text-slate-400 mb-3 uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Full Name"
                  className="form-input"
                />
              </div>
              <div>
                <label className="block text-xs font-mono font-semibold text-slate-400 mb-3 uppercase tracking-wider">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="form-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-slate-400 mb-3 uppercase tracking-wider">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                placeholder="Project Inquiry"
                className="form-input"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-slate-400 mb-3 uppercase tracking-wider">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about your project..."
                className="form-input resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="group flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:scale-100"
              style={{
                background:  'linear-gradient(135deg, #6c63ff, #00d4ff)',
                boxShadow:   '0 0 30px rgba(108,99,255,0.4)',
              }}
            >
              {sending ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                  </svg>
                  Sending…
                </>
              ) : (
                <>
                  Send Message
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  >
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </>
              )}
            </button>

            {/* Success banner */}
            {sent && (
              <div className="text-center text-sm text-emerald-400 font-mono animate-fade-in-up">
                ✅ Message sent! I'll get back to you within 24 hours! ✨
              </div>
            )}

            {/* Error banner */}
            {mailtoFallback && (
              <div className="flex flex-col items-center gap-3 p-4 rounded-xl animate-fade-in-up text-center" style={{ background: 'rgba(248,113,113,0.06)', border: '1px solid rgba(248,113,113,0.2)' }}>
                <p className="text-sm font-mono" style={{ color: '#f87171' }}>
                  ❌ Couldn't send via the form. Use the button below instead — your message is pre-filled!
                </p>
                {errorReason && (
                  <p className="text-xs font-mono text-slate-400">
                    Error: {errorReason}
                  </p>
                )}
                <a
                  href={mailtoFallback}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm text-white transition-all duration-300 hover:scale-105"
                  style={{ background: 'linear-gradient(135deg, #6c63ff, #00d4ff)', boxShadow: '0 0 20px rgba(108,99,255,0.3)' }}
                >
                  📧 Open in Email App →
                </a>
              </div>
            )}
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
