import { ArrowRight } from 'lucide-react';
import { HeroVideo } from './HeroVideo';
import { GlassCard } from './GlassCard';
import { Navbar } from './Navbar';

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: '#070b0a' }}
      aria-label="Hero section"
    >
      {/* Background video + overlays */}
      <HeroVideo />

      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <div className="relative z-10 flex flex-col justify-center flex-1 px-6 md:px-12 lg:px-20 pt-24 pb-16">
        {/* Glass card — floated above headline */}
        <div className="-translate-y-[50px] mb-0">
          <GlassCard />
        </div>

        {/* Eyebrow */}
        <p
          className="mb-4"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: 11,
            letterSpacing: '0.12em',
            color: '#5ed29c',
            textTransform: 'uppercase',
          }}
        >
          Career-Ready Curriculum
        </p>

        {/* Main headline */}
        <h1
          className="mb-6"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(40px, 6vw, 72px)',
            letterSpacing: '-0.03em',
            lineHeight: 1.0,
            textTransform: 'uppercase',
            color: '#fff',
            maxWidth: 820,
          }}
        >
          LAUNCH YOUR CODING CAREER
          <span style={{ color: '#5ed29c' }}>.</span>
        </h1>

        {/* Description */}
        <p
          className="mb-10"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            color: 'rgba(255,255,255,0.70)',
            maxWidth: 512,
            lineHeight: 1.75,
          }}
        >
          Master in-demand coding skills through project-based learning designed
          by senior engineers. From zero to job-ready — on your schedule.
        </p>

        {/* CTA */}
        <div>
          <button className="cta-btn" id="hero-cta-btn" aria-label="Get started with CodeNest">
            Get Started
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Bottom scroll hint */}
      <div
        className="relative z-10 flex justify-center pb-8"
        aria-hidden="true"
      >
        <div
          className="flex flex-col items-center gap-2 opacity-40"
          style={{ fontSize: 10, letterSpacing: '0.15em', color: '#fff', fontFamily: "'Inter', sans-serif" }}
        >
          <div
            className="w-px h-10 animate-bounce"
            style={{ background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.6))' }}
          />
          SCROLL
        </div>
      </div>
    </section>
  );
};
