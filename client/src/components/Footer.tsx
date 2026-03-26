import { Bot } from 'lucide-react';
import { useSocials } from '../hooks/useSocials';

export default function Footer() {
  const socialLinks = useSocials();
  return (
    <footer
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid rgba(148, 163, 184, 0.1)',
        padding: '2.5rem 1.5rem',
        marginTop: 'auto',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
        }}
      >
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} Kamil. All rights reserved.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              style={{
                color: 'var(--text-secondary)',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
              }}
            >
              <link.icon size={20} />
            </a>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--text-secondary)',
            fontSize: '0.85rem',
            background: 'rgba(59, 130, 246, 0.1)',
            padding: '0.4rem 0.9rem',
            borderRadius: '9999px',
            border: '1px solid rgba(59, 130, 246, 0.2)',
          }}
        >
          <Bot size={14} />
          Powered by AI
        </div>
      </div>
    </footer>
  );
}
