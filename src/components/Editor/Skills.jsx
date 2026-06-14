import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useResume } from '../../context/ResumeContext';
import { SectionWrapper } from './EditorPanel';
import {
  Box,
  Chip,
  TextField,
  Button,
  InputAdornment,
  IconButton,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';

/**
 * Skills editor section.
 * Supports adding and removing skill tags.
 */
export default function Skills() {
  const { t } = useTranslation();
  const { state, dispatch } = useResume();
  const [newSkill, setNewSkill] = useState('');
  const { skills } = state.resume;

  const handleAddSkill = () => {
    const trimmed = newSkill.trim();
    if (trimmed && !skills.includes(trimmed)) {
      dispatch({ type: 'ADD_SKILL', payload: trimmed });
      setNewSkill('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill();
    }
  };

  const handleDelete = (skill) => {
    dispatch({ type: 'DELETE_SKILL', payload: skill });
  };

  return (
    <SectionWrapper title={t('skills')} defaultOpen={true}>
      <Box sx={{ mb: 2 }}>
        <TextField
          size="small"
          fullWidth
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t('skillPlaceholder')}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton size="small" onClick={handleAddSkill} edge="end">
                  <AddIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ),
            sx: {
              fontSize: '0.85rem',
              borderRadius: '6px',
              '& fieldset': { borderColor: '#e2e8f0' },
              '&:hover fieldset': { borderColor: '#4299e1' },
              '&.Mui-focused fieldset': { borderColor: '#4299e1' },
            },
          }}
        />
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {skills.map((skill) => (
          <Chip
            key={skill}
            label={skill}
            onDelete={() => handleDelete(skill)}
            deleteIcon={<CloseIcon sx={{ fontSize: 14 }} />}
            sx={{
              backgroundColor: '#ebf8ff',
              color: '#2b6cb0',
              border: '1px solid #bee3f8',
              '& .MuiChip-label': { fontSize: '0.8rem', fontWeight: 500 },
              '& .MuiChip-deleteIcon': {
                color: '#90cdf4',
                '&:hover': { color: '#e53e3e' },
              },
            }}
          />
        ))}
      </Box>
    </SectionWrapper>
  );
}
