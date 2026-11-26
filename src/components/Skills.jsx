import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const categories = [
  {
    title: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'Next.js', level: 85 },
      { name: 'Three.js / WebGL', level: 80 },
      { name: 'GSAP Animations', level: 88 },
      { name: 'TypeScript', level: 82 },
    ],
  },
  {
    title: 'Backend',
    icon: '⚙️',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 85 },
      { name: 'PostgreSQL', level: 82 },
      { name: 'MongoDB', level: 78 },
      { name: 'REST APIs', level: 95 },
    ],
  },
  {
    title: 'DevOps & Tools',
    icon: '☁️',
    skills: [
      { name: 'Git / GitHub', level: 92 },
      { name: 'Docker', level: 70 },
      { name: 'AWS / Vercel', level: 75 },
      { name: 'Firebase', level: 80 },
      { name: 'Figma', level: 72 },
    ],
  },
];

const techTicker = ['⚛️ React', '🟩 Node.js', '🔷 TypeScript', '🐘 PostgreSQL', '🍃 MongoDB', '🌐 Three.js', '🎯 GSAP', '🐳 Docker', '☁️ AWS', '⚡ Vite', '🔥 Firebase', '🎨 Figma', '🐍 Python', '☕ Java'];

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.skill-cat', { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '#skills', start: 'top 65%' }
      });
      // Animate bars
      ScrollTrigger.create({
        trigger: '#skills',
        start: 'top 60%',
        onEnter: () => {
          document.querySelectorAll('.skill-fill').forEach(el => {
            el.style.width = el.dataset.level + '%';
          });
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="relative py-32 overflow-hidden" style={{ background: '#050510' }}>
      <div className="orb w-[500px] h-[500px] right-0 top-0 translate-x-1/2 -translate-y-1/4" style={{ background: 'rgba(0,212,255,0.06)' }} />
      <div className="orb w-96 h-96 left-1/4 bottom-0" style={{ background: 'rgba(168,85,247,0.05)' }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="section-tag">Tech Stack</div>
          <h2 className="text-4xl sm:text-5xl font-black font-display text-white leading-tight mb-5 mt-2">
            Skills &amp; <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-slate-400 text-lg leading-[1.8] max-w-xl mx-auto">Tools and technologies I use to bring ideas to life</p>
        </div>

        {/* Skill categories */}
        <div className="grid md:grid-cols-3 gap-10 mb-20">
          {categories.map(cat => (
            <div key={cat.title} className="skill-cat glass-card p-8 rounded-2xl opacity-0">
              <h3 className="flex items-center gap-3 text-lg font-bold font-display text-white mb-8">
                <span>{cat.icon}</span> {cat.title}
              </h3>
              <div className="flex flex-col gap-7">
                {cat.skills.map(skill => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-3">
                      <span className="text-slate-300 font-medium">{skill.name}</span>
                      <span className="text-slate-500 font-mono text-xs">{skill.level}%</span>
                    </div>
                    <div className="skill-track">
                      <div className="skill-fill" data-level={skill.level} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech ticker */}
        <div className="relative overflow-hidden rounded-2xl py-5 border border-white/5" style={{ background: 'rgba(255,255,255,0.02)' }}>
          {/* Fade edges */}
          <div className="absolute inset-y-0 left-0 w-16 z-10 pointer-events-none" style={{ background: 'linear-gradient(90deg, #050510, transparent)' }} />
          <div className="absolute inset-y-0 right-0 w-16 z-10 pointer-events-none" style={{ background: 'linear-gradient(-90deg, #050510, transparent)' }} />

          <div className="ticker-track">
            {[...techTicker, ...techTicker].map((item, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 px-6 text-sm font-mono font-medium text-slate-400 whitespace-nowrap border-r border-white/5"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
