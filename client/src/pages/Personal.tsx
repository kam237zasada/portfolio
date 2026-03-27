import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';

const { Coffee, Plane, Music, Image, Loader2 } = LucideIcons;

function getIcon(name: string): LucideIcon {
  const icon = (LucideIcons as Record<string, unknown>)[name];
  console.log(typeof icon);
  if (icon && typeof icon === 'object') return icon as LucideIcon;
  return LucideIcons.HelpCircle;
}

interface Hobby {
  icon: string;
  title: string;
  description: string;
}

interface FunFact {
  emoji: string;
  fact: string;
}

interface GalleryItem {
  label: string;
  color: string;
  image: string;
}

interface PersonalData {
  hobbies: Hobby[];
  funFacts: FunFact[];
  gallery: GalleryItem[];
  tagline: string;
}

export default function Personal() {
  const [data, setData] = useState<PersonalData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/portfolio/personal`)
      .then((res) => res.json())
      .then((d) => setData(d))
      .catch((err) => console.error('Failed to load personal data:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section
        style={{
          padding: '7rem 1.5rem 5rem',
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '60vh',
        }}
      >
        <Loader2
          size={40}
          color="var(--accent)"
          style={{ animation: 'spin 1s linear infinite' }}
        />
      </section>
    );
  }

  if (!data) {
    return (
      <section style={{ padding: '7rem 1.5rem 5rem', maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Failed to load personal data.</p>
      </section>
    );
  }

  return (
    <section style={{ padding: '7rem 1.5rem 5rem', maxWidth: '1200px', margin: '0 auto' }}>
      <SectionTitle
        title="Beyond the Code"
        subtitle="Get to know the person behind the keyboard. Life is more than just programming."
      />

      {/* Hobbies & Interests */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
          marginBottom: '5rem',
        }}
      >
        {data.hobbies.map((hobby, i) => {
          const IconComponent = getIcon(hobby.icon);
          return (
            <Card key={hobby.title} delay={i * 0.1}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  background: 'rgba(59, 130, 246, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem',
                }}
              >
                <IconComponent size={22} color="var(--accent)" />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                {hobby.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{hobby.description}</p>
            </Card>
          );
        })}
      </div>

      {/* Photo Gallery */}
      <SectionTitle title="Photo Gallery" subtitle="A few snapshots from my adventures." />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '5rem',
        }}
      >
        {data.gallery.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            whileHover={{ scale: 1.05 }}
            style={{
              aspectRatio: '1',
              background: item.color,
              borderRadius: '16px',
              overflow: 'hidden',
              position: 'relative',
              border: '1px solid rgba(148, 163, 184, 0.08)',
              cursor: 'pointer',
              transition: 'border-color 0.3s',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(148, 163, 184, 0.08)';
            }}
          >
            {item.image ? (
              <>
                <img
                  src={item.image}
                  alt={item.label}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '0.75rem',
                    background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.7))',
                  }}
                >
                  <span
                    style={{
                      color: '#fff',
                      fontSize: '0.85rem',
                      fontWeight: 500,
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              </>
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                }}
              >
                <Image size={32} color="var(--text-secondary)" style={{ opacity: 0.5 }} />
                <span
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                  }}
                >
                  {item.label}
                </span>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Fun Facts */}
      <SectionTitle title="Fun Facts" subtitle="Some random things about me." />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1rem',
        }}
      >
        {data.funFacts.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              background: 'var(--bg-card)',
              borderRadius: '12px',
              padding: '1.25rem 1.5rem',
              border: '1px solid rgba(148, 163, 184, 0.1)',
            }}
          >
            <span style={{ fontSize: '1.75rem' }}>{item.emoji}</span>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{item.fact}</p>
          </motion.div>
        ))}
      </div>

      {/* Interests tagline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{
          textAlign: 'center',
          marginTop: '4rem',
          padding: '2.5rem',
          background: 'rgba(59, 130, 246, 0.05)',
          borderRadius: '20px',
          border: '1px solid rgba(59, 130, 246, 0.1)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <Coffee size={24} color="var(--accent)" />
          <Plane size={24} color="var(--accent)" />
          <Music size={24} color="var(--accent)" />
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto' }}>
          {data.tagline}
        </p>
      </motion.div>
    </section>
  );
}
