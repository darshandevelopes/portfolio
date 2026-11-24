import React, { useLayoutEffect, useRef } from 'react';
import { HiDownload, HiArrowNarrowRight } from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-scroll';

// Blocks stacked on the grid: [column from centre, row above the baseline, style]. Listed bottom-up so they drop in stacking order.
const BLOCKS = [
  [-7, -1, 'solid'], [-6, -1, 'hatch'], [-6, -2, 'solid'], [-6, -3, 'ink'],
  [6, -1, 'hatch'], [7, -1, 'solid'], [6, -2, 'solid'],
];

const Hero = () => {
  const gridRef = useRef(null);
  const baselineRef = useRef(null);

  // Shift the grid so one horizontal line sits on the "Backend Systems" baseline.
  useLayoutEffect(() => {
    const align = () => {
      // the empty inline-block's bottom edge is the text baseline
      const y = baselineRef.current.getBoundingClientRect().bottom - gridRef.current.getBoundingClientRect().top;
      gridRef.current.style.backgroundPosition = `center ${y}px`;
      gridRef.current.parentElement.style.setProperty('--ground', `${y}px`);
    };
    const section = gridRef.current.parentElement;
    align();
    document.fonts?.ready.then(align);
    // re-align once the heading's slide-in transform finishes
    section.addEventListener('animationend', align);
    window.addEventListener('resize', align);
    return () => {
      section.removeEventListener('animationend', align);
      window.removeEventListener('resize', align);
    };
  }, []);

  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden relative">
      {/* Soft purple glow, dark theme only (transparent in light) */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] max-w-full h-[350px] bg-(--hero-glow) blur-[110px] rounded-full pointer-events-none -z-10" aria-hidden />

      {/* Langfuse-style grid, faded out toward the edges */}
      <div
        ref={gridRef}
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          backgroundImage:
            'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 60% 55% at 50% 45%, #000 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 60% 55% at 50% 45%, #000 30%, transparent 100%)',
        }}
        aria-hidden
      />

      {/* Building blocks resting on the baseline line; too crowded next to the heading below lg */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none -z-10" aria-hidden>
        {BLOCKS.map(([col, row, kind], i) => (
          <div
            key={i}
            className={`hero-block hero-block-${kind}`}
            style={{
              left: `calc(50% - 32px + ${col * 64}px)`,
              top: `calc(var(--ground, 50%) + ${row * 64}px)`,
              animationDelay: `${0.3 + i * 0.12}s`,
            }}
          />
        ))}
      </div>

      <div className="container flex flex-col items-center text-center">
        <div className="inline-block px-3 py-1 mb-6 rounded-md bg-bg-card border border-border">
          <span className="font-mono text-xs uppercase tracking-wider text-text-muted">Software Engineer • Backend Specialist</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-medium mb-8 leading-[1.05] tracking-[-0.035em] slide-in">
          Building Better <br />
          <span className="gradient-text">Backend Systems</span>
          <span ref={baselineRef} className="inline-block w-0 h-0" aria-hidden />
        </h1>

        <p className="text-lg md:text-xl text-text-muted mb-12 max-w-2xl leading-relaxed slide-in" style={{ animationDelay: '0.1s' }}>
          I'm a Software Engineer at TCS specializing in building scalable APIs, 
          robust cloud services, and intelligent automation that solve real-world engineering challenges.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 mb-20 slide-in" style={{ animationDelay: '0.2s' }}>
          <Link to="projects" smooth={true} offset={-70} href="#projects" className="btn btn-primary px-10 py-4 text-base">
            Explore My Work <HiArrowNarrowRight className="ml-2" />
          </Link>
          <a
            href="mailto:darshan.rahate.engr@gmail.com?subject=Resume%20request"
            className="btn btn-outline px-10 py-4 text-base"
          >
            Request Resume <HiDownload className="ml-2" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
