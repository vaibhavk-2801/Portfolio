import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    emoji: '🎓',
    title: 'CampusConnect — Placement System',
    desc: 'Enterprise-grade campus recruitment portal with round-by-round ATS, OTP + single-device session security, in-portal AI-powered resume builder, Groq AI career assistant, and TPO analytics dashboard with CSV/PDF/Word export.',
    tags: ['React 19', 'Node.js', 'PostgreSQL', 'Groq AI', 'Tailwind CSS'],
    category: 'fullstack',
    gh: 'https://github.com/vaibhavk-2801/Campus-Placement-System',
    live: 'https://campus-placement-system-paxg.vercel.app',
    color: '#10b981',
    featured: true,
    isNew: true,
  },
  {
    emoji: '🎫',
    title: 'Event Management System',
    desc: 'Full-featured platform with OTP-based registration, automated email notifications, admin dashboard with CSV/PDF export, and Neon PostgreSQL backend.',
    tags: ['Node.js', 'PostgreSQL', 'OTP', 'Email'],
    category: 'fullstack',
    gh: '#',
    live: '#',
    color: '#6c63ff',
  },
  {
    emoji: '🛒',
    title: 'E-Commerce Platform',
    desc: 'Modern e-commerce solution with real-time inventory, Stripe payments, JWT auth, admin analytics dashboard, and fully responsive design.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    category: 'fullstack',
    gh: '#',
    live: '#',
    color: '#00d4ff',
  },
  {
    emoji: '🌐',
    title: '3D Interactive Experience',
    desc: 'Immersive WebGL-powered 3D website with custom shaders, particle systems, scroll-driven animations, and physics-based interactions.',
    tags: ['Three.js', 'GSAP', 'WebGL', 'Shaders'],
    category: 'frontend',
    gh: '#',
    live: '#',
    color: '#a855f7',
  },
  {
    emoji: '💬',
    title: 'Real-time Chat App',
    desc: 'Scalable real-time chat with WebSocket, Redis pub/sub, end-to-end encryption, file sharing, and multi-room support.',
    tags: ['Socket.io', 'Redis', 'Node.js', 'React'],
    category: 'backend',
    gh: '#',
    live: '#',
    color: '#10b981',
  },
  {
    emoji: '📊',
    title: 'Analytics Dashboard',
    desc: 'Data analytics platform with D3.js visualizations, predictive AI insights, real-time data streaming, and interactive chart builders.',
    tags: ['React', 'D3.js', 'Python', 'FastAPI'],
    category: 'fullstack',
    gh: '#',
    live: '#',
    color: '#f59e0b',
  },
];

const filters = ['all', 'fullstack', 'frontend', 'backend'];

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
    const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    card.style.transform = `perspective(1000px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg) scale(1.03)`;
  };

  const handleMouseLeave = () => {
    cardRef.current.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) scale(1)';
  };

  return (
    <div
      ref={cardRef}
      className="project-card tilt-card glass-card rounded-2xl p-7 relative flex flex-col gap-5 opacity-0"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 0.08s ease', animationDelay: `${index * 0.1}s` }}
    >
      {/* Radial glow on hover */}
      <div className="card-glow" />

      {project.featured && (
        <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-semibold text-amber-300" style={{ background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.3)' }}>
          ⭐ Featured
        </div>
      )}

      {project.isNew && (
        <div className="absolute top-4 left-4 flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-semibold text-emerald-300" style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.35)' }}>
          🆕 Latest
        </div>
      )}

      {/* Card header */}
      <div className="flex items-start justify-between">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
          style={{ background: `${project.color}15`, border: `1px solid ${project.color}30` }}
        >
          {project.emoji}
        </div>
        <div className="flex items-center gap-2">
          <a
            href={project.gh}
            target={project.gh !== '#' ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-500 hover:text-white transition-colors hover:bg-white/5"
            aria-label="GitHub"
            title={project.gh === '#' ? 'Private repository' : 'View on GitHub'}
          >
            {project.gh === '#' ? (
              /* Lock icon for private repos */
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            )}
          </a>
          <a
            href={project.live}
            target={project.live !== '#' ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-500 hover:text-white transition-colors hover:bg-white/5"
            aria-label="Live Demo"
            title={project.live === '#' ? 'No live demo' : 'View Live Demo'}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        </div>
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-bold font-display text-white leading-snug mb-4">{project.title}</h3>
        <p className="text-slate-400 text-sm leading-[1.85]">{project.desc}</p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2.5">
        {project.tags.map(tag => (
          <span key={tag} className="text-xs font-mono px-3 py-1.5 rounded-lg" style={{ background: `${project.color}12`, color: project.color, border: `1px solid ${project.color}25` }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Bottom accent line */}
      <div className="h-0.5 rounded-full mt-1 opacity-50" style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }} />
    </div>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const sectionRef = useRef(null);

  const filtered = projects.filter(p => activeFilter === 'all' || p.category === activeFilter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.project-card', { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '#projects', start: 'top 65%' }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <section id="projects" ref={sectionRef} className="relative py-32 overflow-hidden" style={{ background: '#090918' }}>
      <div className="orb w-[600px] h-[600px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ background: 'rgba(108,99,255,0.05)' }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-tag">Portfolio</div>
          <h2 className="text-4xl sm:text-5xl font-black font-display text-white leading-tight mb-5 mt-2">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 text-lg leading-[1.8] max-w-xl mx-auto">
            A showcase of my best work — each project is a story of challenges overcome
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-semibold font-mono capitalize transition-all duration-300 hover:scale-105 ${
                activeFilter === f
                  ? 'text-white scale-105'
                  : 'text-slate-400 hover:text-white border border-white/10 hover:border-white/20'
              }`}
              style={activeFilter === f ? { background: 'linear-gradient(135deg, #6c63ff, #00d4ff)', boxShadow: '0 0 20px rgba(108,99,255,0.4)' } : {}}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
