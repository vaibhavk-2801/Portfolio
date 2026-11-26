import { useEffect, useRef, useState } from 'react';
import HeroScene from './HeroScene';
import gsap from 'gsap';

const roles = ['Web Experiences', 'Full-Stack Apps', '3D Interfaces', 'Scalable Systems', 'Creative Solutions'];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayRole, setDisplayRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const heroRef = useRef(null);
  const statsRef = useRef([]);

  // Typewriter
  useEffect(() => {
    let timeout;
    const current = roles[roleIndex];
    if (!isDeleting && displayRole.length < current.length) {
      timeout = setTimeout(() => setDisplayRole(current.slice(0, displayRole.length + 1)), 80);
    } else if (!isDeleting && displayRole.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayRole.length > 0) {
      timeout = setTimeout(() => setDisplayRole(current.slice(0, displayRole.length - 1)), 45);
    } else if (isDeleting && displayRole.length === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 200);
    }
    return () => clearTimeout(timeout);
  }, [displayRole, isDeleting, roleIndex]);

  // Count-up animation
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count);
          let current = 0;
          const inc = target / 60;
          const timer = setInterval(() => {
            current += inc;
            if (current >= target) { el.textContent = target; clearInterval(timer); } 
            else el.textContent = Math.floor(current);
          }, 25);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    statsRef.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // GSAP entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });
      tl.fromTo('.hero-badge', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
        .fromTo('.hero-greeting', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.2')
        .fromTo('.hero-name', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
        .fromTo('.hero-role-wrap', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .fromTo('.hero-desc', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
        .fromTo('.hero-actions', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
        .fromTo('.hero-stats', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.2')
        .fromTo('.floating-badge', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.5, stagger: 0.15, ease: 'back.out(1.5)' }, '-=0.3');
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #050510 0%, #0f0f2e 60%, #050510 100%)' }}>
      {/* 3D Scene */}
      <HeroScene />

      {/* Gradient overlays */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 20% 50%, rgba(108,99,255,0.12) 0%, transparent 60%)' }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 80% 50%, rgba(0,212,255,0.06) 0%, transparent 60%)' }} />

      {/* Content */}
      <div className="relative z-10 mb-4 max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-semibold text-emerald-400 mb-8 opacity-0" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
            <span className="flex w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for Freelance &amp; Full-time
          </div>

          {/* Title */}
          <div className="hero-greeting text-slate-400 text-lg font-mono mb-5 opacity-0">👋 Hello, I'm</div>
          <h1 className="hero-name text-6xl sm:text-7xl lg:text-8xl font-black font-display leading-[1.08] tracking-tight mb-6 opacity-0">
            <span className="hero-name-gradient">Vaibhav</span>
            <br />
            <span className="hero-name-gradient">Kushwaha</span>
          </h1>

          <div className="hero-role-wrap flex items-center gap-3 text-2xl sm:text-3xl font-bold text-white mb-8 opacity-0">
            <span className="text-slate-400">I Build&nbsp;</span>
            <span className="text-primary-400 border-r-2 border-primary-400 pr-1" style={{ minWidth: '280px' }}>
              {displayRole}
            </span>
          </div>

          <p className="hero-desc text-slate-400 text-lg leading-[1.9] max-w-xl mb-10 opacity-0">
            Full-Stack Developer crafting immersive digital experiences with modern technologies.
            Turning complex ideas into elegant, performant solutions.
          </p>

          {/* Actions */}
          <div className="hero-actions flex flex-wrap gap-4 mb-15 opacity-0">
            <a
              href="#projects"
              onClick={e => { e.preventDefault(); const el = document.getElementById('projects'); if(window.__lenis) window.__lenis.scrollTo(el,{offset:-80,duration:1.2}); else el?.scrollIntoView({behavior:'smooth'}); }}
              className="group flex items-center mb-4 gap-2 px-7 py-3.5 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{ background: 'linear-gradient(135deg, #6c63ff, #00d4ff)', boxShadow: '0 0 30px rgba(108,99,255,0.4)' }}
            >
              View Projects
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a
              href="#contact"
              onClick={e => { e.preventDefault(); const el = document.getElementById('contact'); if(window.__lenis) window.__lenis.scrollTo(el,{offset:-80,duration:1.2}); else el?.scrollIntoView({behavior:'smooth'}); }}
              className="flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105 border border-white/10 hover:border-primary-500/50 hover:bg-white/5"
            >
              Let's Talk
            </a>
            <a href="/Vaibhav_Kushwaha_Resume.pdf" download="Vaibhav_Kushwaha_Resume.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-slate-300 transition-all duration-300 hover:scale-105 border border-white/10 hover:border-primary-500/50 hover:text-white hover:bg-white/5">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Resume
            </a>
          </div>

          {/* Stats */}
          <div className="hero-stats flex items-center gap-8 opacity-0">
            {[
              { count: 20, label: 'Projects' },
              { count: 2, label: 'Years Exp.' },
              { count: 10, label: 'Clients' },
            ].map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-8">
                <div className="text-center">
                  <div className="text-4xl font-black font-display text-white">
                    <span ref={el => statsRef.current[i] = el} data-count={stat.count}>0</span>+
                  </div>
                  <div className="text-xs text-slate-500 font-mono mt-2.5">{stat.label}</div>
                </div>
                {i < 2 && <div className="w-px h-10 bg-white/10" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating tech badges */}
      <div className="floating-badge hidden lg:block opacity-0 animate-float" style={{ top: '20%', right: '12%', animationDelay: '0s' }}>THREE.JS</div>
      <div className="floating-badge hidden lg:block opacity-0 animate-float" style={{ top: '35%', right: '5%', animationDelay: '1s' }}>REACT</div>
      <div className="floating-badge hidden lg:block opacity-0 animate-float" style={{ top: '55%', right: '14%', animationDelay: '2s' }}>NODE.JS</div>
      <div className="floating-badge hidden lg:block opacity-0 animate-float" style={{ top: '70%', right: '7%', animationDelay: '1.5s' }}>GSAP</div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 text-xs font-mono animate-float-slow">
        <div className="w-5 h-9 rounded-full border border-white/20 flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-primary-400 animate-bounce" />
        </div>
        Scroll Down
      </div>
    </section>
  );
};

export default Hero;
