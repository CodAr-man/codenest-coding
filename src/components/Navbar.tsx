import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = ['PROJECTS', 'BLOG', 'ABOUT', 'RESUME'] as const;

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6">
        {/* Logo */}
        <a href="/" aria-label="CodeNest home" className="flex-shrink-0">
          <svg
            width="140"
            height="32"
            viewBox="0 0 140 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Bracket icon */}
            <path
              d="M8 6L2 16L8 26"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20 6L26 16L20 26"
              stroke="#5ed29c"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Text */}
            <text
              x="34"
              y="22"
              fontFamily="Inter, sans-serif"
              fontWeight="800"
              fontSize="17"
              fill="white"
              letterSpacing="-0.5"
            >
              CodeNest
            </text>
          </svg>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="nav-link text-white/70"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                fontWeight: 500,
                letterSpacing: '0.03em',
                textDecoration: 'none',
              }}
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-2 rounded-lg transition-colors hover:bg-white/10"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
          id="hamburger-btn"
        >
          <Menu size={24} />
        </button>
      </header>

      {/* Mobile full-screen overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[100] flex flex-col"
          style={{ background: 'rgba(7,11,10,0.97)', backdropFilter: 'blur(12px)' }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {/* Close */}
          <div className="flex justify-end px-6 py-6">
            <button
              className="text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              id="mobile-close-btn"
            >
              <X size={28} />
            </button>
          </div>

          {/* Links */}
          <nav
            className="flex flex-col items-center justify-center flex-1 gap-10"
            aria-label="Mobile navigation links"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-white/80 hover:text-[#5ed29c] transition-colors"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textDecoration: 'none',
                }}
                onClick={() => setMobileOpen(false)}
              >
                {link}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};
