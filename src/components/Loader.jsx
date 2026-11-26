import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const STARS = Array.from({ length: 80 }, () => ({
  width: `${Math.random() * 3 + 1}px`,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  animationDelay: `${Math.random() * 3}s`,
  animationDuration: `${Math.random() * 4 + 2}s`,
  opacity: Math.random() * 0.7 + 0.1,
}));

const Loader = ({ onComplete }) => {
  const loaderRef = useRef(null);
  const fillRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let prog = 0;
    const interval = setInterval(() => {
      prog += Math.random() * 15 + 5;
      if (prog >= 100) {
        prog = 100;
        clearInterval(interval);
        setTimeout(() => {
          gsap.to(loaderRef.current, {
            opacity: 0,
            y: -20,
            duration: 0.7,
            ease: 'power3.inOut',
            onComplete: () => onComplete(),
          });
        }, 400);
      }
      setProgress(Math.min(prog, 100));
    }, 120);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div ref={loaderRef} className="fixed inset-0 z-[99999] flex flex-col items-center justify-center" style={{ background: '#050510' }}>
      {/* Stars background */}
      <div className="absolute inset-0 overflow-hidden">
        {STARS.map((star, i) => (
          <div key={i} className="absolute rounded-full bg-white animate-twinkle"
            style={{
              width: star.width, height: star.width,
              top: star.top, left: star.left,
              animationDelay: star.animationDelay, animationDuration: star.animationDuration,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo */}
        <div className="relative">
          <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-4xl font-black font-display"
            style={{
              background: 'linear-gradient(135deg, #6c63ff, #00d4ff)',
              boxShadow: '0 0 60px rgba(108,99,255,0.6), 0 0 120px rgba(108,99,255,0.3)',
            }}>
            VK
          </div>
          <div className="absolute -inset-3 rounded-3xl border border-primary-500/30 animate-ping" />
        </div>

        <div className="text-center">
          <h1 className="text-2xl font-display font-bold text-white mb-1">Vaibhav Kushwaha</h1>
          <p className="text-sm font-mono text-slate-400">Initializing 3D Experience...</p>
        </div>

        {/* Progress bar */}
        <div className="w-64">
          <div className="flex justify-between text-xs font-mono text-slate-500 mb-2">
            <span>Loading Assets</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
            <div ref={fillRef} className="h-full rounded-full loader-bar-fill"
              style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #6c63ff, #00d4ff)' }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loader;
