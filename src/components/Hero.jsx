import React, { useEffect, useRef, useState } from 'react';
import { HiDownload, HiArrowNarrowRight, HiX } from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-scroll';
import photo from '../assets/darshan.webp';
import fullPhoto from '../assets/darshan-full.webp';

// Blocks stacked on the grid: [column from centre, row above the baseline, style]. Listed bottom-up so they drop in stacking order.
const BLOCKS = [
  [-7, -1, 'solid'], [-6, -1, 'hatch'], [-6, -2, 'solid'], [-6, -3, 'ink'],
  [6, -1, 'hatch'], [7, -1, 'solid'], [6, -2, 'solid'],
];

const Hero = () => {
  const gridRef = useRef(null);
  const baselineRef = useRef(null);
  const photoRef = useRef(null);
  // Grid and blocks stay hidden until the web font is in and the grid is aligned, so nothing jumps after load.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const section = gridRef.current.parentElement;
    const align = () => {
      // Layout offsets ignore the heading's slide-in transform, so this is right on the first try.
      let y = 0;
      for (let el = baselineRef.current; el && el !== section; el = el.offsetParent) y += el.offsetTop;
      gridRef.current.style.backgroundPosition = `center ${y}px`;
      section.style.setProperty('--ground', `${y}px`);
    };
    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      align();
      setReady(true);
    };
    // Inter loads asynchronously; wait for it, with a fallback so a slow font never hides the grid for long.
    const fontIn = () => document.fonts?.check('500 72px Inter');
    if (!document.fonts || fontIn()) reveal();
    const onFonts = () => (fontIn() ? reveal() : align());
    document.fonts?.addEventListener('loadingdone', onFonts);
    const fallback = setTimeout(reveal, 1500);
    window.addEventListener('resize', align);
    return () => {
      clearTimeout(fallback);
      document.fonts?.removeEventListener('loadingdone', onFonts);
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
        className={`absolute inset-0 pointer-events-none -z-10 transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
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
        {ready && BLOCKS.map(([col, row, kind], i) => (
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

      {/* Native dialog gives Esc to close and focus handling; a click anywhere also closes it */}
      <dialog
        ref={photoRef}
        onClick={() => photoRef.current.close()}
        className="m-auto bg-transparent rounded-lg backdrop:bg-black/80 backdrop:backdrop-blur-sm"
        aria-label="Photo of Darshan Rahate"
      >
        <form method="dialog">
          <button className="relative block rounded-lg cursor-pointer" aria-label="Close photo">
            <span className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white" aria-hidden><HiX size={20} /></span>
            <img src={fullPhoto} alt="Darshan Rahate" width="900" height="1200" loading="lazy" className="w-auto h-auto max-w-[90vw] max-h-[85vh] rounded-lg" />
          </button>
        </form>
      </dialog>

      <div className="container flex flex-col items-center text-center">
        <button type="button" onClick={() => photoRef.current.showModal()} className="inline-flex items-center gap-3 pl-1.5 pr-4 py-1.5 mb-6 rounded-full frosted cursor-pointer" aria-label="Hi, I'm Darshan. Enlarge photo">
          <img src={photo} alt="" width="40" height="40" className="w-10 h-10 rounded-full object-cover" />
          <span className="text-sm text-text-primary font-medium">Hi, I'm Darshan</span>
        </button>

        <h1 className="text-[length:min(9.5vw,3rem)] md:text-7xl font-medium mb-8 leading-[1.05] tracking-[-0.035em] slide-in">
          From Messy Data <br />
          <span className="gradient-text">to Working AI</span>
          <span ref={baselineRef} className="inline-block w-0 h-0" aria-hidden />
        </h1>

        <p className="text-lg md:text-xl text-text-muted mb-12 max-w-2xl leading-relaxed slide-in" style={{ animationDelay: '0.1s' }}>
          I'm on an AI engineering team at TCS, building LLM applications with Python on Azure, AWS and GCP.
          Before that, six years of freelance web scraping and automation for clients in 21 countries.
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
