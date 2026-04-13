import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Instagram, Linkedin, ArrowRight } from 'lucide-react';
import { ScrollCanvas } from './components/ScrollCanvas';

export default function App() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"]
  });
  
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    // Particle Canvas
    const canvas = document.getElementById('particleCanvas') as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let particles: any[] = [];
    let mouseX = -999, mouseY = -999;
    let animationFrameId: number;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.radius = Math.random() * 1.5 + 0.5;
        this.alpha = Math.random() * 0.4 + 0.1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        const dx = this.x - mouseX;
        const dy = this.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          this.x += dx * 0.01;
          this.y += dy * 0.01;
        }
      }
      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(42, 92, 255, ${this.alpha})`;
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      const count = Math.min(80, Math.floor(canvas.width * canvas.height / 15000));
      for (let i = 0; i < count; i++) particles.push(new Particle());
    }

    function drawConnections() {
      if (!ctx) return;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(42, 92, 255, ${(1 - dist / 140) * 0.1})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    }

    function animateParticles() {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      drawConnections();
      animationFrameId = requestAnimationFrame(animateParticles);
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleResize = () => { resizeCanvas(); initParticles(); };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    resizeCanvas();
    initParticles();
    animateParticles();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    // Mini Visuals
    function drawMiniVisual(id: string, type: string) {
      const el = document.getElementById(id);
      if (!el || el.querySelector('canvas')) return;
      const c = document.createElement('canvas');
      c.width = 400; c.height = 240;
      c.style.width = '100%'; c.style.height = '100%'; c.style.display = 'block';
      el.prepend(c);
      const cx = c.getContext('2d');
      if (!cx) return;

      cx.fillStyle = '#0a0a1a';
      cx.fillRect(0, 0, 400, 240);

      if (type === 'crm') {
        for (let i = 0; i < 8; i++) {
          for (let j = 0; j < 5; j++) {
            const x = 30 + i * 45, y = 25 + j * 42, h = Math.random() * 30 + 5;
            cx.fillStyle = `rgba(42, 92, 255, ${Math.random() * 0.3 + 0.05})`;
            cx.fillRect(x, y + (35 - h), 36, h);
            cx.strokeStyle = 'rgba(42, 92, 255, 0.08)';
            cx.strokeRect(x, y, 36, 35);
          }
        }
        const grad = cx.createLinearGradient(0, 120, 400, 120);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(0.5, 'rgba(0, 229, 255, 0.15)');
        grad.addColorStop(1, 'transparent');
        cx.fillStyle = grad;
        cx.fillRect(0, 115, 400, 2);
      }

      if (type === 'web') {
        cx.fillStyle = 'rgba(42, 92, 255, 0.06)';
        cx.fillRect(0, 0, 400, 28);
        cx.fillStyle = 'rgba(255,80,80,0.4)'; cx.beginPath(); cx.arc(15,14,4,0,Math.PI*2); cx.fill();
        cx.fillStyle = 'rgba(255,200,50,0.4)'; cx.beginPath(); cx.arc(28,14,4,0,Math.PI*2); cx.fill();
        cx.fillStyle = 'rgba(80,255,80,0.4)'; cx.beginPath(); cx.arc(41,14,4,0,Math.PI*2); cx.fill();
        cx.strokeStyle = 'rgba(42, 92, 255, 0.1)'; cx.lineWidth = 1;
        cx.strokeRect(20, 42, 170, 80);
        cx.strokeRect(200, 42, 180, 38);
        cx.strokeRect(200, 86, 180, 36);
        cx.strokeRect(20, 135, 360, 85);
        cx.fillStyle = 'rgba(0, 229, 255, 0.1)';
        cx.fillRect(30, 52, 60, 8);
        cx.fillStyle = 'rgba(42, 92, 255, 0.15)';
        cx.fillRect(30, 96, 50, 18);
      }

      if (type === 'app') {
        cx.strokeStyle = 'rgba(42, 92, 255, 0.2)'; cx.lineWidth = 1.5;
        cx.beginPath(); cx.roundRect(140, 10, 120, 220, 14); cx.stroke();
        cx.fillStyle = 'rgba(42, 92, 255, 0.12)';
        cx.beginPath(); cx.roundRect(175, 14, 50, 6, 3); cx.fill();
        for (let i = 0; i < 3; i++) {
          const y = 40 + i * 58;
          cx.strokeStyle = 'rgba(42, 92, 255, 0.08)';
          cx.beginPath(); cx.roundRect(152, y, 96, 48, 6); cx.stroke();
          cx.fillStyle = 'rgba(42, 92, 255, 0.06)'; cx.fillRect(158, y+8, 28, 20);
          cx.fillStyle = 'rgba(255,255,255,0.06)'; cx.fillRect(192, y+10, 45, 4);
          cx.fillStyle = 'rgba(0, 229, 255, 0.15)'; cx.fillRect(192, y+20, 30, 4);
        }
      }

      if (type === 'leads') {
        const nodes: {x: number, y: number}[] = [];
        for (let i = 0; i < 25; i++) {
          const x = Math.random() * 360 + 20, y = Math.random() * 200 + 20;
          nodes.push({x, y});
          cx.beginPath(); cx.arc(x, y, 3, 0, Math.PI * 2);
          cx.fillStyle = `rgba(0, 229, 255, ${Math.random() * 0.35 + 0.08})`;
          cx.fill();
        }
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i+1; j < nodes.length; j++) {
            const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
            if (d < 90) {
              cx.beginPath();
              cx.moveTo(nodes[i].x, nodes[i].y);
              cx.lineTo(nodes[j].x, nodes[j].y);
              cx.strokeStyle = 'rgba(42, 92, 255, 0.06)';
              cx.lineWidth = 0.5;
              cx.stroke();
            }
          }
        }
      }
    }

    drawMiniVisual('pv1', 'crm');
    drawMiniVisual('pv2', 'web');
    drawMiniVisual('pv3', 'app');
    drawMiniVisual('pv4', 'leads');
  }, []);

  useEffect(() => {
    // Cursor, Scroll, Reveal
    const cursor = document.getElementById('cursor');
    const cursorDot = document.getElementById('cursorDot');

    const handleMouseMove = (e: MouseEvent) => {
      if (cursor && cursorDot) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        cursorDot.style.left = e.clientX + 'px';
        cursorDot.style.top = e.clientY + 'px';
      }
    };

    document.addEventListener('mousemove', handleMouseMove);

    const handleMouseEnter = () => cursor?.classList.add('hovering');
    const handleMouseLeave = () => cursor?.classList.remove('hovering');

    const interactiveElements = document.querySelectorAll('a, button, .sol-item, .p-card, .ai-item, .arch-row');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    const handleScroll = () => {
      const scrollProgress = document.getElementById('scrollProgress');
      if (scrollProgress) {
        const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        scrollProgress.style.width = pct + '%';
      }
    };
    window.addEventListener('scroll', handleScroll);

    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    
    document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
      revealObs.disconnect();
    };
  }, []);

  const closeMobile = () => setIsMobileNavOpen(false);

  return (
    <>
      <div className="scroll-progress" id="scrollProgress"></div>
      <div className="cursor" id="cursor"></div>
      <div className="cursor-dot" id="cursorDot"></div>
      <canvas id="particleCanvas"></canvas>
      <div className="noise"></div>
      <div className="scanlines"></div>
      <div className="vignette"></div>

      <nav className="fixed top-0 left-0 right-0 z-[100] px-4 md:px-8 py-5 flex items-center justify-between backdrop-blur-[30px] saturate-150 bg-[rgba(5,5,16,0.6)] border-b border-[var(--color-border)]">
        <div className="font-display font-extrabold text-2xl tracking-tight uppercase flex-1">DORION<span className="dot">.</span></div>
        
        <ul className="nav-links hidden md:flex list-none gap-8 lg:gap-12 items-center justify-center flex-none">
          <li><a href="#solucoes" className="text-[var(--color-white-dim)] no-underline font-mono text-[0.7rem] tracking-[0.12em] uppercase transition-colors duration-300 relative">Soluções</a></li>
          <li><a href="#portfolio" className="text-[var(--color-white-dim)] no-underline font-mono text-[0.7rem] tracking-[0.12em] uppercase transition-colors duration-300 relative">Cases</a></li>
          <li><a href="#ia" className="text-[var(--color-white-dim)] no-underline font-mono text-[0.7rem] tracking-[0.12em] uppercase transition-colors duration-300 relative">IA aplicada</a></li>
        </ul>

        <div className="hidden md:flex justify-end flex-1">
          <a href="https://wa.me/5534997701990?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20quero%20saber%20mais." target="_blank" rel="noopener noreferrer" className="nav-cta-btn px-[1.4rem] py-[0.5rem] bg-transparent border border-[var(--color-blue)] text-[var(--color-white)] font-mono text-[0.7rem] tracking-[0.1em] uppercase no-underline transition-all duration-400 relative overflow-hidden"><span>Contato</span></a>
        </div>

        <button 
          className={`menu-btn md:hidden flex flex-col gap-[6px] bg-none border-none cursor-none p-[6px] ${isMobileNavOpen ? 'active' : ''}`} 
          id="menuBtn" 
          aria-label="Menu"
          onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
        >
          <span className="block w-[28px] h-[1.5px] bg-[var(--color-white)]"></span>
          <span className="block w-[28px] h-[1.5px] bg-[var(--color-white)]"></span>
          <span className="block w-[28px] h-[1.5px] bg-[var(--color-white)]"></span>
        </button>
      </nav>

      <div className={`mobile-nav fixed inset-0 z-[99] bg-[rgba(5,5,16,0.97)] backdrop-blur-[40px] flex flex-col items-center justify-center gap-8 opacity-0 pointer-events-none transition-opacity duration-500 ${isMobileNavOpen ? 'active opacity-100 pointer-events-auto' : ''}`} id="mobileNav">
        <a href="#solucoes" onClick={closeMobile} className="font-display text-3xl font-bold text-[var(--color-white-dim)] no-underline tracking-tight transition-all duration-300 uppercase hover:text-[var(--color-cyan)] hover:drop-shadow-[0_0_30px_rgba(0,229,255,0.3)]">Soluções</a>
        <a href="#portfolio" onClick={closeMobile} className="font-display text-3xl font-bold text-[var(--color-white-dim)] no-underline tracking-tight transition-all duration-300 uppercase hover:text-[var(--color-cyan)] hover:drop-shadow-[0_0_30px_rgba(0,229,255,0.3)]">Cases</a>
        <a href="#ia" onClick={closeMobile} className="font-display text-3xl font-bold text-[var(--color-white-dim)] no-underline tracking-tight transition-all duration-300 uppercase hover:text-[var(--color-cyan)] hover:drop-shadow-[0_0_30px_rgba(0,229,255,0.3)]">IA aplicada</a>
        <a href="https://wa.me/5534997701990?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20quero%20saber%20mais." target="_blank" rel="noopener noreferrer" onClick={closeMobile} className="font-display text-3xl font-bold text-[var(--color-white-dim)] no-underline tracking-tight transition-all duration-300 uppercase hover:text-[var(--color-cyan)] hover:drop-shadow-[0_0_30px_rgba(0,229,255,0.3)]">Contato</a>
      </div>

      <ScrollCanvas />

      <section className="hero min-h-screen flex items-center relative pt-[8rem] pb-[4rem] overflow-hidden z-[2] bg-[var(--color-bg)]">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-40"
        >
          <source src="https://res.cloudinary.com/dezwlu6p2/video/upload/v1776084036/Laptop_opening_on_202604130940_jnjg3w.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-bg)] via-[rgba(5,5,16,0.8)] to-transparent z-[1]"></div>
        <div className="container max-w-[1200px] mx-auto px-4 md:px-8 relative z-[2] flex justify-start">
          <div className="hero-content w-full md:w-[60%] lg:w-[650px]">
            <div className="hero-tag inline-flex items-center gap-[0.6rem] font-mono text-[0.65rem] tracking-[0.2em] uppercase text-[var(--color-cyan)] mb-8 opacity-0">
              <span className="pulse w-[6px] h-[6px] bg-[var(--color-cyan)] rounded-full"></span>
              Tecnologia & inteligência artificial
            </div>
            <h1 className="font-display text-[clamp(1rem,5vw,4rem)] font-extrabold leading-[1.1] tracking-[-0.02em] uppercase opacity-0 text-left">
              <span className="line block whitespace-nowrap">Construindo a</span>
              <span className="line line-2 glitch block relative whitespace-nowrap" data-text="infraestrutura">infraestrutura</span>
              <span className="line line-3 block relative whitespace-nowrap">digital.</span>
            </h1>
            <p className="hero-desc mt-8 max-w-[480px] text-[0.9rem] leading-[1.8] text-[var(--color-white-dim)] font-normal opacity-0 text-left">
              Sistemas, automações e soluções com IA que transformam a operação de empresas. Entregamos tecnologia que funciona e gera resultado.
            </p>
            <div className="hero-actions flex flex-wrap gap-4 mt-10 opacity-0 justify-start">
              <a href="#solucoes" className="btn-glow inline-flex items-center gap-[0.8rem] px-[2.2rem] py-[1rem] bg-[var(--color-blue)] text-[var(--color-white)] border-none font-mono text-[0.75rem] tracking-[0.1em] uppercase no-underline cursor-none relative overflow-hidden transition-all duration-400">Explorar soluções <span className="arrow">→</span></a>
              <a href="#portfolio" className="btn-outline inline-flex items-center gap-[0.8rem] px-[2.2rem] py-[1rem] bg-transparent text-[var(--color-white-dim)] border border-[var(--color-border)] font-mono text-[0.75rem] tracking-[0.1em] uppercase no-underline cursor-none transition-all duration-400">Ver portfólio</a>
            </div>
          </div>
        </div>
        <div className="hero-line absolute right-[5%] top-[15%] bottom-[15%] w-[1px] bg-gradient-to-b from-transparent via-[var(--color-border-hover)] to-transparent z-[1] hidden md:block"></div>
      </section>

      <section className="solutions py-[8rem] relative z-[2]" id="solucoes">
        <div className="container max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="s-tag reveal font-mono text-[0.6rem] tracking-[0.25em] uppercase text-[var(--color-cyan)] mb-[1.2rem] flex items-center gap-4">// Soluções</div>
          <h2 className="s-title reveal font-display text-[clamp(1.5rem,6vw,3.5rem)] font-extrabold tracking-[-0.04em] leading-none uppercase mb-[1.2rem]">Soluções<br/>personalizadas<span className="dot">.</span></h2>
          <p className="s-desc reveal text-[0.95rem] text-[var(--color-white-dim)] leading-[1.8] max-w-[520px] mb-[4rem]">Cada solução é desenvolvida sob medida. Não usamos templates, construímos sistemas que se encaixam na operação do seu negócio.</p>
          
          <div ref={timelineRef} className="timeline-container relative pl-8 md:pl-12 border-l border-[var(--color-border)] max-w-[800px]">
            <motion.div 
              className="timeline-progress absolute top-0 left-[-1px] w-[2px] bg-[var(--color-cyan)] origin-top"
              style={{ scaleY }}
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 1, y: 0 }}
              className="timeline-item relative mb-16 last:mb-0"
            >
              <div className="timeline-dot absolute left-[-2.35rem] md:left-[-3.35rem] top-1 w-3 h-3 rounded-full bg-[var(--color-bg)] border-2 border-[var(--color-cyan)] shadow-[0_0_10px_rgba(0,229,255,0.5)]"></div>
              <div className="sol-num font-mono text-[0.8rem] text-[var(--color-cyan)] tracking-[0.1em] mb-[0.5rem]">001</div>
              <h3 className="font-display text-[1.5rem] font-bold tracking-[-0.02em] mb-[0.8rem] text-[var(--color-white)]">Sistemas & CRM</h3>
              <p className="text-[0.95rem] text-[var(--color-white-dim)] leading-[1.7]">Plataformas de gestão com automação de processos, pipeline de vendas e relatórios inteligentes. Do zero, para sua operação.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="timeline-item relative mb-16 last:mb-0"
            >
              <div className="timeline-dot absolute left-[-2.35rem] md:left-[-3.35rem] top-1 w-3 h-3 rounded-full bg-[var(--color-bg)] border-2 border-[var(--color-cyan)] shadow-[0_0_10px_rgba(0,229,255,0.5)]"></div>
              <div className="sol-num font-mono text-[0.8rem] text-[var(--color-cyan)] tracking-[0.1em] mb-[0.5rem]">002</div>
              <h3 className="font-display text-[1.5rem] font-bold tracking-[-0.02em] mb-[0.8rem] text-[var(--color-white)]">Sites de alta performance</h3>
              <p className="text-[0.95rem] text-[var(--color-white-dim)] leading-[1.7]">Sites institucionais e landing pages com design premium, otimizados para conversão. Cada detalhe é estratégico.</p>
              <a href="https://wiforce.com.br/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 text-[0.8rem] font-mono text-[var(--color-cyan)] hover:text-[var(--color-white)] transition-colors uppercase tracking-widest no-underline">
                Saiba Mais <ArrowRight size={14} />
              </a>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="timeline-item relative mb-16 last:mb-0"
            >
              <div className="timeline-dot absolute left-[-2.35rem] md:left-[-3.35rem] top-1 w-3 h-3 rounded-full bg-[var(--color-bg)] border-2 border-[var(--color-cyan)] shadow-[0_0_10px_rgba(0,229,255,0.5)]"></div>
              <div className="sol-num font-mono text-[0.8rem] text-[var(--color-cyan)] tracking-[0.1em] mb-[0.5rem]">003</div>
              <h3 className="font-display text-[1.5rem] font-bold tracking-[-0.02em] mb-[0.8rem] text-[var(--color-white)]">Aplicativos & cardápios</h3>
              <p className="text-[0.95rem] text-[var(--color-white-dim)] leading-[1.7]">Aplicações mobile-first como cardápios interativos, catálogos e sistemas que elevam a experiência do cliente final.</p>
              <a href="https://sabordopescado.netlify.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 text-[0.8rem] font-mono text-[var(--color-cyan)] hover:text-[var(--color-white)] transition-colors uppercase tracking-widest no-underline">
                Saiba Mais <ArrowRight size={14} />
              </a>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="timeline-item relative mb-16 last:mb-0"
            >
              <div className="timeline-dot absolute left-[-2.35rem] md:left-[-3.35rem] top-1 w-3 h-3 rounded-full bg-[var(--color-bg)] border-2 border-[var(--color-cyan)] shadow-[0_0_10px_rgba(0,229,255,0.5)]"></div>
              <div className="sol-num font-mono text-[0.8rem] text-[var(--color-cyan)] tracking-[0.1em] mb-[0.5rem]">004</div>
              <h3 className="font-display text-[1.5rem] font-bold tracking-[-0.02em] mb-[0.8rem] text-[var(--color-white)]">Automação com IA</h3>
              <p className="text-[0.95rem] text-[var(--color-white-dim)] leading-[1.7]">Chatbots, geração de conteúdo, análise de dados e fluxos automatizados com inteligência artificial integrada.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="timeline-item relative mb-16 last:mb-0"
            >
              <div className="timeline-dot absolute left-[-2.35rem] md:left-[-3.35rem] top-1 w-3 h-3 rounded-full bg-[var(--color-bg)] border-2 border-[var(--color-cyan)] shadow-[0_0_10px_rgba(0,229,255,0.5)]"></div>
              <div className="sol-num font-mono text-[0.8rem] text-[var(--color-cyan)] tracking-[0.1em] mb-[0.5rem]">005</div>
              <h3 className="font-display text-[1.5rem] font-bold tracking-[-0.02em] mb-[0.8rem] text-[var(--color-white)]">Buscador de leads</h3>
              <p className="text-[0.95rem] text-[var(--color-white-dim)] leading-[1.7]">Prospecção automatizada que identifica, qualifica e organiza leads para a equipe comercial. Mais clientes, menos esforço.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="timeline-item relative mb-16 last:mb-0"
            >
              <div className="timeline-dot absolute left-[-2.35rem] md:left-[-3.35rem] top-1 w-3 h-3 rounded-full bg-[var(--color-bg)] border-2 border-[var(--color-cyan)] shadow-[0_0_10px_rgba(0,229,255,0.5)]"></div>
              <div className="sol-num font-mono text-[0.8rem] text-[var(--color-cyan)] tracking-[0.1em] mb-[0.5rem]">006</div>
              <h3 className="font-display text-[1.5rem] font-bold tracking-[-0.02em] mb-[0.8rem] text-[var(--color-white)]">Presença digital</h3>
              <p className="text-[0.95rem] text-[var(--color-white-dim)] leading-[1.7]">Publicidade, conteúdo, vídeos e posicionamento digital. Estratégia completa para dominar o online.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="portfolio-section py-[8rem] overflow-hidden relative z-[2]" id="portfolio">
        <div className="container max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="s-tag reveal font-mono text-[0.6rem] tracking-[0.25em] uppercase text-[var(--color-cyan)] mb-[1.2rem] flex items-center gap-4">// Cases</div>
          <h2 className="s-title reveal font-display text-[clamp(1.5rem,6vw,3.5rem)] font-extrabold tracking-[-0.04em] leading-none uppercase mb-[1.2rem]">Cases<span className="dot">.</span></h2>
          <p className="s-desc reveal text-[0.95rem] text-[var(--color-white-dim)] leading-[1.8] max-w-[520px] mb-[4rem]">Não são conceitos, são sistemas funcionais gerando resultado para negócios reais.</p>
        </div>
        <div className="portfolio-marquee-container overflow-hidden relative w-full">
          <div className="portfolio-marquee flex w-max px-4 md:px-8 pb-8">
            {/* Original Cards */}
            <div className="flex gap-6 pr-6">
              <div className="p-card min-w-[320px] max-w-[380px] shrink-0 border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden transition-all duration-500">
                <div className="p-card-visual h-[220px] relative overflow-hidden bg-[var(--color-bg-elevated)]" id="pv1"><div className="p-card-overlay"></div><div className="p-card-type absolute top-4 left-4 font-mono text-[0.55rem] tracking-[0.15em] uppercase text-[var(--color-cyan)] px-[0.7rem] py-[0.3rem] border border-[rgba(0,229,255,0.2)] bg-[rgba(5,5,16,0.7)] backdrop-blur-[10px]">Sistema</div></div>
                <div className="p-card-body p-6">
                  <h3 className="font-display text-[1.2rem] font-bold tracking-[-0.02em] mb-[0.6rem]">CRM Dorion</h3>
                  <p className="text-[0.82rem] text-[var(--color-white-dim)] leading-[1.7] mb-[1.2rem]">Sistema completo de gestão com pipeline de vendas, automação de follow-ups e métricas em tempo real. Código 100% próprio.</p>
                  <div className="p-card-stack flex flex-wrap gap-[0.3rem]">
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">React</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">Node.js</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">PostgreSQL</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">REST API</span>
                  </div>
                </div>
              </div>
              <div className="p-card min-w-[320px] max-w-[380px] shrink-0 border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden transition-all duration-500">
                <div className="p-card-visual h-[220px] relative overflow-hidden bg-[var(--color-bg-elevated)]" id="pv2"><div className="p-card-overlay"></div><div className="p-card-type absolute top-4 left-4 font-mono text-[0.55rem] tracking-[0.15em] uppercase text-[var(--color-cyan)] px-[0.7rem] py-[0.3rem] border border-[rgba(0,229,255,0.2)] bg-[rgba(5,5,16,0.7)] backdrop-blur-[10px]">Web</div></div>
                <div className="p-card-body p-6">
                  <h3 className="font-display text-[1.2rem] font-bold tracking-[-0.02em] mb-[0.6rem]">Sites profissionais</h3>
                  <p className="text-[0.82rem] text-[var(--color-white-dim)] leading-[1.7] mb-[1.2rem]">Projetos web com design personalizado, alta performance e arquitetura focada em conversão e SEO.</p>
                  <div className="p-card-stack flex flex-wrap gap-[0.3rem]">
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">HTML/CSS</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">JavaScript</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">Responsivo</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">SEO</span>
                  </div>
                </div>
              </div>
              <div className="p-card min-w-[320px] max-w-[380px] shrink-0 border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden transition-all duration-500">
                <div className="p-card-visual h-[220px] relative overflow-hidden bg-[var(--color-bg-elevated)]" id="pv3"><div className="p-card-overlay"></div><div className="p-card-type absolute top-4 left-4 font-mono text-[0.55rem] tracking-[0.15em] uppercase text-[var(--color-cyan)] px-[0.7rem] py-[0.3rem] border border-[rgba(0,229,255,0.2)] bg-[rgba(5,5,16,0.7)] backdrop-blur-[10px]">App</div></div>
                <div className="p-card-body p-6">
                  <h3 className="font-display text-[1.2rem] font-bold tracking-[-0.02em] mb-[0.6rem]">Cardápio digital</h3>
                  <p className="text-[0.82rem] text-[var(--color-white-dim)] leading-[1.7] mb-[1.2rem]">Aplicação mobile-first para restaurantes com catálogo interativo, categorias dinâmicas e painel admin.</p>
                  <div className="p-card-stack flex flex-wrap gap-[0.3rem]">
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">React</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">PWA</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">Mobile-first</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">Admin</span>
                  </div>
                </div>
              </div>
              <div className="p-card min-w-[320px] max-w-[380px] shrink-0 border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden transition-all duration-500">
                <div className="p-card-visual h-[220px] relative overflow-hidden bg-[var(--color-bg-elevated)]" id="pv4"><div className="p-card-overlay"></div><div className="p-card-type absolute top-4 left-4 font-mono text-[0.55rem] tracking-[0.15em] uppercase text-[var(--color-cyan)] px-[0.7rem] py-[0.3rem] border border-[rgba(0,229,255,0.2)] bg-[rgba(5,5,16,0.7)] backdrop-blur-[10px]">Automação</div></div>
                <div className="p-card-body p-6">
                  <h3 className="font-display text-[1.2rem] font-bold tracking-[-0.02em] mb-[0.6rem]">Buscador de leads</h3>
                  <p className="text-[0.82rem] text-[var(--color-white-dim)] leading-[1.7] mb-[1.2rem]">Prospecção automatizada com busca, filtragem e qualificação de leads em escala. Integrado a pipelines de vendas.</p>
                  <div className="p-card-stack flex flex-wrap gap-[0.3rem]">
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">Python</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">Automação</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">API</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">Webhooks</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Duplicated Cards for Loop */}
            <div className="flex gap-6 pr-6">
              <div className="p-card min-w-[320px] max-w-[380px] shrink-0 border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden transition-all duration-500">
                <div className="p-card-visual h-[220px] relative overflow-hidden bg-[var(--color-bg-elevated)]" id="pv1-dup"><div className="p-card-overlay"></div><div className="p-card-type absolute top-4 left-4 font-mono text-[0.55rem] tracking-[0.15em] uppercase text-[var(--color-cyan)] px-[0.7rem] py-[0.3rem] border border-[rgba(0,229,255,0.2)] bg-[rgba(5,5,16,0.7)] backdrop-blur-[10px]">Sistema</div></div>
                <div className="p-card-body p-6">
                  <h3 className="font-display text-[1.2rem] font-bold tracking-[-0.02em] mb-[0.6rem]">CRM Dorion</h3>
                  <p className="text-[0.82rem] text-[var(--color-white-dim)] leading-[1.7] mb-[1.2rem]">Sistema completo de gestão com pipeline de vendas, automação de follow-ups e métricas em tempo real. Código 100% próprio.</p>
                  <div className="p-card-stack flex flex-wrap gap-[0.3rem]">
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">React</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">Node.js</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">PostgreSQL</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">REST API</span>
                  </div>
                </div>
              </div>
              <div className="p-card min-w-[320px] max-w-[380px] shrink-0 border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden transition-all duration-500">
                <div className="p-card-visual h-[220px] relative overflow-hidden bg-[var(--color-bg-elevated)]" id="pv2-dup"><div className="p-card-overlay"></div><div className="p-card-type absolute top-4 left-4 font-mono text-[0.55rem] tracking-[0.15em] uppercase text-[var(--color-cyan)] px-[0.7rem] py-[0.3rem] border border-[rgba(0,229,255,0.2)] bg-[rgba(5,5,16,0.7)] backdrop-blur-[10px]">Web</div></div>
                <div className="p-card-body p-6">
                  <h3 className="font-display text-[1.2rem] font-bold tracking-[-0.02em] mb-[0.6rem]">Sites profissionais</h3>
                  <p className="text-[0.82rem] text-[var(--color-white-dim)] leading-[1.7] mb-[1.2rem]">Projetos web com design personalizado, alta performance e arquitetura focada em conversão e SEO.</p>
                  <div className="p-card-stack flex flex-wrap gap-[0.3rem]">
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">HTML/CSS</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">JavaScript</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">Responsivo</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">SEO</span>
                  </div>
                </div>
              </div>
              <div className="p-card min-w-[320px] max-w-[380px] shrink-0 border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden transition-all duration-500">
                <div className="p-card-visual h-[220px] relative overflow-hidden bg-[var(--color-bg-elevated)]" id="pv3-dup"><div className="p-card-overlay"></div><div className="p-card-type absolute top-4 left-4 font-mono text-[0.55rem] tracking-[0.15em] uppercase text-[var(--color-cyan)] px-[0.7rem] py-[0.3rem] border border-[rgba(0,229,255,0.2)] bg-[rgba(5,5,16,0.7)] backdrop-blur-[10px]">App</div></div>
                <div className="p-card-body p-6">
                  <h3 className="font-display text-[1.2rem] font-bold tracking-[-0.02em] mb-[0.6rem]">Cardápio digital</h3>
                  <p className="text-[0.82rem] text-[var(--color-white-dim)] leading-[1.7] mb-[1.2rem]">Aplicação mobile-first para restaurantes com catálogo interativo, categorias dinâmicas e painel admin.</p>
                  <div className="p-card-stack flex flex-wrap gap-[0.3rem]">
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">React</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">PWA</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">Mobile-first</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">Admin</span>
                  </div>
                </div>
              </div>
              <div className="p-card min-w-[320px] max-w-[380px] shrink-0 border border-[var(--color-border)] bg-[var(--color-bg)] overflow-hidden transition-all duration-500">
                <div className="p-card-visual h-[220px] relative overflow-hidden bg-[var(--color-bg-elevated)]" id="pv4-dup"><div className="p-card-overlay"></div><div className="p-card-type absolute top-4 left-4 font-mono text-[0.55rem] tracking-[0.15em] uppercase text-[var(--color-cyan)] px-[0.7rem] py-[0.3rem] border border-[rgba(0,229,255,0.2)] bg-[rgba(5,5,16,0.7)] backdrop-blur-[10px]">Automação</div></div>
                <div className="p-card-body p-6">
                  <h3 className="font-display text-[1.2rem] font-bold tracking-[-0.02em] mb-[0.6rem]">Buscador de leads</h3>
                  <p className="text-[0.82rem] text-[var(--color-white-dim)] leading-[1.7] mb-[1.2rem]">Prospecção automatizada com busca, filtragem e qualificação de leads em escala. Integrado a pipelines de vendas.</p>
                  <div className="p-card-stack flex flex-wrap gap-[0.3rem]">
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">Python</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">Automação</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">API</span>
                    <span className="font-mono text-[0.58rem] tracking-[0.08em] uppercase text-[var(--color-white-muted)] px-[0.6rem] py-[0.25rem] border border-[var(--color-border)] transition-all duration-300">Webhooks</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ai-section py-[8rem] relative z-[2]" id="ia">
        <div className="container max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="s-tag reveal font-mono text-[0.6rem] tracking-[0.25em] uppercase text-[var(--color-cyan)] mb-[1.2rem] flex items-center gap-4">// Inteligência artificial</div>
          <h2 className="s-title reveal font-display text-[clamp(1.5rem,6vw,3.5rem)] font-extrabold tracking-[-0.04em] leading-none uppercase mb-[1.2rem]">IA não é tendência<span className="dot">.</span><br/>É vantagem competitiva<span className="dot">.</span></h2>
          <p className="s-desc reveal text-[0.95rem] text-[var(--color-white-dim)] leading-[1.8] max-w-[520px] mb-[4rem]">Aplicamos IA de forma prática no dia a dia de empresas. Execução que gera resultado mensurável, não teoria.</p>
          <div className="ai-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="ai-item reveal p-8 border border-[var(--color-border)] bg-[var(--color-bg)] relative overflow-hidden transition-all duration-400"><span className="ai-icon text-[1.5rem] mb-[1.2rem] block">◉</span><h4 className="font-display text-[1.05rem] font-bold tracking-[-0.01em] mb-[0.5rem]">Atendimento inteligente</h4><p className="text-[0.82rem] text-[var(--color-white-dim)] leading-[1.7]">Chatbots com IA que entendem contexto, respondem dúvidas e qualificam leads 24h por dia.</p></div>
            <div className="ai-item reveal reveal-d1 p-8 border border-[var(--color-border)] bg-[var(--color-bg)] relative overflow-hidden transition-all duration-400"><span className="ai-icon text-[1.5rem] mb-[1.2rem] block">◈</span><h4 className="font-display text-[1.05rem] font-bold tracking-[-0.01em] mb-[0.5rem]">Geração de conteúdo</h4><p className="text-[0.82rem] text-[var(--color-white-dim)] leading-[1.7]">Textos, roteiros e peças publicitárias criados com IA e refinados para a identidade da marca.</p></div>
            <div className="ai-item reveal reveal-d2 p-8 border border-[var(--color-border)] bg-[var(--color-bg)] relative overflow-hidden transition-all duration-400"><span className="ai-icon text-[1.5rem] mb-[1.2rem] block">◇</span><h4 className="font-display text-[1.05rem] font-bold tracking-[-0.01em] mb-[0.5rem]">Análise de dados</h4><p className="text-[0.82rem] text-[var(--color-white-dim)] leading-[1.7]">Dashboards que cruzam informações e geram insights acionáveis. Decisões baseadas em dados.</p></div>
            <div className="ai-item reveal reveal-d3 p-8 border border-[var(--color-border)] bg-[var(--color-bg)] relative overflow-hidden transition-all duration-400"><span className="ai-icon text-[1.5rem] mb-[1.2rem] block">◎</span><h4 className="font-display text-[1.05rem] font-bold tracking-[-0.01em] mb-[0.5rem]">Automação de processos</h4><p className="text-[0.82rem] text-[var(--color-white-dim)] leading-[1.7]">Fluxos inteiros automatizados: da captação de leads até propostas e pós-venda.</p></div>
          </div>
        </div>
      </section>



      <section className="process-section py-[8rem] relative z-[2]" id="processo">
        <div className="container max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="s-tag reveal font-mono text-[0.6rem] tracking-[0.25em] uppercase text-[var(--color-cyan)] mb-[1.2rem] flex items-center gap-4">// Processo</div>
          <h2 className="s-title reveal font-display text-[clamp(1.5rem,6vw,3.5rem)] font-extrabold tracking-[-0.04em] leading-none uppercase mb-[1.2rem]">Como trabalhamos<span className="dot">.</span></h2>
          <p className="s-desc reveal text-[0.95rem] text-[var(--color-white-dim)] leading-[1.8] max-w-[520px] mb-[4rem]">Metodologia estruturada. Entregas com qualidade e alinhamento total com o negócio.</p>
          <div className="process-timeline grid grid-cols-1 md:grid-cols-4 gap-0 border-l md:border-l-0 md:border-t border-[var(--color-border)] ml-4 md:ml-0">
            <div className="proc-step reveal py-8 pl-8 md:p-[2rem_1.5rem] relative border-b md:border-b-0 md:border-r border-[var(--color-border)]"><div className="proc-step-num font-mono text-[0.6rem] text-[var(--color-white-muted)] tracking-[0.15em] uppercase mb-[0.8rem]">Fase 01</div><h4 className="font-display text-[1.2rem] font-bold tracking-[-0.02em] mb-[0.5rem]">Diagnóstico</h4><p className="text-[0.85rem] text-[var(--color-white-dim)] leading-[1.7]">Entendemos o negócio, os gargalos e onde a tecnologia gera mais impacto.</p></div>
            <div className="proc-step reveal reveal-d1 py-8 pl-8 md:p-[2rem_1.5rem] relative border-b md:border-b-0 md:border-r border-[var(--color-border)]"><div className="proc-step-num font-mono text-[0.6rem] text-[var(--color-white-muted)] tracking-[0.15em] uppercase mb-[0.8rem]">Fase 02</div><h4 className="font-display text-[1.2rem] font-bold tracking-[-0.02em] mb-[0.5rem]">Estratégia</h4><p className="text-[0.85rem] text-[var(--color-white-dim)] leading-[1.7]">Roadmap de soluções com prioridades, cronograma e métricas de sucesso.</p></div>
            <div className="proc-step reveal reveal-d2 py-8 pl-8 md:p-[2rem_1.5rem] relative border-b md:border-b-0 md:border-r border-[var(--color-border)]"><div className="proc-step-num font-mono text-[0.6rem] text-[var(--color-white-muted)] tracking-[0.15em] uppercase mb-[0.8rem]">Fase 03</div><h4 className="font-display text-[1.2rem] font-bold tracking-[-0.02em] mb-[0.5rem]">Desenvolvimento</h4><p className="text-[0.85rem] text-[var(--color-white-dim)] leading-[1.7]">Entregas parciais, validação contínua, ajustes rápidos e comunicação constante.</p></div>
            <div className="proc-step reveal reveal-d3 py-8 pl-8 md:p-[2rem_1.5rem] relative"><div className="proc-step-num font-mono text-[0.6rem] text-[var(--color-white-muted)] tracking-[0.15em] uppercase mb-[0.8rem]">Fase 04</div><h4 className="font-display text-[1.2rem] font-bold tracking-[-0.02em] mb-[0.5rem]">Entrega & evolução</h4><p className="text-[0.85rem] text-[var(--color-white-dim)] leading-[1.7]">Deploy, acompanhamento de resultados e evolução contínua do sistema.</p></div>
          </div>
        </div>
      </section>

      <section className="cta-section py-[8rem] text-center relative z-[2]" id="contato">
        <div className="container max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="cta-inner reveal relative py-[5rem] px-4 md:px-8 border border-[var(--color-border)] overflow-hidden">
            <div className="s-tag justify-center font-mono text-[0.6rem] tracking-[0.25em] uppercase text-[var(--color-cyan)] mb-[1.2rem] flex items-center gap-4">// Próximo passo</div>
            <h2 className="font-display text-[clamp(1.5rem,6vw,3.5rem)] font-extrabold tracking-[-0.04em] uppercase mb-[1rem] relative">Vamos construir<br/><span className="gradient-text">algo juntos?</span></h2>
            <p className="text-[0.95rem] text-[var(--color-white-dim)] leading-[1.8] max-w-[480px] mx-auto mb-[2.5rem] relative">Se tecnologia é o que falta para o seu negócio escalar, a Dorion é o parceiro certo.</p>
            <a href="https://wa.me/5534997701990?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20quero%20saber%20mais." target="_blank" rel="noopener noreferrer" className="btn-glow inline-flex items-center gap-[0.8rem] px-[2.2rem] py-[1rem] bg-[var(--color-blue)] text-[var(--color-white)] border-none font-mono text-[0.75rem] tracking-[0.1em] uppercase no-underline cursor-none relative overflow-hidden transition-all duration-400">Iniciar conversa <span className="arrow">→</span></a>
          </div>
        </div>
      </section>

      <footer className="relative z-[2] pt-[4rem] px-4 md:px-8 pb-8 border-t border-[var(--color-border)]">
        <div className="footer-inner max-w-[1200px] mx-auto flex flex-col gap-8">
          <div className="footer-top flex flex-col md:flex-row gap-6 md:justify-between">
            <div>
              <div className="footer-brand font-display text-[1.5rem] font-extrabold tracking-[-0.04em] uppercase">DORION<span className="dot">.</span></div>
              <p className="footer-desc text-[0.82rem] text-[var(--color-white-muted)] leading-[1.7] max-w-[340px]">Tecnologia, inteligência artificial e soluções digitais para negócios que querem crescer.</p>
            </div>
            <div className="flex gap-4 items-center">
              <a href="https://www.instagram.com/dorival.ia/" target="_blank" rel="noopener noreferrer" className="text-[var(--color-white-muted)] hover:text-[var(--color-cyan)] transition-colors">
                <Instagram size={24} />
              </a>
              <a href="https://www.linkedin.com/in/dorival-neto-6a600828a/" target="_blank" rel="noopener noreferrer" className="text-[var(--color-white-muted)] hover:text-[var(--color-cyan)] transition-colors">
                <Linkedin size={24} />
              </a>
            </div>
          </div>
          <div className="footer-divider h-[1px] bg-[var(--color-border)]"></div>
          <div className="footer-bottom flex flex-col md:flex-row gap-[0.8rem] items-start md:items-center md:justify-between">
            <span className="footer-copy font-mono text-[0.6rem] text-[var(--color-white-muted)] tracking-[0.08em]">&copy; 2026 DORION. TODOS OS DIREITOS RESERVADOS.</span>
            <span className="footer-copy font-mono text-[0.6rem] text-[var(--color-white-muted)] tracking-[0.08em]">BRASIL, MG</span>
          </div>
        </div>
      </footer>
    </>
  );
}

