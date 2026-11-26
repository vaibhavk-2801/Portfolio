import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  // Mouse tilt effect for 3D card
  useEffect(() => {
    const card = document.getElementById('about-3d-card');
    if (!card) return;
    const onMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `perspective(800px) rotateY(${dx * 15}deg) rotateX(${-dy * 15}deg) scale(1.04)`;
    };
    const onMouseLeave = () => { card.style.transform = 'perspective(800px) rotateY(0) rotateX(0) scale(1)'; };
    card.addEventListener('mousemove', onMouseMove);
    card.addEventListener('mouseleave', onMouseLeave);
    return () => { card.removeEventListener('mousemove', onMouseMove); card.removeEventListener('mouseleave', onMouseLeave); };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-visual', { opacity: 0, x: -60 }, {
        opacity: 1, x: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '#about', start: 'top 70%' }
      });
      gsap.fromTo('.about-content', { opacity: 0, x: 60 }, {
        opacity: 1, x: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '#about', start: 'top 70%' }
      });
      gsap.fromTo('.info-item', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: '.about-info', start: 'top 80%' }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-32 overflow-hidden" style={{ background: '#090918' }}>
      {/* BG Glow */}
      <div className="orb w-96 h-96 left-0 top-1/2 -translate-y-1/2 -translate-x-1/2" style={{ background: 'rgba(108,99,255,0.12)' }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-24">
          <div className="section-tag">About Me</div>
          <h2 className="text-4xl sm:text-5xl font-black font-display text-white leading-tight mt-2">
            Crafting Digital <span className="gradient-text">Masterpieces</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <div className="about-visual flex justify-center">
            <div className="relative">
              {/* 3D Avatar Card */}
              <div
                id="about-3d-card"
                className="tilt-card w-72 h-80 glass-card rounded-3xl flex flex-col items-center justify-center gap-4 cursor-pointer relative overflow-hidden"
                style={{ transition: 'transform 0.12s ease', boxShadow: '0 0 60px rgba(108,99,255,0.2)' }}
              >
                {/* Rotating border */}
                <div className="absolute inset-0 rounded-3xl" style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.3), rgba(0,212,255,0.1), rgba(168,85,247,0.3))', padding: '1px' }}>
                  <div className="absolute inset-px rounded-3xl" style={{ background: '#0f0f2e' }} />
                </div>
                {/* Avatar initials */}
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <div
                    className="w-28 h-28 rounded-full flex items-center justify-center text-4xl font-black font-display text-white relative"
                    style={{ background: 'linear-gradient(135deg, #6c63ff, #00d4ff)', boxShadow: '0 0 40px rgba(108,99,255,0.6)' }}
                  >
                    VK
                    {[1,2,3].map(i => (
                      <div key={i} className="absolute rounded-full border border-primary-500/20 animate-ping"
                        style={{ inset: `${-i * 16}px`, animationDelay: `${i * 0.4}s`, animationDuration: '3s' }} />
                    ))}
                  </div>
                  <div className="text-center">
                    <div className="font-display font-bold text-white text-lg">Vaibhav Kushwaha</div>
                    <div className="text-slate-400 text-sm font-mono">Full-Stack Developer</div>
                  </div>
                  <div className="flex gap-2">
                    {['⚛️', '🟩', '🔷'].map(icon => (
                      <div key={icon} className="w-8 h-8 rounded-lg flex items-center justify-center text-xs" style={{ background: 'rgba(255,255,255,0.06)' }}>{icon}</div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating mini-cards */}
              {[
                { icon:'🚀', label:'Fast Delivery', pos:'top-0 -right-14', delay:'0s' },
                { icon:'💡', label:'Creative', pos:'bottom-20 -left-16', delay:'1s' },
                { icon:'⚡', label:'Clean Code', pos:'-bottom-4 -right-10', delay:'2s' },
              ].map(badge => (
                <div key={badge.label} className={`absolute ${badge.pos} animate-float`} style={{ animationDelay: badge.delay }}>
                  <div className="glass-card px-3 py-2 rounded-xl flex items-center gap-2 text-xs font-semibold text-white whitespace-nowrap" style={{ border: '1px solid rgba(108,99,255,0.3)' }}>
                    <span>{badge.icon}</span><span>{badge.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="about-content">
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-white leading-snug mb-6">
              A Developer Who Thinks <span className="gradient-text">Beyond the Screen</span>
            </h3>
            <p className="text-slate-400 leading-[1.9] text-base mb-6">
              I'm <strong className="text-white">Vaibhav Kushwaha</strong>, a passionate Full-Stack Developer with a love for creating
              immersive digital experiences. I specialize in building scalable web applications with
              cutting-edge technologies and a keen eye for design.
            </p>
            <p className="text-slate-400 leading-[1.9] text-base mb-10">
              From interactive 3D web experiences to robust backend architectures, I bring a holistic
              approach to every project — blending technical precision with creative innovation.
            </p>

            {/* Info grid */}
            <div className="about-info grid grid-cols-2 gap-5 mb-10">
              {[
                { icon: '📍', label: 'Location', value: 'India' },
                { icon: '🎓', label: 'Education', value: 'Computer Science' },
                { icon: '💼', label: 'Status', value: 'Available', green: true },
                { icon: '🌐', label: 'Languages', value: 'English, Hindi' },
              ].map(item => (
                <div key={item.label} className="info-item flex items-start gap-4 glass-card p-4 rounded-xl">
                  <span className="text-xl mt-0.5">{item.icon}</span>
                  <div>
                    <div className="text-xs text-slate-500 font-mono mb-1">{item.label}</div>
                    <div className={`text-sm font-semibold ${item.green ? 'text-emerald-400' : 'text-white'}`}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #6c63ff, #00d4ff)', boxShadow: '0 0 30px rgba(108,99,255,0.4)' }}
            >
              Get In Touch
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
