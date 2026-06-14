import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useResume } from '../context/ResumeContext';
import { exportPDF } from '../utils/pdfExport';
import { Button, Snackbar, Alert } from '@mui/material';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';

/**
 * PDF Export button in the header.
 * Captures the preview element and generates a PDF.
 * Free users get a watermark; Pro users get clean PDFs.
 */
export default function PDFExportButton() {
  const { t } = useTranslation();
  const { state } = useResume();
  const [exporting, setExporting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const handleExport = async () => {
    const previewElement = document.getElementById('resume-preview');
    if (!previewElement) {
      setSnackbar({ open: true, message: 'Preview not found', severity: 'error' });
      return;
    }

    setExporting(true);
    try {
      const fileName = state.resume.personalInfo.name
        ? `${state.resume.personalInfo.name.replace(/\s+/g, '_')}_Resume.pdf`
        : 'resume.pdf';
      await exportPDF(previewElement, fileName);
      setSnackbar({ open: true, message: 'PDF exported successfully!', severity: 'success' });
    } catch (err) {
      setSnackbar({ open: true, message: 'Export failed. Please try again.', severity: 'error' });
    } finally {
      setExporting(false);
    }
  };

  return (
    <>
      <Button
        size="small"
        variant="outlined"
        startIcon={<PictureAsPdfIcon />}
        onClick={handleExport}
        disabled={exporting}
        sx={{
          color: 'white',
          borderColor: 'rgba(255,255,255,0.3)',
          fontSize: '0.8rem',
          textTransform: 'none',
          mr: 1,
          '&:hover': {
            borderColor: 'rgba(255,255,255,0.6)',
            backgroundColor: 'rgba(255,255,255,0.08)',
          },
          '&.Mui-disabled': {
            color: 'rgba(255,255,255,0.4)',
            borderColor: 'rgba(255,255,255,0.15)',
          },
        }}
      >
        {exporting ? t('exporting') : t('exportPDF')}
      </Button>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}
