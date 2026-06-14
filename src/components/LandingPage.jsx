import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { templates } from '../data/templates';
import {
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import LanguageIcon from '@mui/icons-material/Language';
import CheckIcon from '@mui/icons-material/Check';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import EditIcon from '@mui/icons-material/Edit';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import PublicIcon from '@mui/icons-material/Public';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import LockIcon from '@mui/icons-material/Lock';

/**
 * Marketing landing page for ResumeForge.
 * Displayed by default when user visits the app; CTA switches to editor.
 */
export default function LandingPage({ onStart }) {
  const { t, i18n } = useTranslation();
  const [langAnchor, setLangAnchor] = useState(null);
  const isZh = i18n.language && i18n.language.startsWith('zh');

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('resumeforge_language', lang);
    setLangAnchor(null);
  };

  /** Map feature index to its icon component */
  const featureIcons = [
    <AutoAwesomeIcon sx={{ fontSize: 32, color: '#1a365d' }} />,
    <EditIcon sx={{ fontSize: 32, color: '#1a365d' }} />,
    <PictureAsPdfIcon sx={{ fontSize: 32, color: '#1a365d' }} />,
    <PublicIcon sx={{ fontSize: 32, color: '#1a365d' }} />,
    <MonetizationOnIcon sx={{ fontSize: 32, color: '#1a365d' }} />,
    <LockIcon sx={{ fontSize: 32, color: '#1a365d' }} />,
  ];

  /** Free plan features list */
  const freeFeatures = [
    t('landing.freeFeature1'),
    t('landing.freeFeature2'),
    t('landing.freeFeature3'),
  ];

  /** Pro plan features list */
  const proFeatures = [
    t('landing.proFeature1'),
    t('landing.proFeature2'),
    t('landing.proFeature3'),
    t('landing.proFeature4'),
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#f7fafc' }}>
      {/* ───── Navigation Bar ───── */}
      <nav
        className="sticky top-0 z-50 px-6 py-3 flex items-center justify-between"
        style={{ backgroundColor: '#1a365d' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded flex items-center justify-center"
            style={{ backgroundColor: '#4299e1' }}
          >
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
              <rect x="4" y="2" width="24" height="28" rx="3" fill="white" />
              <rect x="9" y="8" width="14" height="2" rx="1" fill="#1a365d" />
              <rect x="9" y="12" width="10" height="2" rx="1" fill="#4299e1" />
              <rect x="9" y="16" width="14" height="2" rx="1" fill="#1a365d" opacity="0.5" />
              <rect x="9" y="20" width="8" height="2" rx="1" fill="#4299e1" opacity="0.6" />
            </svg>
          </div>
          <span
            className="text-xl font-bold"
            style={{
              background: 'linear-gradient(135deg, #4299e1, #63b3ed)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            ResumeForge
          </span>
        </div>

        {/* Right: Language + CTA */}
        <div className="flex items-center gap-3">
          <Button
            size="small"
            onClick={(e) => setLangAnchor(e.currentTarget)}
            sx={{ color: 'white', textTransform: 'none' }}
            startIcon={<LanguageIcon />}
          >
            {i18n.language === 'zh' ? '中文' : 'EN'}
          </Button>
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

          <Button
            variant="contained"
            size="small"
            onClick={onStart}
            endIcon={<ArrowForwardIcon />}
            sx={{
              background: 'linear-gradient(135deg, #4299e1, #3182ce)',
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: 2,
              '&:hover': {
                background: 'linear-gradient(135deg, #63b3ed, #4299e1)',
              },
            }}
          >
            {t('landing.startCreating')}
          </Button>
        </div>
      </nav>

      {/* ───── Hero Section ───── */}
      <section
        className="relative overflow-hidden px-6 py-16 md:py-24"
        style={{
          background: 'linear-gradient(135deg, #1a365d 0%, #2b6cb0 100%)',
        }}
      >
        {/* Decorative background circles */}
        <div
          className="absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-10"
          style={{ backgroundColor: '#63b3ed' }}
        />
        <div
          className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full opacity-10"
          style={{ backgroundColor: '#4299e1' }}
        />

        <div className="relative max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          {/* Text side */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
              {t('landing.heroTitle')}
            </h1>
            <p className="text-lg md:text-xl text-blue-200 mb-8 max-w-lg mx-auto lg:mx-0">
              {t('landing.heroSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                variant="contained"
                size="large"
                onClick={onStart}
                sx={{
                  background: 'linear-gradient(135deg, #48bb78, #38a169)',
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '1rem',
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  boxShadow: '0 4px 14px rgba(72, 187, 120, 0.4)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #68d391, #48bb78)',
                    boxShadow: '0 6px 20px rgba(72, 187, 120, 0.5)',
                  },
                }}
              >
                {t('landing.startFree')}
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => {
                  const el = document.getElementById('templates-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                sx={{
                  borderColor: 'rgba(255,255,255,0.5)',
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '1rem',
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  '&:hover': {
                    borderColor: 'white',
                    backgroundColor: 'rgba(255,255,255,0.08)',
                  },
                }}
              >
                {t('landing.viewTemplates')}
              </Button>
            </div>
          </div>

          {/* Decorative Resume Preview */}
          <div className="flex-1 flex justify-center">
            <div
              className="relative w-64 md:w-72 rounded-lg shadow-2xl overflow-hidden"
              style={{ backgroundColor: 'white', aspectRatio: '210/297' }}
            >
              {/* Simulated resume header */}
              <div className="w-full px-4 pt-5 pb-3" style={{ backgroundColor: '#1a365d' }}>
                <div className="w-24 h-3 rounded bg-blue-300 mb-2" />
                <div className="w-36 h-2 rounded bg-blue-400 opacity-60 mb-1" />
                <div className="w-28 h-2 rounded bg-blue-400 opacity-40" />
              </div>
              {/* Simulated body lines */}
              <div className="px-4 py-3 space-y-2">
                <div className="w-20 h-2 rounded bg-gray-700 mb-2" />
                <div className="w-full h-1.5 rounded bg-gray-300" />
                <div className="w-4/5 h-1.5 rounded bg-gray-300" />
                <div className="w-3/4 h-1.5 rounded bg-gray-300" />
                <div className="mt-4 w-20 h-2 rounded bg-gray-700 mb-2" />
                <div className="w-full h-1.5 rounded bg-gray-300" />
                <div className="w-5/6 h-1.5 rounded bg-gray-300" />
                <div className="w-2/3 h-1.5 rounded bg-gray-300" />
                <div className="mt-4 w-16 h-2 rounded bg-gray-700 mb-2" />
                <div className="flex gap-2">
                  <div className="w-14 h-4 rounded bg-blue-100" />
                  <div className="w-14 h-4 rounded bg-blue-100" />
                  <div className="w-14 h-4 rounded bg-blue-100" />
                </div>
              </div>
              {/* Subtle shine overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%)',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ───── Features Section ───── */}
      <section className="px-6 py-16 md:py-20 max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12" style={{ color: '#1a365d' }}>
          {t('landing.featuresTitle')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="mb-4 flex items-center justify-center w-14 h-14 rounded-lg bg-blue-50">
                {featureIcons[idx - 1]}
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: '#1a365d' }}>
                {t(`landing.feature${idx}Title`)}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t(`landing.feature${idx}Desc`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ───── Templates Preview Section ───── */}
      <section
        id="templates-section"
        className="px-6 py-16 md:py-20"
        style={{ backgroundColor: '#edf2f7' }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12" style={{ color: '#1a365d' }}>
            {t('landing.templatesTitle')}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {templates.map((tpl) => (
              <div key={tpl.id} className="flex flex-col items-center">
                {/* Color block preview */}
                <div
                  className="w-full aspect-[3/4] rounded-lg shadow-sm overflow-hidden relative border border-gray-200"
                  style={{ backgroundColor: '#ffffff' }}
                >
                  {/* Simulated template layout */}
                  <div
                    className="w-full h-8"
                    style={{ backgroundColor: tpl.color }}
                  />
                  <div className="p-2 space-y-1.5">
                    <div className="w-3/4 h-1.5 rounded" style={{ backgroundColor: tpl.color, opacity: 0.6 }} />
                    <div className="w-1/2 h-1 rounded bg-gray-300" />
                    <div className="w-full h-1 rounded bg-gray-200" />
                    <div className="w-4/5 h-1 rounded bg-gray-200" />
                    <div className="w-3/5 h-1 rounded bg-gray-200" />
                    <div className="mt-2 w-2/3 h-1.5 rounded" style={{ backgroundColor: tpl.color, opacity: 0.4 }} />
                    <div className="w-full h-1 rounded bg-gray-200" />
                    <div className="w-5/6 h-1 rounded bg-gray-200" />
                  </div>
                  {/* Pro badge */}
                  {tpl.isPro && (
                    <div
                      className="absolute top-1 right-1 px-1.5 py-0.5 rounded text-white text-xs font-bold"
                      style={{ backgroundColor: '#e53e3e', fontSize: '0.6rem' }}
                    >
                      PRO
                    </div>
                  )}
                  {!tpl.isPro && (
                    <div
                      className="absolute top-1 right-1 px-1.5 py-0.5 rounded text-white text-xs font-bold"
                      style={{ backgroundColor: '#48bb78', fontSize: '0.6rem' }}
                    >
                      FREE
                    </div>
                  )}
                </div>
                {/* Name */}
                <span className="mt-2 text-sm font-medium text-gray-700">
                  {t(tpl.nameKey)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Pricing Section ───── */}
      <section className="px-6 py-16 md:py-20 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12" style={{ color: '#1a365d' }}>
          {t('landing.pricingTitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Free Plan */}
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold mb-2" style={{ color: '#1a365d' }}>
              {t('landing.freePlan')}
            </h3>
            <div className="text-3xl font-bold mb-6" style={{ color: '#48bb78' }}>
              {t('landing.freePrice')}
            </div>
            <ul className="space-y-3 mb-8">
              {freeFeatures.map((feat, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-600 text-sm">
                  <span style={{ color: '#48bb78', fontWeight: 'bold' }}>✓</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <Button
              variant="outlined"
              fullWidth
              onClick={onStart}
              sx={{
                borderColor: '#4299e1',
                color: '#2b6cb0',
                fontWeight: 600,
                textTransform: 'none',
                borderRadius: 2,
                '&:hover': {
                  borderColor: '#2b6cb0',
                  backgroundColor: 'rgba(66, 153, 225, 0.04)',
                },
              }}
            >
              {t('landing.startFree')}
            </Button>
          </div>

          {/* Pro Plan */}
          <div
            className="relative rounded-xl p-8 shadow-lg border-2"
            style={{ borderColor: '#4299e1', backgroundColor: '#ffffff' }}
          >
            {/* Recommended badge */}
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-white text-xs font-bold"
              style={{ backgroundColor: '#4299e1' }}
            >
              {t('landing.recommended')}
            </div>
            <h3 className="text-xl font-bold mb-2" style={{ color: '#1a365d' }}>
              {t('landing.proPlan')}
            </h3>
            <div className="text-3xl font-bold mb-1" style={{ color: '#1a365d' }}>
              {isZh ? '¥9.9' : '$1.39'}
            </div>
            <div className="text-sm text-gray-500 mb-6">
              {t('landing.proPriceNote')}
            </div>
            <ul className="space-y-3 mb-8">
              {proFeatures.map((feat, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-600 text-sm">
                  <span style={{ color: '#4299e1', fontWeight: 'bold' }}>✓</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <Button
              variant="contained"
              fullWidth
              onClick={onStart}
              sx={{
                background: 'linear-gradient(135deg, #4299e1, #3182ce)',
                fontWeight: 700,
                textTransform: 'none',
                borderRadius: 2,
                py: 1.2,
                boxShadow: '0 4px 14px rgba(66, 153, 225, 0.4)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #63b3ed, #4299e1)',
                },
              }}
            >
              {t('landing.getPro')}
            </Button>
          </div>
        </div>
      </section>

      {/* ───── Footer ───── */}
      <footer
        className="px-6 py-6 text-center"
        style={{ backgroundColor: '#1a365d' }}
      >
        <p className="text-sm text-blue-200">
          © {new Date().getFullYear()} ResumeForge. {t('landing.footer')}
        </p>
      </footer>
    </div>
  );
}
