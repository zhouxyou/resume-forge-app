import React from 'react';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import {
  Box,
  Typography,
  IconButton,
  Collapse,
  TextField,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import PersonalInfo from './PersonalInfo';
import Summary from './Summary';
import Experience from './Experience';
import Education from './Education';
import Skills from './Skills';

/**
 * Collapsible section wrapper for editor sections.
 * @param {object} props
 * @param {string} props.title - Section title.
 * @param {React.ReactNode} props.children - Section content.
 * @param {boolean} props.defaultOpen - Whether the section is open by default.
 */
export function SectionWrapper({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Box sx={{ mb: 1 }}>
      <Box
        onClick={() => setOpen(!open)}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2,
          py: 1.2,
          cursor: 'pointer',
          backgroundColor: '#f7fafc',
          borderBottom: '1px solid #e2e8f0',
          '&:hover': { backgroundColor: '#edf2f7' },
          userSelect: 'none',
        }}
      >
        <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1a365d' }}>
          {title}
        </Typography>
        <IconButton size="small" sx={{ p: 0.3 }}>
          {open ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
        </IconButton>
      </Box>
      <Collapse in={open}>
        <Box sx={{ px: 2, py: 2 }}>{children}</Box>
      </Collapse>
    </Box>
  );
}

/**
 * Reusable styled text field for the editor.
 * @param {object} props - TextField props.
 */
export function EditorTextField({ ...props }) {
  return (
    <TextField
      variant="outlined"
      size="small"
      fullWidth
      sx={{
        mb: 1.5,
        '& .MuiOutlinedInput-root': {
          fontSize: '0.85rem',
          borderRadius: '6px',
          '& fieldset': {
            borderColor: '#e2e8f0',
          },
          '&:hover fieldset': {
            borderColor: '#4299e1',
          },
          '&.Mui-focused fieldset': {
            borderColor: '#4299e1',
          },
        },
        '& .MuiInputLabel-root': {
          fontSize: '0.8rem',
        },
      }}
      {...props}
    />
  );
}

/**
 * Editor panel containing all resume editing sections.
 */
export default function EditorPanel() {
  return (
    <div>
      <PersonalInfo />
      <Summary />
      <Experience />
      <Education />
      <Skills />
    </div>
  );
}
