import React from 'react';
import { useTranslation } from 'react-i18next';
import { useResume } from '../../context/ResumeContext';
import { SectionWrapper, EditorTextField } from './EditorPanel';

/**
 * Summary editor section.
 * A text area for the resume summary / objective.
 */
export default function Summary() {
  const { t } = useTranslation();
  const { state, dispatch } = useResume();

  const handleChange = (e) => {
    dispatch({ type: 'SET_SUMMARY', payload: e.target.value });
  };

  return (
    <SectionWrapper title={t('summary')}>
      <EditorTextField
        label={t('summary')}
        value={state.resume.summary}
        onChange={handleChange}
        placeholder={t('summaryPlaceholder')}
        multiline
        rows={4}
      />
    </SectionWrapper>
  );
}
