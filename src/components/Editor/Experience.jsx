import React from 'react';
import { useTranslation } from 'react-i18next';
import { useResume } from '../../context/ResumeContext';
import { SectionWrapper, EditorTextField } from './EditorPanel';
import { Box, IconButton, Typography, Button } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

/**
 * Experience editor section.
 * Supports multiple experience entries with add/delete.
 */
export default function Experience() {
  const { t } = useTranslation();
  const { state, dispatch } = useResume();
  const { experience } = state.resume;

  const handleUpdate = (id, field) => (e) => {
    dispatch({
      type: 'UPDATE_EXPERIENCE',
      payload: { id, data: { [field]: e.target.value } },
    });
  };

  const handleAdd = () => {
    dispatch({ type: 'ADD_EXPERIENCE' });
  };

  const handleDelete = (id) => {
    dispatch({ type: 'DELETE_EXPERIENCE', payload: id });
  };

  return (
    <SectionWrapper title={t('experience')} defaultOpen={true}>
      {experience.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {t('noExperience')}
        </Typography>
      )}

      {experience.map((exp, index) => (
        <Box
          key={exp.id}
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
            {experience.length > 1 && (
              <IconButton
                size="small"
                onClick={() => handleDelete(exp.id)}
                sx={{ color: '#e53e3e' }}
                title={t('delete')}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            )}
          </Box>

          <div className="grid grid-cols-2 gap-x-3">
            <EditorTextField
              label={t('company')}
              value={exp.company}
              onChange={handleUpdate(exp.id, 'company')}
            />
            <EditorTextField
              label={t('position')}
              value={exp.position}
              onChange={handleUpdate(exp.id, 'position')}
            />
            <EditorTextField
              label={t('startDate')}
              value={exp.startDate}
              onChange={handleUpdate(exp.id, 'startDate')}
              placeholder="2020-01"
            />
            <EditorTextField
              label={t('endDate')}
              value={exp.endDate}
              onChange={handleUpdate(exp.id, 'endDate')}
              placeholder="2023-06"
            />
          </div>
          <EditorTextField
            label={t('description')}
            value={exp.description}
            onChange={handleUpdate(exp.id, 'description')}
            placeholder={t('descriptionPlaceholder')}
            multiline
            rows={3}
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
        {t('addExperience')}
      </Button>
    </SectionWrapper>
  );
}
