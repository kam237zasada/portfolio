import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';

interface NavbarProps {
  onChatOpen: () => void;
}

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/career', label: 'Career' },
  { path: '/personal', label: 'Personal' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar({ onChatOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const navBg = scrolled || mobileOpen
    ? 'rgba(15, 23, 42, 0.95)'
    : 'transparent';

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: navBg,
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(148, 163, 184, 0.1)' : '1px solid transparent',
        transition: 'all 0.3s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '70px',
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            fontSize: '1.5rem',
            fontWeight: 800,
            color: 'var(--text-primary)',
            letterSpacing: '-0.5px',
          }}
        >
          K<span style={{ color: 'var(--accent)' }}>.</span>
        </Link>

        {/* Desktop Nav */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2rem',
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              style={{
                color: location.pathname === link.path ? 'var(--accent)' : 'var(--text-secondary)',
                fontWeight: 500,
                fontSize: '0.95rem',
                transition: 'color 0.2s',
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                if (location.pathname !== link.path) {
                  (e.target as HTMLElement).style.color = 'var(--text-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (location.pathname !== link.path) {
                  (e.target as HTMLElement).style.color = 'var(--text-secondary)';
                }
              }}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={onChatOpen}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'var(--accent)',
              color: '#fff',
              padding: '0.5rem 1.25rem',
              borderRadius: '9999px',
              fontSize: '0.9rem',
              fontWeight: 600,
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'var(--accent-hover)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'var(--accent)';
            }}
          >
            <MessageCircle size={16} />
            Chat with AI
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: 'none',
            background: 'transparent',
            color: 'var(--text-primary)',
            padding: '0.5rem',
          }}
          className="mobile-menu-btn"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        style={{
          display: mobileOpen ? 'flex' : 'none',
          flexDirection: 'column',
          padding: '1rem 1.5rem 1.5rem',
          gap: '1rem',
          background: 'rgba(15, 23, 42, 0.98)',
          borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
        }}
        className="mobile-nav"
      >
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            style={{
              color: location.pathname === link.path ? 'var(--accent)' : 'var(--text-secondary)',
              fontWeight: 500,
              fontSize: '1.1rem',
              padding: '0.5rem 0',
            }}
          >
            {link.label}
          </Link>
        ))}
        <button
          onClick={onChatOpen}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            background: 'var(--accent)',
            color: '#fff',
            padding: '0.75rem 1.25rem',
            borderRadius: '9999px',
            fontSize: '1rem',
            fontWeight: 600,
            marginTop: '0.5rem',
          }}
        >
          <MessageCircle size={16} />
          Chat with AI
        </button>
      </div>

      <style>{`
        .desktop-nav { display: flex !important; }
        .mobile-menu-btn { display: none !important; }
        .mobile-nav { display: ${mobileOpen ? 'flex' : 'none'} !important; }

        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .mobile-nav { display: ${mobileOpen ? 'flex' : 'none'} !important; }
        }
      `}</style>
    </nav>
  );
}
