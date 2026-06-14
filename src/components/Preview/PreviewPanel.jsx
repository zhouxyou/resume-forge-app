import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useResume } from '../../context/ResumeContext';
import { getTemplateById } from '../../data/templates';
import Classic from './templates/Classic';
import Modern from './templates/Modern';
import Minimal from './templates/Minimal';
import Creative from './templates/Creative';
import Executive from './templates/Executive';
import TechPro from './templates/TechPro';
import LockIcon from '@mui/icons-material/Lock';

/**
 * Map template id to component.
 */
const TEMPLATE_COMPONENTS = {
  classic: Classic,
  modern: Modern,
  minimal: Minimal,
  creative: Creative,
  executive: Executive,
  techpro: TechPro,
};

/**
 * PreviewPanel renders the A4 resume preview with template selection.
 * Supports pro template lock overlay.
 */
export default function PreviewPanel() {
  const { t } = useTranslation();
  const { state, dispatch } = useResume();
  const { selectedTemplate, isPro, resume } = state;
  const previewRef = useRef(null);

  const templateData = getTemplateById(selectedTemplate);
  const TemplateComponent = TEMPLATE_COMPONENTS[selectedTemplate] || Classic;
  const isProTemplate = templateData ? templateData.isPro : false;
  const showLock = isProTemplate && !isPro;

  /**
   * Expose the preview ref for PDF export.
   */
  React.useEffect(() => {
    window.__resumeforge_preview_ref = previewRef.current;
  }, [previewRef.current]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '24px 16px',
        minHeight: '100%',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '210mm',
          minHeight: '297mm',
          background: 'white',
          boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
          overflow: 'hidden',
        }}
      >
        {/* The actual resume template */}
        <div id="resume-preview" ref={previewRef}>
          <TemplateComponent resume={resume} />
        </div>

        {/* Pro lock overlay */}
        {showLock && (
          <div
            className="pro-lock-overlay"
            onClick={() => {
              // Trigger upgrade modal via custom event
              window.dispatchEvent(new CustomEvent('resumeforge:open-upgrade'));
            }}
            title={t('unlockToUse')}
          >
            <div style={{ textAlign: 'center' }}>
              <LockIcon sx={{ fontSize: 40, color: '#1a365d', mb: 1 }} />
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#1a365d' }}>
                {t('locked')}
              </div>
              <div style={{ fontSize: '11px', color: '#718096', marginTop: '4px' }}>
                {t('unlockToUse')}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
