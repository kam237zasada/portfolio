import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { useSocials } from '../hooks/useSocials';

export default function Contact() {
  const socialLinks = useSocials();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      const res = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error('Failed to send');

      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const inputStyle = {
    width: '100%',
    background: 'var(--bg-primary)',
    border: '1px solid rgba(148, 163, 184, 0.15)',
    borderRadius: '12px',
    padding: '0.85rem 1rem',
    color: 'var(--text-primary)',
    fontSize: '0.95rem',
    transition: 'border-color 0.2s',
  };

  return (
    <section style={{ padding: '7rem 1.5rem 5rem', maxWidth: '1200px', margin: '0 auto' }}>
      <SectionTitle
        title="Get in Touch"
        subtitle="Have a question or want to work together? Drop me a message."
        align="center"
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '3rem',
          marginTop: '1rem',
        }}
      >
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label
                htmlFor="name"
                style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                }}
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                style={inputStyle}
                onFocus={(e) => {
                  (e.target as HTMLElement).style.borderColor = 'var(--accent)';
                }}
                onBlur={(e) => {
                  (e.target as HTMLElement).style.borderColor = 'rgba(148, 163, 184, 0.15)';
                }}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                }}
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
                style={inputStyle}
                onFocus={(e) => {
                  (e.target as HTMLElement).style.borderColor = 'var(--accent)';
                }}
                onBlur={(e) => {
                  (e.target as HTMLElement).style.borderColor = 'rgba(148, 163, 184, 0.15)';
                }}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                }}
              >
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project or question..."
                style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
                onFocus={(e) => {
                  (e.target as HTMLElement).style.borderColor = 'var(--accent)';
                }}
                onBlur={(e) => {
                  (e.target as HTMLElement).style.borderColor = 'rgba(148, 163, 184, 0.15)';
                }}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                background: status === 'sent' ? '#22c55e' : 'var(--accent)',
                color: '#fff',
                padding: '0.85rem 2rem',
                borderRadius: '12px',
                fontSize: '1rem',
                fontWeight: 600,
                transition: 'background 0.2s, transform 0.2s',
                opacity: status === 'sending' ? 0.7 : 1,
              }}
              onMouseEnter={(e) => {
                if (status === 'idle')
                  (e.currentTarget as HTMLElement).style.background = 'var(--accent-hover)';
              }}
              onMouseLeave={(e) => {
                if (status === 'idle')
                  (e.currentTarget as HTMLElement).style.background = 'var(--accent)';
              }}
            >
              {status === 'sending' ? (
                'Sending...'
              ) : status === 'sent' ? (
                'Message Sent!'
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </button>

            {status === 'error' && (
              <p style={{ color: '#ef4444', fontSize: '0.9rem', textAlign: 'center' }}>
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </motion.div>

        {/* Info & Social */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
        >
          {/* Location */}
          <div
            style={{
              background: 'var(--bg-card)',
              borderRadius: '16px',
              padding: '2rem',
              border: '1px solid rgba(148, 163, 184, 0.1)',
            }}
          >
            <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1.25rem' }}>
              Location & Availability
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: 'rgba(59, 130, 246, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MapPin size={18} color="var(--accent)" />
                </div>
                <div>
                  <p style={{ fontWeight: 500, fontSize: '0.95rem' }}>Wrocław, Poland</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    Open to remote work worldwide
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: 'rgba(59, 130, 246, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Phone size={18} color="var(--accent)" />
                </div>
                <div>
                  <p style={{ fontWeight: 500, fontSize: '0.95rem' }}>Available for freelance</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    Typically responds within 24 hours
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div
            style={{
              background: 'var(--bg-card)',
              borderRadius: '16px',
              padding: '2rem',
              border: '1px solid rgba(148, 163, 184, 0.1)',
            }}
          >
            <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1.25rem' }}>
              Connect with Me
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '0.85rem 1rem',
                    borderRadius: '12px',
                    background: 'rgba(148, 163, 184, 0.05)',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(59, 130, 246, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(148, 163, 184, 0.05)';
                  }}
                >
                  <link.icon size={20} color="var(--accent)" />
                  <div>
                    <p style={{ fontWeight: 500, fontSize: '0.95rem' }}>{link.label}</p>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      {link.handle}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div
            style={{
              background:
                'linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(99, 102, 241, 0.08) 100%)',
              borderRadius: '16px',
              padding: '2.5rem',
              border: '1px solid rgba(148, 163, 184, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              minHeight: '160px',
            }}
          >
            <MapPin size={32} color="var(--accent)" style={{ opacity: 0.6 }} />
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', textAlign: 'center' }}>
              Wrocław, Poland
            </p>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.8rem',
                opacity: 0.6,
                textAlign: 'center',
              }}
            >
              CET / UTC+1 Timezone
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
