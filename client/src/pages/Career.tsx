import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ExternalLink, FolderGit2, GraduationCap, Loader2, Users } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';

interface Experience {
  role: string;
  company: string;
  period: string;
  highlights: string[];
  tech: string[];
}

interface Education {
  degree: string;
  school: string;
  period: string;
  description: string;
}

interface Skills {
  frontend: string[];
  backend: string[];
  tools: string[];
}

interface Mentoring {
  title: string;
  organization: string;
  period: string;
  description: string;
}

interface Project {
  name: string;
  github: string;
  description: string;
}

interface CareerData {
  experience: Experience[];
  skills: Skills;
  education: Education[];
  mentoring: Mentoring[];
  projects: Project[];
}

const skillCategoryLabels: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  tools: 'Tools & DevOps',
};

export default function Career() {
  const [data, setData] = useState<CareerData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/portfolio/career`)
      .then((res) => res.json())
      .then((d) => setData(d))
      .catch((err) => console.error('Failed to load career data:', err))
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
        <p style={{ color: 'var(--text-secondary)' }}>Failed to load career data.</p>
      </section>
    );
  }

  const skillCategories = Object.entries(data.skills).map(([key, skills]) => ({
    title: skillCategoryLabels[key] || key,
    skills,
  }));

  return (
    <section style={{ padding: '7rem 1.5rem 5rem', maxWidth: '1200px', margin: '0 auto' }}>
      <SectionTitle
        title="Career & Experience"
        subtitle="A timeline of my professional journey in software development."
      />

      {/* Timeline */}
      <div style={{ position: 'relative', marginBottom: '5rem' }}>
        {/* Vertical line */}
        <div
          style={{
            position: 'absolute',
            left: '20px',
            top: '8px',
            bottom: '8px',
            width: '2px',
            background: 'rgba(59, 130, 246, 0.2)',
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {data.experience.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ display: 'flex', gap: '2rem', paddingLeft: '0' }}
            >
              {/* Dot */}
              <div
                style={{
                  position: 'relative',
                  flexShrink: 0,
                  width: '42px',
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: 'var(--bg-primary)',
                    border: '2px solid var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1,
                  }}
                >
                  <Briefcase size={18} color="var(--accent)" />
                </div>
              </div>

              {/* Content */}
              <div
                style={{
                  flex: 1,
                  background: 'var(--bg-card)',
                  borderRadius: '16px',
                  padding: '1.75rem',
                  border: '1px solid rgba(148, 163, 184, 0.1)',
                  transition: 'border-color 0.3s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(148, 163, 184, 0.1)';
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    marginBottom: '0.75rem',
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>{job.role}</h3>
                    <p style={{ color: 'var(--accent)', fontSize: '0.95rem', fontWeight: 500 }}>
                      {job.company}
                    </p>
                  </div>
                  <span
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.85rem',
                      background: 'rgba(148, 163, 184, 0.1)',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '9999px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {job.period}
                  </span>
                </div>

                {/* Bullet points */}
                <ul
                  style={{
                    color: 'var(--text-secondary)',
                    lineHeight: 1.8,
                    marginBottom: '1rem',
                    fontSize: '0.95rem',
                    paddingLeft: '1.25rem',
                    listStyle: 'none',
                  }}
                >
                  {job.highlights.map((point, j) => (
                    <li
                      key={j}
                      style={{
                        position: 'relative',
                        paddingLeft: '0.5rem',
                        marginBottom: '0.35rem',
                      }}
                    >
                      <span
                        style={{
                          position: 'absolute',
                          left: '-1rem',
                          color: 'var(--accent)',
                          fontWeight: 700,
                        }}
                      >
                        &bull;
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {job.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        background: 'rgba(59, 130, 246, 0.1)',
                        color: 'var(--accent)',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.8rem',
                        fontWeight: 500,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <SectionTitle title="Skills & Technologies" subtitle="Technologies I work with on a daily basis." />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
          marginBottom: '5rem',
        }}
      >
        {skillCategories.map((cat, i) => (
          <Card key={cat.title} delay={i * 0.1}>
            <h3
              style={{
                fontSize: '1.1rem',
                fontWeight: 600,
                marginBottom: '1.25rem',
                color: 'var(--accent)',
              }}
            >
              {cat.title}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {cat.skills.map((skill: string) => (
                <span
                  key={skill}
                  style={{
                    background: 'rgba(148, 163, 184, 0.08)',
                    color: 'var(--text-primary)',
                    padding: '0.4rem 0.85rem',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                    transition: 'background 0.2s, border-color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(59, 130, 246, 0.15)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(148, 163, 184, 0.08)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(148, 163, 184, 0.1)';
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Education */}
      <SectionTitle title="Education" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '5rem' }}>
        {data.education.map((edu, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{
              display: 'flex',
              gap: '1.5rem',
              alignItems: 'flex-start',
              background: 'var(--bg-card)',
              borderRadius: '16px',
              padding: '1.75rem',
              border: '1px solid rgba(148, 163, 184, 0.1)',
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                background: 'rgba(59, 130, 246, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <GraduationCap size={22} color="var(--accent)" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                {edu.degree}
              </h3>
              <p style={{ color: 'var(--accent)', fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                {edu.school}
              </p>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.85rem',
                  marginBottom: '0.75rem',
                }}
              >
                {edu.period}
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                {edu.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mentoring */}
      <SectionTitle title="Mentoring" subtitle="Giving back to the community." />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {data.mentoring.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{
              display: 'flex',
              gap: '1.5rem',
              alignItems: 'flex-start',
              background: 'var(--bg-card)',
              borderRadius: '16px',
              padding: '1.75rem',
              border: '1px solid rgba(148, 163, 184, 0.1)',
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                background: 'rgba(59, 130, 246, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Users size={22} color="var(--accent)" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                {item.title}
              </h3>
              <p style={{ color: 'var(--accent)', fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                {item.organization}
              </p>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.85rem',
                  marginBottom: '0.75rem',
                }}
              >
                {item.period}
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Other Projects */}
      <SectionTitle title="Other Projects" subtitle="Side projects and open-source work." />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {data.projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{
              background: 'var(--bg-card)',
              borderRadius: '16px',
              padding: '1.75rem',
              border: '1px solid rgba(148, 163, 184, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              transition: 'border-color 0.3s',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(148, 163, 184, 0.1)';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <FolderGit2 size={20} color="var(--accent)" />
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{project.name}</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.95rem', flex: 1 }}>
              {project.description}
            </p>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--accent)',
                fontSize: '0.9rem',
                fontWeight: 500,
                textDecoration: 'none',
                marginTop: '0.25rem',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.textDecoration = 'underline';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.textDecoration = 'none';
              }}
            >
              <ExternalLink size={16} />
              View on GitHub
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
