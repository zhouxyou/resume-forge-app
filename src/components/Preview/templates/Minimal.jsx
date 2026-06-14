import React from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Minimal template - ultra-clean design with lots of white space.
 * Thin lines, light weights, maximum readability.
 */
export default function Minimal({ resume }) {
  const { t } = useTranslation();
  const { personalInfo, summary, experience, education, skills } = resume;

  return (
    <div
      style={{
        width: '100%',
        minHeight: '297mm',
        padding: '48px 52px',
        fontFamily: "'Inter', 'Noto Sans SC', sans-serif",
        color: '#2d3748',
        backgroundColor: '#ffffff',
        boxSizing: 'border-box',
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '300', color: '#1a202c', margin: '0 0 6px 0', letterSpacing: '2px' }}>
          {personalInfo.name || 'Your Name'}
        </h1>
        {personalInfo.title && (
          <div style={{ fontSize: '13px', color: '#a0aec0', fontWeight: '300', letterSpacing: '3px', textTransform: 'uppercase' }}>
            {personalInfo.title}
          </div>
        )}
        <div style={{ fontSize: '10px', color: '#a0aec0', marginTop: '12px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.address && <span>{personalInfo.address}</span>}
          {personalInfo.website && <span>{personalInfo.website}</span>}
        </div>
        <div style={{ width: '100%', height: '1px', backgroundColor: '#e2e8f0', marginTop: '20px' }} />
      </div>

      {/* Summary */}
      {summary && (
        <div style={{ marginBottom: '28px' }}>
          <p style={{ fontSize: '11px', lineHeight: '1.8', color: '#4a5568', margin: 0, fontWeight: '300' }}>{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && experience.some((e) => e.company || e.position) && (
        <div style={{ marginBottom: '28px' }}>
          <h2 style={{ fontSize: '10px', fontWeight: '600', color: '#a0aec0', textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '16px' }}>
            {t('experience')}
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2px' }}>
                <span style={{ fontSize: '12px', fontWeight: '500', color: '#2d3748' }}>
                  {exp.company}
                  {exp.position && <span style={{ color: '#a0aec0', fontWeight: '300' }}> — {exp.position}</span>}
                </span>
                <span style={{ fontSize: '9px', color: '#cbd5e0', fontWeight: '300' }}>
                  {exp.startDate} - {exp.endDate || t('present')}
                </span>
              </div>
              {exp.description && (
                <p style={{ fontSize: '10px', lineHeight: '1.6', color: '#718096', margin: '4px 0 0 0', fontWeight: '300' }}>{exp.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && education.some((e) => e.school || e.major) && (
        <div style={{ marginBottom: '28px' }}>
          <h2 style={{ fontSize: '10px', fontWeight: '600', color: '#a0aec0', textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '16px' }}>
            {t('education')}
          </h2>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2px' }}>
                <span style={{ fontSize: '12px', fontWeight: '500', color: '#2d3748' }}>
                  {edu.school}
                  {edu.major && <span style={{ color: '#a0aec0', fontWeight: '300' }}> — {edu.major}</span>}
                </span>
                <span style={{ fontSize: '9px', color: '#cbd5e0', fontWeight: '300' }}>
                  {edu.startDate} - {edu.endDate || t('present')}
                </span>
              </div>
              {edu.description && (
                <p style={{ fontSize: '10px', lineHeight: '1.6', color: '#718096', margin: '4px 0 0 0', fontWeight: '300' }}>{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div>
          <h2 style={{ fontSize: '10px', fontWeight: '600', color: '#a0aec0', textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '12px' }}>
            {t('skills')}
          </h2>
          <div style={{ fontSize: '10px', color: '#4a5568', fontWeight: '300' }}>
            {skills.join('  ·  ')}
          </div>
        </div>
      )}
    </div>
  );
}
