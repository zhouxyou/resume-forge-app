import React from 'react';
import { useTranslation } from 'react-i18next';
import { useResume } from '../../context/ResumeContext';
import { SectionWrapper, EditorTextField } from './EditorPanel';
import { Box, IconButton, Typography, Button } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

/**
 * Education editor section.
 * Supports multiple education entries with add/delete.
 */
export default function Education() {
  const { t } = useTranslation();
  const { state, dispatch } = useResume();
  const { education } = state.resume;

  const handleUpdate = (id, field) => (e) => {
    dispatch({
      type: 'UPDATE_EDUCATION',
      payload: { id, data: { [field]: e.target.value } },
    });
  };

  const handleAdd = () => {
    dispatch({ type: 'ADD_EDUCATION' });
  };

  const handleDelete = (id) => {
    dispatch({ type: 'DELETE_EDUCATION', payload: id });
  };

  return (
    <SectionWrapper title={t('education')} defaultOpen={true}>
      {education.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {t('noEducation')}
        </Typography>
      )}

      {education.map((edu, index) => (
        <Box
          key={edu.id}
          sx={{
            mb: 2,
            p: 1.5,
            border: '1px solid #e2e8f0',
            borderRadius: '6px',
            backgroundColor: '#fafafa',
            position: 'relative',
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="caption" sx={{ fontWeight: 600, color: '#4299e1' }}>
              #{index + 1}
            </Typography>
            {education.length > 1 && (
              <IconButton
                size="small"
                onClick={() => handleDelete(edu.id)}
                sx={{ color: '#e53e3e' }}
                title={t('delete')}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            )}
          </Box>

          <div className="grid grid-cols-2 gap-x-3">
            <EditorTextField
              label={t('school')}
              value={edu.school}
              onChange={handleUpdate(edu.id, 'school')}
            />
            <EditorTextField
              label={t('major')}
              value={edu.major}
              onChange={handleUpdate(edu.id, 'major')}
            />
            <EditorTextField
              label={t('startDate')}
              value={edu.startDate}
              onChange={handleUpdate(edu.id, 'startDate')}
              placeholder="2016-09"
            />
            <EditorTextField
              label={t('endDate')}
              value={edu.endDate}
              onChange={handleUpdate(edu.id, 'endDate')}
              placeholder="2020-06"
            />
          </div>
          <EditorTextField
            label={t('description')}
            value={edu.description}
            onChange={handleUpdate(edu.id, 'description')}
            placeholder={t('descriptionPlaceholder')}
            multiline
            rows={2}
          />
        </Box>
      ))}

      <Button
        size="small"
        startIcon={<AddIcon />}
        onClick={handleAdd}
        sx={{
          color: '#4299e1',
          textTransform: 'none',
          '&:hover': { backgroundColor: 'rgba(66, 153, 225, 0.08)' },
        }}
      >
        {t('addEducation')}
      </Button>
    </SectionWrapper>
  );
}
