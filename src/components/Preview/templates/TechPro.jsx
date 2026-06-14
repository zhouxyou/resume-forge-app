import React from 'react';
import { useTranslation } from 'react-i18next';

/**
 * TechPro template - code-style header bar, skill progress bars, monochrome tech feel.
 * Pro template - locked for free users.
 */
export default function TechPro({ resume }) {
  const { t } = useTranslation();
  const { personalInfo, summary, experience, education, skills } = resume;

  const accentColor = '#38b2ac';

  // Generate pseudo-random progress for skill bars based on skill name
  const getSkillLevel = (skill) => {
    let hash = 0;
    for (let i = 0; i < skill.length; i++) {
      hash = (hash << 5) - hash + skill.charCodeAt(i);
      hash = hash & hash;
    }
    return 60 + (Math.abs(hash) % 35); // 60-94%
  };

  return (
    <div
      style={{
        width: '100%',
        minHeight: '297mm',
        fontFamily: "'Courier New', 'Noto Sans SC', monospace",
        color: '#e2e8f0',
        backgroundColor: '#1a202c',
        boxSizing: 'border-box',
      }}
    >
      {/* Code-style Header Bar */}
      <div
        style={{
          backgroundColor: '#2d3748',
          padding: '20px 36px 16px 36px',
          borderBottom: `2px solid ${accentColor}`,
          position: 'relative',
        }}
      >
        {/* Terminal dots */}
        <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#fc8181' }} />
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#f6e05e' }} />
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#68d391' }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontSize: '9px', color: accentColor, marginBottom: '4px' }}>
              {'> '}whoami
            </div>
            <h1 style={{ fontSize: '22px', fontWeight: '700', margin: '0 0 2px 0', color: '#ffffff' }}>
              {personalInfo.name || 'Your Name'}
            </h1>
            {personalInfo.title && (
              <div style={{ fontSize: '12px', color: accentColor }}>
                {'// '}{personalInfo.title}
              </div>
            )}
          </div>
          <div style={{ textAlign: 'right', fontSize: '9px', lineHeight: '1.8', color: '#a0aec0' }}>
            {personalInfo.email && <div><span style={{ color: accentColor }}>email:</span> '{personalInfo.email}'</div>}
            {personalInfo.phone && <div><span style={{ color: accentColor }}>tel:</span> '{personalInfo.phone}'</div>}
            {personalInfo.address && <div><span style={{ color: accentColor }}>loc:</span> '{personalInfo.address}'</div>}
            {personalInfo.website && <div><span style={{ color: accentColor }}>web:</span> '{personalInfo.website}'</div>}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: '28px 36px', boxSizing: 'border-box' }}>
        {/* Summary */}
        {summary && (
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '11px', fontWeight: '700', color: accentColor, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px' }}>
              <span style={{ color: '#718096' }}>{'/* '}</span>{t('summary')}<span style={{ color: '#718096' }}>{' */'}</span>
            </h2>
            <p style={{ fontSize: '10.5px', lineHeight: '1.7', color: '#cbd5e0', margin: 0 }}>{summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && experience.some((e) => e.company || e.position) && (
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '11px', fontWeight: '700', color: accentColor, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '12px' }}>
              <span style={{ color: '#718096' }}>{'/* '}</span>{t('experience')}<span style={{ color: '#718096' }}>{' */'}</span>
            </h2>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: '14px', borderLeft: `2px solid ${accentColor}`, paddingLeft: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div>
                    <strong style={{ fontSize: '11.5px', color: '#ffffff' }}>{exp.company}</strong>
                    {exp.position && (
                      <span style={{ fontSize: '10.5px', color: accentColor, marginLeft: '8px' }}>
                        {exp.position}
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: '9px', color: '#718096' }}>
                    {exp.startDate} - {exp.endDate || t('present')}
                  </span>
                </div>
                {exp.description && (
                  <p style={{ fontSize: '10px', lineHeight: '1.5', color: '#a0aec0', margin: '4px 0 0 0' }}>{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {education.length > 0 && education.some((e) => e.school || e.major) && (
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '11px', fontWeight: '700', color: accentColor, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '12px' }}>
              <span style={{ color: '#718096' }}>{'/* '}</span>{t('education')}<span style={{ color: '#718096' }}>{' */'}</span>
            </h2>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: '10px', borderLeft: `2px solid ${accentColor}`, paddingLeft: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div>
                    <strong style={{ fontSize: '11.5px', color: '#ffffff' }}>{edu.school}</strong>
                    {edu.major && (
                      <span style={{ fontSize: '10.5px', color: accentColor, marginLeft: '8px' }}>
                        {edu.major}
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: '9px', color: '#718096' }}>
                    {edu.startDate} - {edu.endDate || t('present')}
                  </span>
                </div>
                {edu.description && (
                  <p style={{ fontSize: '10px', lineHeight: '1.5', color: '#a0aec0', margin: '4px 0 0 0' }}>{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Skills with progress bars */}
        {skills.length > 0 && (
          <div>
            <h2 style={{ fontSize: '11px', fontWeight: '700', color: accentColor, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '12px' }}>
              <span style={{ color: '#718096' }}>{'/* '}</span>{t('skills')}<span style={{ color: '#718096' }}>{' */'}</span>
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 20px' }}>
              {skills.map((skill) => {
                const level = getSkillLevel(skill);
                return (
                  <div key={skill}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9.5px', marginBottom: '3px' }}>
                      <span style={{ color: '#e2e8f0' }}>{skill}</span>
                      <span style={{ color: '#718096' }}>{level}%</span>
                    </div>
                    <div style={{ width: '100%', height: '4px', backgroundColor: '#2d3748', borderRadius: '2px', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${level}%`,
                          height: '100%',
                          backgroundColor: accentColor,
                          borderRadius: '2px',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
