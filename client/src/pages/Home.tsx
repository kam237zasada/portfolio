import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, Mic, Compass } from 'lucide-react';
import Card from '../components/Card';

interface HomeProps {
  onChatOpen: () => void;
}

const features = [
  {
    icon: MessageCircle,
    title: 'AI Chat',
    description:
      'Have a real-time conversation with my AI assistant. Ask about my skills, experience, or anything else.',
  },
  {
    icon: Mic,
    title: 'Voice Conversation',
    description:
      'Prefer talking? Use voice input to have a natural conversation with my AI about my background.',
  },
  {
    icon: Compass,
    title: 'Explore My Journey',
    description:
      'Browse through my career timeline, projects, skills, and personal interests at your own pace.',
  },
];

function useTypingEffect(text: string, speed = 80) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return { displayed, done };
}

export default function Home({ onChatOpen }: HomeProps) {
  const { displayed, done } = useTypingEffect("Hi, I'm Kamil", 90);

  return (
    <>
      {/* Hero Section */}
      <section
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          padding: '6rem 1.5rem 4rem',
        }}
      >
        {/* Animated gradient background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(59,130,246,0.15) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, rgba(59,130,246,0.08) 0%, transparent 60%)',
            zIndex: 0,
          }}
        />
        {/* Floating orbs */}
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />

        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '800px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                marginBottom: '1rem',
                minHeight: '1.2em',
              }}
            >
              {displayed}
              <span
                style={{
                  display: 'inline-block',
                  width: '3px',
                  height: '0.9em',
                  background: 'var(--accent)',
                  marginLeft: '4px',
                  verticalAlign: 'baseline',
                  animation: done ? 'blink 1s infinite' : 'none',
                }}
              />
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
              color: 'var(--accent)',
              fontWeight: 600,
              marginBottom: '1.5rem',
            }}
          >
            Web Developer & Creative Problem Solver
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={{
              color: 'var(--text-secondary)',
              fontSize: '1.1rem',
              maxWidth: '600px',
              margin: '0 auto 2.5rem',
              lineHeight: 1.7,
            }}
          >
            I build modern web applications with a focus on clean code, great user experience, and
            scalable architecture. Feel free to chat with my AI assistant to learn more about me.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <button
              onClick={onChatOpen}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'var(--accent)',
                color: '#fff',
                padding: '0.85rem 2rem',
                borderRadius: '12px',
                fontSize: '1rem',
                fontWeight: 600,
                transition: 'background 0.2s, transform 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'var(--accent-hover)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'var(--accent)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              }}
            >
              <MessageCircle size={18} />
              Chat with my AI
            </button>
            <Link
              to="/career"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'transparent',
                color: 'var(--text-primary)',
                padding: '0.85rem 2rem',
                borderRadius: '12px',
                fontSize: '1rem',
                fontWeight: 600,
                border: '1px solid rgba(148, 163, 184, 0.3)',
                transition: 'border-color 0.2s, transform 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(148, 163, 184, 0.3)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              }}
            >
              View My Work
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section
        style={{
          padding: '5rem 1.5rem',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.75rem' }}>
            Discover More About Me
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto' }}>
            Explore my portfolio through interactive AI-powered conversations or browse at your own pace.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {features.map((feature, i) => (
            <Card key={feature.title} delay={i * 0.15}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  background: 'rgba(59, 130, 246, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem',
                }}
              >
                <feature.icon size={24} color="var(--accent)" />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem' }}>
                {feature.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.4;
          pointer-events: none;
        }
        .orb-1 {
          width: 400px;
          height: 400px;
          background: rgba(59, 130, 246, 0.15);
          top: -100px;
          left: -100px;
          animation: float1 8s ease-in-out infinite;
        }
        .orb-2 {
          width: 300px;
          height: 300px;
          background: rgba(99, 102, 241, 0.12);
          bottom: -50px;
          right: -50px;
          animation: float2 10s ease-in-out infinite;
        }
        .orb-3 {
          width: 200px;
          height: 200px;
          background: rgba(59, 130, 246, 0.1);
          top: 40%;
          right: 20%;
          animation: float3 12s ease-in-out infinite;
        }
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(40px, 30px); }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-30px, -40px); }
        }
        @keyframes float3 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, -20px); }
        }
      `}</style>
    </>
  );
}
