import React from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Executive template - dark header with serif-style fonts, dark footer bar.
 * Pro template - locked for free users.
 */
export default function Executive({ resume }) {
  const { t } = useTranslation();
  const { personalInfo, summary, experience, education, skills } = resume;

  const darkColor = '#1a202c';

  return (
    <div
      style={{
        width: '100%',
        minHeight: '297mm',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: "'Georgia', 'Noto Sans SC', serif",
        color: '#2d3748',
        backgroundColor: '#ffffff',
        boxSizing: 'border-box',
      }}
    >
      {/* Dark Header */}
      <div
        style={{
          backgroundColor: darkColor,
          color: '#ffffff',
          padding: '36px 48px 28px 48px',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '700', margin: '0 0 4px 0', fontFamily: "'Georgia', serif", letterSpacing: '1px' }}>
              {personalInfo.name || 'Your Name'}
            </h1>
            {personalInfo.title && (
              <div style={{ fontSize: '14px', color: '#cbd5e0', fontWeight: '400', fontStyle: 'italic' }}>
                {personalInfo.title}
              </div>
            )}
          </div>
          <div style={{ textAlign: 'right', fontSize: '9.5px', lineHeight: '1.8', color: '#a0aec0' }}>
            {personalInfo.email && <div>{personalInfo.email}</div>}
            {personalInfo.phone && <div>{personalInfo.phone}</div>}
            {personalInfo.address && <div>{personalInfo.address}</div>}
            {personalInfo.website && <div>{personalInfo.website}</div>}
          </div>
        </div>
        {/* Gold accent line */}
        <div style={{ width: '80px', height: '3px', backgroundColor: '#d4a853', marginTop: '20px' }} />
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '32px 48px', boxSizing: 'border-box' }}>
        {/* Summary */}
        {summary && (
          <div style={{ marginBottom: '28px' }}>
            <h2 style={{ fontSize: '12px', fontWeight: '700', color: darkColor, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px', fontFamily: "'Inter', sans-serif" }}>
              {t('summary')}
            </h2>
            <div style={{ width: '30px', height: '1px', backgroundColor: '#d4a853', marginBottom: '10px' }} />
            <p style={{ fontSize: '11px', lineHeight: '1.7', color: '#4a5568', margin: 0, fontStyle: 'italic' }}>{summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && experience.some((e) => e.company || e.position) && (
          <div style={{ marginBottom: '28px' }}>
            <h2 style={{ fontSize: '12px', fontWeight: '700', color: darkColor, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '12px', fontFamily: "'Inter', sans-serif" }}>
              {t('experience')}
            </h2>
            <div style={{ width: '30px', height: '1px', backgroundColor: '#d4a853', marginBottom: '10px' }} />
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div>
                    <strong style={{ fontSize: '12px', color: darkColor, fontFamily: "'Georgia', serif" }}>{exp.company}</strong>
                    {exp.position && (
                      <span style={{ fontSize: '11px', color: '#718096', marginLeft: '8px', fontStyle: 'italic' }}>
                        {exp.position}
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: '9px', color: '#a0aec0', fontFamily: "'Inter', sans-serif" }}>
                    {exp.startDate} - {exp.endDate || t('present')}
                  </span>
                </div>
                {exp.description && (
                  <p style={{ fontSize: '10.5px', lineHeight: '1.6', color: '#4a5568', margin: '6px 0 0 0' }}>{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {education.length > 0 && education.some((e) => e.school || e.major) && (
          <div style={{ marginBottom: '28px' }}>
            <h2 style={{ fontSize: '12px', fontWeight: '700', color: darkColor, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '12px', fontFamily: "'Inter', sans-serif" }}>
              {t('education')}
            </h2>
            <div style={{ width: '30px', height: '1px', backgroundColor: '#d4a853', marginBottom: '10px' }} />
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div>
                    <strong style={{ fontSize: '12px', color: darkColor, fontFamily: "'Georgia', serif" }}>{edu.school}</strong>
                    {edu.major && (
                      <span style={{ fontSize: '11px', color: '#718096', marginLeft: '8px', fontStyle: 'italic' }}>
                        {edu.major}
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: '9px', color: '#a0aec0', fontFamily: "'Inter', sans-serif" }}>
                    {edu.startDate} - {edu.endDate || t('present')}
                  </span>
                </div>
                {edu.description && (
                  <p style={{ fontSize: '10.5px', lineHeight: '1.6', color: '#4a5568', margin: '6px 0 0 0' }}>{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div>
            <h2 style={{ fontSize: '12px', fontWeight: '700', color: darkColor, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px', fontFamily: "'Inter', sans-serif" }}>
              {t('skills')}
            </h2>
            <div style={{ width: '30px', height: '1px', backgroundColor: '#d4a853', marginBottom: '10px' }} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {skills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    fontSize: '10px',
                    padding: '3px 12px',
                    border: '1px solid #d4a853',
                    color: darkColor,
                    borderRadius: '2px',
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Dark Footer */}
      <div
        style={{
          backgroundColor: darkColor,
          padding: '12px 48px',
          display: 'flex',
          justifyContent: 'center',
          gap: '24px',
          fontSize: '8px',
          color: '#718096',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {personalInfo.email && <span>{personalInfo.email}</span>}
        {personalInfo.phone && <span>{personalInfo.phone}</span>}
        {personalInfo.website && <span>{personalInfo.website}</span>}
      </div>
    </div>
  );
}
