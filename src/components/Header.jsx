import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useResume } from '../context/ResumeContext';
import TemplateSelector from './TemplateSelector';
import UpgradeModal from './UpgradeModal';
import PDFExportButton from './PDFExportButton';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import UpgradeIcon from '@mui/icons-material/WorkspacePremium';
import LanguageIcon from '@mui/icons-material/Language';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import CheckIcon from '@mui/icons-material/Check';

/**
 * Header component with app title, template selector, language toggle, upgrade button, and export.
 */
export default function Header() {
  const { t, i18n } = useTranslation();
  const { state, resetResume } = useResume();
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [langAnchor, setLangAnchor] = useState(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  // Listen for upgrade modal triggers from preview panel lock overlay
  useEffect(() => {
    const handleOpenUpgrade = () => setUpgradeOpen(true);
    window.addEventListener('resumeforge:open-upgrade', handleOpenUpgrade);
    return () => window.removeEventListener('resumeforge:open-upgrade', handleOpenUpgrade);
  }, []);

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('resumeforge_language', lang);
    setLangAnchor(null);
  };

  const handleReset = () => {
    if (resetConfirmOpen) {
      resetResume();
      setResetConfirmOpen(false);
    } else {
      setResetConfirmOpen(true);
      setTimeout(() => setResetConfirmOpen(false), 3000);
    }
  };

  return (
    <>
      <AppBar
        position="static"
        elevation={0}
        sx={{
          backgroundColor: '#1a365d',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <Toolbar className="flex justify-between" sx={{ minHeight: '56px !important' }}>
          {/* Left: App Name */}
          <Box className="flex items-center gap-3">
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(135deg, #4299e1, #63b3ed)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.5px',
              }}
            >
              ResumeForge
            </Typography>
            <TemplateSelector />
          </Box>

          {/* Right: Actions */}
          <Box className="flex items-center gap-1">
            <PDFExportButton />

            {!state.isPro && (
              <Button
                size="small"
                startIcon={<UpgradeIcon />}
                onClick={() => setUpgradeOpen(true)}
                sx={{
                  color: '#ffd700',
                  borderColor: 'rgba(255, 215, 0, 0.5)',
                  fontSize: '0.8rem',
                  mr: 1,
                  '&:hover': {
                    borderColor: '#ffd700',
                    backgroundColor: 'rgba(255, 215, 0, 0.08)',
                  },
                }}
                variant="outlined"
              >
                {t('upgradeToPro')}
              </Button>
            )}

            {state.isPro && (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  px: 1,
                  py: 0.3,
                  borderRadius: 1,
                  backgroundColor: 'rgba(255, 215, 0, 0.15)',
                  mr: 1,
                }}
              >
                <UpgradeIcon sx={{ fontSize: 16, color: '#ffd700' }} />
                <Typography sx={{ fontSize: '0.75rem', color: '#ffd700', fontWeight: 600 }}>
                  PRO
                </Typography>
              </Box>
            )}

            {/* Language toggle */}
            <IconButton
              size="small"
              onClick={(e) => setLangAnchor(e.currentTarget)}
              sx={{ color: 'white' }}
            >
              <LanguageIcon fontSize="small" />
            </IconButton>
            <Menu
              anchorEl={langAnchor}
              open={Boolean(langAnchor)}
              onClose={() => setLangAnchor(null)}
            >
              <MenuItem onClick={() => handleLanguageChange('zh')}>
                <ListItemIcon>
                  {i18n.language === 'zh' && <CheckIcon fontSize="small" />}
                </ListItemIcon>
                <ListItemText>中文</ListItemText>
              </MenuItem>
              <MenuItem onClick={() => handleLanguageChange('en')}>
                <ListItemIcon>
                  {i18n.language === 'en' && <CheckIcon fontSize="small" />}
                </ListItemIcon>
                <ListItemText>English</ListItemText>
              </MenuItem>
            </Menu>

            {/* Reset button */}
            <IconButton
              size="small"
              onClick={handleReset}
              sx={{
                color: resetConfirmOpen ? '#fc8181' : 'rgba(255,255,255,0.7)',
              }}
              title={t('reset')}
            >
              <RestartAltIcon fontSize="small" />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <UpgradeModal open={upgradeOpen} onClose={() => setUpgradeOpen(false)} />
    </>
  );
}
