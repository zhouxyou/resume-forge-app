import React from 'react';
import { useTranslation } from 'react-i18next';
import { useResume } from '../context/ResumeContext';
import { templates } from '../data/templates';
import {
  ToggleButtonGroup,
  ToggleButton,
} from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';

/**
 * Template selector component displayed in the header.
 * Shows all 6 templates as toggle buttons with free/pro badges.
 */
export default function TemplateSelector() {
  const { t } = useTranslation();
  const { state, dispatch } = useResume();
  const { selectedTemplate, isPro } = state;

  const handleTemplateChange = (event, newTemplate) => {
    if (newTemplate !== null) {
      const template = templates.find((t) => t.id === newTemplate);
      if (template && template.isPro && !isPro) {
        // Trigger upgrade modal
        window.dispatchEvent(new CustomEvent('resumeforge:open-upgrade'));
        return;
      }
      dispatch({ type: 'SET_TEMPLATE', payload: newTemplate });
    }
  };

  return (
    <ToggleButtonGroup
      value={selectedTemplate}
      exclusive
      onChange={handleTemplateChange}
      size="small"
      sx={{
        '& .MuiToggleButton-root': {
          color: 'rgba(255,255,255,0.7)',
          borderColor: 'rgba(255,255,255,0.2)',
          fontSize: '0.7rem',
          px: 1.2,
          py: 0.5,
          textTransform: 'none',
          '&:hover': {
            backgroundColor: 'rgba(255,255,255,0.08)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(66, 153, 225, 0.2)',
            color: '#63b3ed',
            borderColor: 'rgba(66, 153, 225, 0.4)',
            '&:hover': {
              backgroundColor: 'rgba(66, 153, 225, 0.3)',
            },
          },
        },
      }}
    >
      {templates.map((template) => (
        <ToggleButton
          key={template.id}
          value={template.id}
          disabled={false}
          sx={{
            position: 'relative',
            '& .lock-icon': {
              fontSize: '10px',
              ml: 0.3,
              opacity: template.isPro && !isPro ? 1 : 0,
            },
          }}
        >
          {t(template.nameKey)}
          {template.isPro && !isPro && (
            <LockIcon className="lock-icon" sx={{ fontSize: 10, ml: 0.3 }} />
          )}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
