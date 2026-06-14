import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useResume } from '../context/ResumeContext';
import { activateLicense } from '../utils/license';
import { templates } from '../data/templates';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
  Typography,
  Box,
  TextField,
  IconButton,
  Chip,
  Grid,
  Alert,
  Snackbar,
  Tabs,
  Tab,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import UpgradeIcon from '@mui/icons-material/WorkspacePremium';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

/**
 * Upgrade modal for Pro templates and license activation.
 * Supports both LemonSqueezy (overseas) and Aifadian (domestic China).
 */
export default function UpgradeModal({ open, onClose }) {
  const { t, i18n } = useTranslation();
  const { state, dispatch } = useResume();
  const [licenseKey, setLicenseKey] = useState('');
  const [orderId, setOrderId] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [payTab, setPayTab] = useState(0); // 0 = overseas, 1 = domestic

  const proTemplates = templates.filter((t) => t.isPro);
  const isZh = i18n.language === 'zh';
  const lemonSqueezyUrl = import.meta.env.VITE_LEMONSQUEEZY_URL || 'https://your-store.lemonsqueezy.com/checkout';
  const aifadianUrl = import.meta.env.VITE_AFDIANAN_URL || 'https://afdian.com/a/zhouAI';

  // Check URL for Aifadian order callback
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const afdianOrderId = params.get('afdian_order_id');
      if (afdianOrderId && open) {
        setOrderId(afdianOrderId);
        handleVerifyOrder(afdianOrderId);
        // Clean URL
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    }
  }, [open]);

  const handleActivate = () => {
    const success = activateLicense(licenseKey);
    if (success) {
      dispatch({ type: 'SET_IS_PRO', payload: true });
      setSnackbar({ open: true, message: t('activationSuccess'), severity: 'success' });
      setLicenseKey('');
      setTimeout(() => onClose(), 1500);
    } else {
      setSnackbar({ open: true, message: t('activationFailed'), severity: 'error' });
    }
  };

  const handleBuyNow = () => {
    window.open(lemonSqueezyUrl, '_blank');
  };

  const handleAifadianPay = () => {
    window.open(aifadianUrl, '_blank');
  };

  const handleVerifyOrder = async (orderIdOverride) => {
    const idToVerify = orderIdOverride || orderId;
    if (!idToVerify.trim()) {
      setSnackbar({ open: true, message: t('orderIdRequired'), severity: 'error' });
      return;
    }

    setVerifying(true);
    try {
      const response = await fetch(`/api/verify-order?order_id=${encodeURIComponent(idToVerify.trim())}`);
      const data = await response.json();

      if (data.valid) {
        // Activate Pro with the returned license key
        const success = activateLicense(data.licenseKey);
        if (success) {
          dispatch({ type: 'SET_IS_PRO', payload: true });
          setSnackbar({ open: true, message: t('verificationSuccess'), severity: 'success' });
          setOrderId('');
          setTimeout(() => onClose(), 2000);
        }
      } else {
        setSnackbar({ open: true, message: data.message || t('verificationFailed'), severity: 'error' });
      }
    } catch (error) {
      setSnackbar({ open: true, message: t('verificationError'), severity: 'error' });
    } finally {
      setVerifying(false);
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '12px',
            overflow: 'hidden',
          },
        }}
      >
        <DialogTitle
          sx={{
            background: 'linear-gradient(135deg, #1a365d, #2b6cb0)',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            py: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <UpgradeIcon sx={{ color: '#ffd700' }} />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {t('upgradeTitle')}
            </Typography>
          </Box>
          <IconButton onClick={onClose} sx={{ color: 'white' }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ pt: 3 }}>
          {/* Description */}
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
            {t('upgradeDescription')}
          </Typography>

          {/* Pro templates preview */}
          <Box sx={{ mb: 3 }}>
            <Grid container spacing={1.5}>
              {proTemplates.map((template) => (
                <Grid item xs={4} key={template.id}>
                  <Box
                    sx={{
                      p: 1.5,
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      textAlign: 'center',
                      backgroundColor: '#f7fafc',
                      position: 'relative',
                    }}
                  >
                    <Box
                      sx={{
                        height: '80px',
                        backgroundColor: template.color,
                        borderRadius: '4px',
                        mb: 1,
                        opacity: 0.85,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Typography
                        sx={{
                          color: 'white',
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          letterSpacing: '1px',
                        }}
                      >
                        {t(template.nameKey)}
                      </Typography>
                    </Box>
                    <Chip
                      label="PRO"
                      size="small"
                      sx={{
                        fontSize: '0.65rem',
                        height: '20px',
                        backgroundColor: '#1a365d',
                        color: 'white',
                      }}
                    />
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Pricing */}
          <Box
            sx={{
              p: 2,
              backgroundColor: '#ebf8ff',
              borderRadius: '8px',
              border: '1px solid #bee3f8',
              mb: 2.5,
              textAlign: 'center',
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#1a365d' }}>
              {isZh ? '¥9.9' : '$1.39'}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {t('priceNote')}
            </Typography>
          </Box>

          {/* Payment tabs: Overseas / Domestic */}
          {isZh && (
            <Tabs
              value={payTab}
              onChange={(e, v) => setPayTab(v)}
              variant="fullWidth"
              sx={{ mb: 2.5, '& .MuiTab-root': { fontSize: '0.85rem', minHeight: '40px' } }}
            >
              <Tab label={t('overseasPayment')} />
              <Tab label={t('domesticPayment')} />
            </Tabs>
          )}

          {/* Overseas payment (LemonSqueezy) */}
          {(!isZh || payTab === 0) && (
            <Box sx={{ mb: 2.5 }}>
              <Button
                variant="contained"
                fullWidth
                onClick={handleBuyNow}
                sx={{
                  py: 1.2,
                  background: 'linear-gradient(135deg, #1a365d, #4299e1)',
                  fontWeight: 600,
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  borderRadius: '8px',
                  mb: 1,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #2b6cb0, #63b3ed)',
                  },
                }}
              >
                {t('buyNow')} (LemonSqueezy - PayPal / Card)
              </Button>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center' }}>
                {t('overseasNote')}
              </Typography>
            </Box>
          )}

          {/* Domestic payment (Aifadian) */}
          {isZh && payTab === 1 && (
            <Box sx={{ mb: 2.5 }}>
              <Button
                variant="contained"
                fullWidth
                onClick={handleAifadianPay}
                sx={{
                  py: 1.2,
                  background: 'linear-gradient(135deg, #f97316, #ef4444)',
                  fontWeight: 600,
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  borderRadius: '8px',
                  mb: 1,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #fb923c, #f87171)',
                  },
                }}
              >
                {t('payWithAifadian')} (¥9.9 - 支付宝 / 微信)
              </Button>

              {/* Order verification */}
              <Box sx={{ mt: 2, p: 2, backgroundColor: '#fff7ed', borderRadius: '8px', border: '1px solid #fed7aa' }}>
                <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 600, color: '#c2410c' }}>
                  {t('orderVerification')}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
                  {t('orderVerificationHint')}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <TextField
                    size="small"
                    fullWidth
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    placeholder={t('orderIdPlaceholder')}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        fontSize: '0.85rem',
                        borderRadius: '6px',
                      },
                    }}
                  />
                  <Button
                    variant="contained"
                    onClick={() => handleVerifyOrder()}
                    disabled={verifying || !orderId.trim()}
                    sx={{
                      backgroundColor: '#ea580c',
                      color: 'white',
                      textTransform: 'none',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      '&:hover': { backgroundColor: '#c2410c' },
                      '&:disabled': { backgroundColor: '#fed7aa' },
                    }}
                  >
                    {verifying ? t('verifying') : t('verifyOrder')}
                  </Button>
                </Box>
              </Box>
            </Box>
          )}

          {/* License activation (always available) */}
          <Box sx={{ borderTop: '1px solid #e2e8f0', pt: 2 }}>
            <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 600, color: '#1a365d' }}>
              {t('activateLicense')}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                size="small"
                fullWidth
                value={licenseKey}
                onChange={(e) => setLicenseKey(e.target.value)}
                placeholder={t('licensePlaceholder')}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    fontSize: '0.85rem',
                    borderRadius: '6px',
                  },
                }}
              />
              <Button
                variant="outlined"
                onClick={handleActivate}
                disabled={!licenseKey.trim()}
                sx={{
                  borderColor: '#4299e1',
                  color: '#4299e1',
                  textTransform: 'none',
                  '&:hover': {
                    borderColor: '#2b6cb0',
                    backgroundColor: 'rgba(66, 153, 225, 0.08)',
                  },
                }}
              >
                {t('activate')}
              </Button>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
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
