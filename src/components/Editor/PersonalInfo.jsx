import React from 'react';
import { useTranslation } from 'react-i18next';
import { useResume } from '../../context/ResumeContext';
import { SectionWrapper, EditorTextField } from './EditorPanel';

/**
 * Personal info editor section.
 * Allows editing name, title, phone, email, address, website.
 */
export default function PersonalInfo() {
  const { t } = useTranslation();
  const { state, dispatch } = useResume();
  const { personalInfo } = state.resume;

  const handleChange = (field) => (e) => {
    dispatch({
      type: 'SET_PERSONAL_INFO',
      payload: { [field]: e.target.value },
    });
  };

  return (
    <SectionWrapper title={t('personalInfo')}>
      <div className="grid grid-cols-2 gap-x-3">
        <EditorTextField
          label={t('name')}
          value={personalInfo.name}
          onChange={handleChange('name')}
        />
        <EditorTextField
          label={t('title')}
          value={personalInfo.title}
          onChange={handleChange('title')}
        />
        <EditorTextField
          label={t('phone')}
          value={personalInfo.phone}
          onChange={handleChange('phone')}
        />
        <EditorTextField
          label={t('email')}
          value={personalInfo.email}
          onChange={handleChange('email')}
          type="email"
        />
        <EditorTextField
          label={t('address')}
          value={personalInfo.address}
          onChange={handleChange('address')}
          className="col-span-2"
        />
        <EditorTextField
          label={t('website')}
          value={personalInfo.website}
          onChange={handleChange('website')}
          className="col-span-2"
        />
      </div>
    </SectionWrapper>
  );
}
