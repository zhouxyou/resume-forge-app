import React from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Creative template - colorful left sidebar with avatar area and icon decorations.
 * Pro template - locked for free users.
 */
export default function Creative({ resume }) {
  const { t } = useTranslation();
  const { personalInfo, summary, experience, education, skills } = resume;

  const accentColor = '#e53e3e';

  return (
    <div
      style={{
        width: '100%',
        minHeight: '297mm',
        display: 'flex',
        fontFamily: "'Inter', 'Noto Sans SC', sans-serif",
        color: '#2d3748',
        backgroundColor: '#ffffff',
        boxSizing: 'border-box',
      }}
    >
      {/* Left Sidebar */}
      <div
        style={{
          width: '38%',
          backgroundColor: accentColor,
          color: '#ffffff',
          padding: '36px 24px',
          boxSizing: 'border-box',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '120px', height: '120px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.08)' }} />
        <div style={{ position: 'absolute', bottom: '60px', left: '-20px', width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.06)' }} />

        {/* Avatar area */}
        <div
          style={{
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.2)',
            border: '3px solid rgba(255,255,255,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px auto',
            fontSize: '36px',
          }}
        >
          {personalInfo.name ? personalInfo.name.charAt(0).toUpperCase() : '?'}
        </div>

        {/* Name & Title */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <h1 style={{ fontSize: '20px', fontWeight: '700', margin: '0 0 4px 0' }}>
            {personalInfo.name || 'Your Name'}
          </h1>
          {personalInfo.title && (
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)', fontWeight: '400' }}>
              {personalInfo.title}
            </div>
          )}
        </div>

        {/* Contact */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ display: 'inline-block', width: '14px', height: '14px', border: '1.5px solid rgba(255,255,255,0.5)', borderRadius: '50%', fontSize: '8px', lineHeight: '14px', textAlign: 'center' }}>@</span>
            Contact
          </h3>
          <div style={{ fontSize: '9.5px', lineHeight: '2' }}>
            {personalInfo.phone && <div>📞 {personalInfo.phone}</div>}
            {personalInfo.email && <div>✉ {personalInfo.email}</div>}
            {personalInfo.address && <div>📍 {personalInfo.address}</div>}
            {personalInfo.website && <div>🌐 {personalInfo.website}</div>}
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div>
            <h3 style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ display: 'inline-block', width: '14px', height: '14px', border: '1.5px solid rgba(255,255,255,0.5)', borderRadius: '2px', fontSize: '8px', lineHeight: '14px', textAlign: 'center' }}>★</span>
              {t('skills')}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {skills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    fontSize: '9px',
                    padding: '3px 10px',
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    borderRadius: '14px',
                    color: '#ffffff',
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Main */}
      <div style={{ width: '62%', padding: '36px 28px', boxSizing: 'border-box' }}>
        {/* Summary */}
        {summary && (
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: '700', color: accentColor, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ display: 'inline-block', width: '4px', height: '16px', backgroundColor: accentColor, borderRadius: '2px' }} />
              {t('summary')}
            </h2>
            <p style={{ fontSize: '10.5px', lineHeight: '1.7', color: '#4a5568', margin: 0 }}>{summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && experience.some((e) => e.company || e.position) && (
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: '700', color: accentColor, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ display: 'inline-block', width: '4px', height: '16px', backgroundColor: accentColor, borderRadius: '2px' }} />
              {t('experience')}
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: '14px', position: 'relative', paddingLeft: '16px' }}>
                <div style={{ position: 'absolute', left: '0', top: '6px', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: accentColor, opacity: 0.3 }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <strong style={{ fontSize: '11.5px', color: '#2d3748' }}>{exp.company}</strong>
                  <span style={{ fontSize: '9px', color: '#a0aec0' }}>{exp.startDate} - {exp.endDate || t('present')}</span>
                </div>
                {exp.position && <div style={{ fontSize: '10.5px', color: accentColor, fontWeight: '500' }}>{exp.position}</div>}
                {exp.description && <p style={{ fontSize: '10px', lineHeight: '1.5', color: '#4a5568', margin: '4px 0 0 0' }}>{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {education.length > 0 && education.some((e) => e.school || e.major) && (
          <div>
            <h2 style={{ fontSize: '13px', fontWeight: '700', color: accentColor, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ display: 'inline-block', width: '4px', height: '16px', backgroundColor: accentColor, borderRadius: '2px' }} />
              {t('education')}
            </h2>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: '10px', position: 'relative', paddingLeft: '16px' }}>
                <div style={{ position: 'absolute', left: '0', top: '6px', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: accentColor, opacity: 0.3 }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <strong style={{ fontSize: '11.5px', color: '#2d3748' }}>{edu.school}</strong>
                  <span style={{ fontSize: '9px', color: '#a0aec0' }}>{edu.startDate} - {edu.endDate || t('present')}</span>
                </div>
                {edu.major && <div style={{ fontSize: '10.5px', color: accentColor, fontWeight: '500' }}>{edu.major}</div>}
                {edu.description && <p style={{ fontSize: '10px', lineHeight: '1.5', color: '#4a5568', margin: '4px 0 0 0' }}>{edu.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
