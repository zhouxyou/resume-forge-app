import React from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Modern template - two-column layout with sidebar.
 * Left sidebar for personal info + skills, right main for experience + education.
 */
export default function Modern({ resume }) {
  const { t } = useTranslation();
  const { personalInfo, summary, experience, education, skills } = resume;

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
          width: '35%',
          backgroundColor: '#1a365d',
          color: '#ffffff',
          padding: '36px 24px',
          boxSizing: 'border-box',
        }}
      >
        {/* Name & Title */}
        <div style={{ marginBottom: '28px' }}>
          <h1 style={{ fontSize: '22px', fontWeight: '700', margin: '0 0 6px 0', lineHeight: '1.2' }}>
            {personalInfo.name || 'Your Name'}
          </h1>
          {personalInfo.title && (
            <div style={{ fontSize: '13px', color: '#90cdf4', fontWeight: '400' }}>
              {personalInfo.title}
            </div>
          )}
        </div>

        {/* Contact Info */}
        <div style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#90cdf4', marginBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '4px' }}>
            Contact
          </h3>
          <div style={{ fontSize: '10px', lineHeight: '1.8' }}>
            {personalInfo.phone && (
              <div style={{ marginBottom: '4px' }}>
                <span style={{ color: '#90cdf4', marginRight: '6px' }}>Tel</span>
                {personalInfo.phone}
              </div>
            )}
            {personalInfo.email && (
              <div style={{ marginBottom: '4px' }}>
                <span style={{ color: '#90cdf4', marginRight: '6px' }}>Email</span>
                {personalInfo.email}
              </div>
            )}
            {personalInfo.address && (
              <div style={{ marginBottom: '4px' }}>
                <span style={{ color: '#90cdf4', marginRight: '6px' }}>Addr</span>
                {personalInfo.address}
              </div>
            )}
            {personalInfo.website && (
              <div style={{ marginBottom: '4px' }}>
                <span style={{ color: '#90cdf4', marginRight: '6px' }}>Web</span>
                {personalInfo.website}
              </div>
            )}
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div>
            <h3 style={{ fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#90cdf4', marginBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '4px' }}>
              {t('skills')}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {skills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    fontSize: '9px',
                    padding: '3px 8px',
                    backgroundColor: 'rgba(255,255,255,0.15)',
                    borderRadius: '10px',
                    color: '#e2e8f0',
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Main Content */}
      <div style={{ width: '65%', padding: '36px 28px', boxSizing: 'border-box' }}>
        {/* Summary */}
        {summary && (
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: '700', color: '#1a365d', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '8px' }}>
              {t('summary')}
            </h2>
            <div style={{ width: '40px', height: '2px', backgroundColor: '#4299e1', marginBottom: '10px' }} />
            <p style={{ fontSize: '11px', lineHeight: '1.6', color: '#4a5568', margin: 0 }}>{summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && experience.some((e) => e.company || e.position) && (
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: '700', color: '#1a365d', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '8px' }}>
              {t('experience')}
            </h2>
            <div style={{ width: '40px', height: '2px', backgroundColor: '#4299e1', marginBottom: '10px' }} />
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: '14px', paddingLeft: '12px', borderLeft: '2px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <strong style={{ fontSize: '11.5px', color: '#2d3748' }}>{exp.company}</strong>
                  <span style={{ fontSize: '9.5px', color: '#a0aec0' }}>
                    {exp.startDate} - {exp.endDate || t('present')}
                  </span>
                </div>
                {exp.position && (
                  <div style={{ fontSize: '10.5px', color: '#4299e1', fontWeight: '500' }}>{exp.position}</div>
                )}
                {exp.description && (
                  <p style={{ fontSize: '10px', lineHeight: '1.5', color: '#4a5568', margin: '4px 0 0 0' }}>{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {education.length > 0 && education.some((e) => e.school || e.major) && (
          <div>
            <h2 style={{ fontSize: '13px', fontWeight: '700', color: '#1a365d', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '8px' }}>
              {t('education')}
            </h2>
            <div style={{ width: '40px', height: '2px', backgroundColor: '#4299e1', marginBottom: '10px' }} />
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: '10px', paddingLeft: '12px', borderLeft: '2px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <strong style={{ fontSize: '11.5px', color: '#2d3748' }}>{edu.school}</strong>
                  <span style={{ fontSize: '9.5px', color: '#a0aec0' }}>
                    {edu.startDate} - {edu.endDate || t('present')}
                  </span>
                </div>
                {edu.major && (
                  <div style={{ fontSize: '10.5px', color: '#4299e1', fontWeight: '500' }}>{edu.major}</div>
                )}
                {edu.description && (
                  <p style={{ fontSize: '10px', lineHeight: '1.5', color: '#4a5568', margin: '4px 0 0 0' }}>{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
