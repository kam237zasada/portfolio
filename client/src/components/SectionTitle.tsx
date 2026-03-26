import { CSSProperties } from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

const styles: Record<string, CSSProperties> = {
  wrapper: {
    marginBottom: '3rem',
  },
  title: {
    fontSize: '2.25rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: '0.5rem',
  },
  accent: {
    display: 'block',
    width: '60px',
    height: '4px',
    background: 'var(--accent)',
    borderRadius: '2px',
    marginTop: '0.75rem',
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '1.1rem',
    marginTop: '0.75rem',
    maxWidth: '600px',
  },
};

export default function SectionTitle({ title, subtitle, align = 'left' }: SectionTitleProps) {
  const alignment = align === 'center' ? 'center' : 'flex-start';
  return (
    <div style={{ ...styles.wrapper, display: 'flex', flexDirection: 'column', alignItems: alignment }}>
      <h2 style={{ ...styles.title, textAlign: align }}>{title}</h2>
      <span style={{ ...styles.accent, ...(align === 'center' ? { margin: '0.75rem auto 0' } : {}) }} />
      {subtitle && (
        <p style={{ ...styles.subtitle, textAlign: align, ...(align === 'center' ? { margin: '0.75rem auto 0' } : {}) }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
