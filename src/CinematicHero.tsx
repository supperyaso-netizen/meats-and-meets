import { useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import Lenis from '@studio-freight/lenis';
import { ChevronDown } from 'lucide-react';

/* ═══════════════════════════════════════════════
   CHARCOAL + SMOKE + EMBERS + SPOTLIGHT
═══════════════════════════════════════════════ */
function AtmosphereCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d')!;
    let id = 0;
    let W: number, H: number;

    const resize = () => { W = c.width = innerWidth; H = c.height = innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    /* charcoal texture */
    const tex = document.createElement('canvas');
    const tCtx = tex.getContext('2d')!;
    tex.width = 512; tex.height = 512;
    tCtx.fillStyle = '#141210';
    tCtx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 2) {
      for (let x = 0; x < 512; x += 2) {
        tCtx.fillStyle = `rgba(${40 + Math.random() * 20},${35 + Math.random() * 15},${30 + Math.random() * 10},${Math.random() * 0.06})`;
        tCtx.fillRect(x, y, 2, 2);
      }
    }
    for (let i = 0; i < 50; i++) {
      const bx = Math.random() * 512, by = Math.random() * 512, br = 15 + Math.random() * 40;
      const g = tCtx.createRadialGradient(bx, by, 0, bx, by, br);
      g.addColorStop(0, `rgba(${30 + Math.random() * 20},${25 + Math.random() * 15},${20 + Math.random() * 10},0.08)`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      tCtx.fillStyle = g;
      tCtx.fillRect(bx - br, by - br, br * 2, br * 2);
    }

    /* embers only - no canvas smoke */
    interface P { x: number; y: number; r: number; vx: number; vy: number; a: number; life: number; max: number; }

    /* embers - rising from bottom like grill */
    const embers: P[] = [];
    for (let i = 0; i < 25; i++) {
      embers.push({ x: 0.1 + Math.random() * 0.8, y: 0.7 + Math.random() * 0.3, r: 0.001 + Math.random() * 0.002, vx: (Math.random() - 0.5) * 0.00008, vy: -(0.0001 + Math.random() * 0.0003), a: 0.3 + Math.random() * 0.4, life: Math.random() * 400, max: 250 + Math.random() * 500 });
    }

    let t = 0;
    const loop = () => {
      t++;
      ctx.clearRect(0, 0, W, H);

      /* charcoal tile */
      ctx.fillStyle = ctx.createPattern(tex, 'repeat')!;
      ctx.fillRect(0, 0, W, H);

      /* vignette */
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.45, W * 0.15, W * 0.5, H * 0.5, W * 0.75);
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(0.6, 'rgba(0,0,0,0.3)');
      vig.addColorStop(1, 'rgba(0,0,0,0.85)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      /* fire glow from bottom */
      const fg = ctx.createLinearGradient(0, H, 0, H * 0.5);
      fg.addColorStop(0, `rgba(235,77,56,${0.06 + Math.sin(t * 0.006) * 0.02})`);
      fg.addColorStop(0.3, `rgba(200,50,30,${0.03 + Math.sin(t * 0.008) * 0.01})`);
      fg.addColorStop(0.6, 'rgba(150,30,15,0.01)');
      fg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fg;
      ctx.fillRect(0, 0, W, H);

      /* heat haze waves */
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let h = 0; h < 4; h++) {
        const hy = H * (0.7 + h * 0.08);
        const ha = 0.008 + Math.sin(t * 0.003 + h * 1.2) * 0.004;
        ctx.strokeStyle = `rgba(255,120,60,${ha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 0; x < W; x += 4) {
          const y = hy + Math.sin(x * 0.008 + t * 0.005 + h) * (8 + h * 3);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();

      /* grill glow lines at bottom */
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let g = 0; g < 6; g++) {
        const gx = W * (0.15 + g * 0.14) + Math.sin(t * 0.002 + g) * 20;
        const ga = 0.02 + Math.sin(t * 0.007 + g * 1.5) * 0.01;
        const gg = ctx.createLinearGradient(gx, H, gx, H * 0.75);
        gg.addColorStop(0, `rgba(235,77,56,${ga})`);
        gg.addColorStop(0.5, `rgba(255,100,50,${ga * 0.4})`);
        gg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gg;
        ctx.fillRect(gx - 2, H * 0.75, 4, H * 0.25);
      }
      ctx.restore();

      /* embers */
      for (const e of embers) {
        e.life++;
        e.x += e.vx + Math.sin(e.life * 0.004 + e.y * 15) * 0.00004;
        e.y += e.vy;
        if (e.life > e.max || e.y < 0.1) { e.x = 0.2 + Math.random() * 0.6; e.y = 0.7 + Math.random() * 0.3; e.life = 0; e.max = 250 + Math.random() * 500; }
        const fade = e.life < 40 ? e.life / 40 : e.life > e.max - 50 ? (e.max - e.life) / 50 : 1;
        const pulse = 0.7 + Math.sin(e.life * 0.04) * 0.3;
        const eg = ctx.createRadialGradient(e.x * W, e.y * H, 0, e.x * W, e.y * H, e.r * Math.min(W, H) * 5);
        eg.addColorStop(0, `rgba(255,170,80,${e.a * fade * pulse})`);
        eg.addColorStop(0.4, `rgba(255,120,40,${e.a * fade * pulse * 0.3})`);
        eg.addColorStop(1, 'rgba(255,80,20,0)');
        ctx.fillStyle = eg;
        ctx.beginPath(); ctx.arc(e.x * W, e.y * H, e.r * Math.min(W, H) * 5, 0, Math.PI * 2); ctx.fill();
      }

      id = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(id); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full" />;
}

/* ═══════════════════════════════════════════════
   HERO
═══════════════════════════════════════════════ */
export default function CinematicHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  /* entrance animations on load - smoke reveal */
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const mark = hero.querySelector('.h-mark') as HTMLElement;
    const tag = hero.querySelector('.h-tag') as HTMLElement;
    const sub = hero.querySelector('.h-sub') as HTMLElement;
    const ctas = hero.querySelector('.h-ctas') as HTMLElement;
    const hint = hero.querySelector('.h-hint') as HTMLElement;

    gsap.set([mark, tag, sub, ctas, hint], { opacity: 0, y: 30, filter: 'blur(10px)' });
    gsap.to(mark, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 2.0, delay: 1.0, ease: 'power3.out' });
    gsap.to(tag, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, delay: 2.0, ease: 'power2.out' });
    gsap.to(sub, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, delay: 2.5, ease: 'power2.out' });
    gsap.to(ctas, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0, delay: 3.0, ease: 'power2.out' });
    gsap.to(hint, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0, delay: 3.5, ease: 'power2.out' });

    /* smooth scroll */
    const lenis = new Lenis({ duration: 1.4, smoothWheel: true });
    lenisRef.current = lenis;
    const ticker = gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToMenu = useCallback(() => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div ref={heroRef} id="home" className="relative h-screen w-full overflow-hidden" style={{ background: '#0e0c0a' }}>

      {/* atmosphere */}
      <AtmosphereCanvas />

      {/* content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-5 z-10 w-full max-w-full">

        {/* logo text */}
        <div className="h-mark w-full max-w-[90vw]">
          <h1 className="text-white leading-none" style={{ fontFamily: "'Halo Dek', cursive", fontSize: 'clamp(2.4rem, 11.5vw, 7rem)', letterSpacing: '0.02em', textShadow: '0 0 60px rgba(255,120,60,0.15)' }}>
            MEATS
          </h1>
          <div className="flex items-center justify-center gap-2 sm:gap-4 my-2">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white/40" />
            <span className="text-white/60 tracking-[0.3em] uppercase" style={{ fontFamily: "'Halo Dek', cursive", fontSize: 'clamp(0.7rem, 2.2vw, 1.2rem)' }}>AND</span>
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white/40" />
          </div>
          <h1 className="text-white leading-none" style={{ fontFamily: "'Halo Dek', cursive", fontSize: 'clamp(2.4rem, 11.5vw, 7rem)', letterSpacing: '0.02em', textShadow: '0 0 60px rgba(255,120,60,0.15)' }}>
            MEET
          </h1>
        </div>

        {/* tagline */}
        <p className="h-tag font-accent text-white/30 tracking-[0.25em] uppercase mt-6"
          style={{ fontSize: 'clamp(0.55rem, 1.6vw, 0.8rem)' }}>
          Fresh. Premium. Every Day.
        </p>

        {/* subtitle */}
        <p className="h-sub font-accent text-white/45 tracking-[0.15em] uppercase mt-10 mb-8"
          style={{ fontSize: 'clamp(0.95rem, 3.4vw, 2.2rem)' }}>
          Where Fire Meets <span style={{ background: 'linear-gradient(135deg, #eb4d38, #f47563)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Flavor</span>
        </p>

        {/* ctas */}
        <div className="h-ctas w-full flex justify-center px-4">
          <button onClick={scrollToMenu}
            className="group relative overflow-hidden rounded-full px-7 sm:px-9 py-3.5 sm:py-4 font-accent font-semibold text-xs sm:text-sm tracking-wide bg-white/10 text-white border border-white/20 hover:bg-white/15 hover:border-white/40 backdrop-blur-md transition-all duration-500 whitespace-nowrap">
            <span className="relative z-10 inline-flex items-center gap-2">
              Explore Menu
              <ChevronDown size={15} className="group-hover:translate-y-0.5 transition-transform" />
            </span>
          </button>
        </div>
      </div>

      {/* scroll hint */}
      <div className="h-hint absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
        <span className="font-accent text-[9px] text-white/20 tracking-[0.5em] uppercase">Scroll</span>
        <div className="w-px h-8" style={{ background: 'linear-gradient(to bottom, rgba(255,120,60,0.4), transparent)' }} />
      </div>
    </div>
  );
}
