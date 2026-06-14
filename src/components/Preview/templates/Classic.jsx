import React from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Classic template - single column, traditional resume layout.
 * Clean and professional with a centered header.
 */
export default function Classic({ resume }) {
  const { t } = useTranslation();
  const { personalInfo, summary, experience, education, skills } = resume;

  return (
    <div
      style={{
        width: '100%',
        minHeight: '297mm',
        padding: '40px 48px',
        fontFamily: "'Georgia', 'Noto Sans SC', serif",
        color: '#2d3748',
        backgroundColor: '#ffffff',
        boxSizing: 'border-box',
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '24px', borderBottom: '2px solid #1a365d', paddingBottom: '16px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#1a365d', margin: '0 0 4px 0', letterSpacing: '1px' }}>
          {personalInfo.name || 'Your Name'}
        </h1>
        {personalInfo.title && (
          <div style={{ fontSize: '16px', color: '#4299e1', marginBottom: '8px', fontWeight: '500' }}>
            {personalInfo.title}
          </div>
        )}
        <div style={{ fontSize: '11px', color: '#718096', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px' }}>
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.address && <span>{personalInfo.address}</span>}
          {personalInfo.website && <span>{personalInfo.website}</span>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '14px', fontWeight: '700', color: '#1a365d', textTransform: 'uppercase', letterSpacing: '1.5px', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px', marginBottom: '8px' }}>
            {t('summary')}
          </h2>
          <p style={{ fontSize: '11px', lineHeight: '1.6', color: '#4a5568', margin: 0 }}>{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && experience.some((e) => e.company || e.position) && (
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '14px', fontWeight: '700', color: '#1a365d', textTransform: 'uppercase', letterSpacing: '1.5px', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px', marginBottom: '8px' }}>
            {t('experience')}
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <strong style={{ fontSize: '12px', color: '#2d3748' }}>{exp.company}</strong>
                <span style={{ fontSize: '10px', color: '#718096' }}>
                  {exp.startDate} - {exp.endDate || t('present')}
                </span>
              </div>
              {exp.position && (
                <div style={{ fontSize: '11px', color: '#4299e1', fontWeight: '500' }}>{exp.position}</div>
              )}
              {exp.description && (
                <p style={{ fontSize: '10.5px', lineHeight: '1.5', color: '#4a5568', margin: '4px 0 0 0' }}>{exp.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && education.some((e) => e.school || e.major) && (
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '14px', fontWeight: '700', color: '#1a365d', textTransform: 'uppercase', letterSpacing: '1.5px', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px', marginBottom: '8px' }}>
            {t('education')}
          </h2>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <strong style={{ fontSize: '12px', color: '#2d3748' }}>{edu.school}</strong>
                <span style={{ fontSize: '10px', color: '#718096' }}>
                  {edu.startDate} - {edu.endDate || t('present')}
                </span>
              </div>
              {edu.major && (
                <div style={{ fontSize: '11px', color: '#4299e1', fontWeight: '500' }}>{edu.major}</div>
              )}
              {edu.description && (
                <p style={{ fontSize: '10.5px', lineHeight: '1.5', color: '#4a5568', margin: '4px 0 0 0' }}>{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div>
          <h2 style={{ fontSize: '14px', fontWeight: '700', color: '#1a365d', textTransform: 'uppercase', letterSpacing: '1.5px', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px', marginBottom: '8px' }}>
            {t('skills')}
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {skills.map((skill) => (
              <span
                key={skill}
                style={{
                  fontSize: '10px',
                  padding: '3px 10px',
                  backgroundColor: '#ebf8ff',
                  color: '#2b6cb0',
                  borderRadius: '12px',
                  border: '1px solid #bee3f8',
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
