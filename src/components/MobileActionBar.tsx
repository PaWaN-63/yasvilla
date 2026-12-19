import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { VILLA_CONFIG, buildWhatsAppUrl } from '../config/villaConfig';

/**
 * Sticky bottom quick-action bar exclusively on mobile (`xs`).
 * Enforces >=48px touch targets and gives 1-tap access to both hosts.
 */
export default function MobileActionBar() {
  const [callDialogOpen, setCallDialogOpen] = useState(false);

  return (
    <>
      <Box
        role="region"
        aria-label="Quick booking actions"
        sx={{
          display: { xs: 'block', sm: 'none' },
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1100,
          px: 2,
          pt: 1.25,
          pb: 'calc(12px + env(safe-area-inset-bottom, 0px))',
          backgroundColor: 'rgba(250, 247, 242, 0.94)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderTop: '1px solid rgba(74, 55, 40, 0.12)',
          boxShadow: '0 -8px 28px rgba(35, 28, 22, 0.08)',
        }}
      >
        <Grid container spacing={1.5}>
          <Grid size={5}>
            <Button
              type="button"
              onClick={() => setCallDialogOpen(true)}
              variant="outlined"
              fullWidth
              startIcon={<PhoneRoundedIcon fontSize="small" />}
              sx={{
                minHeight: 48,
                borderColor: 'rgba(74, 55, 40, 0.28)',
                color: 'primary.main',
                backgroundColor: '#FAF7F2',
                fontSize: '0.88rem',
                fontWeight: 600,
              }}
            >
              Call Host
            </Button>
          </Grid>
          <Grid size={7}>
            <Button
              component="a"
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              fullWidth
              startIcon={<WhatsAppIcon fontSize="small" />}
              sx={{
                minHeight: 48,
                backgroundColor: '#C86D51',
                color: '#FAF7F2',
                fontSize: '0.88rem',
                fontWeight: 600,
                boxShadow: '0 6px 18px rgba(200, 109, 81, 0.28)',
                '&:hover': { backgroundColor: '#B15A3F' },
              }}
            >
              WhatsApp Inquiry
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Host Selector Dialog for Mobile Calls */}
      <Dialog
        open={callDialogOpen}
        onClose={() => setCallDialogOpen(false)}
        fullWidth
        maxWidth="xs"
        slotProps={{
          paper: {
            sx: {
              borderRadius: 3,
              backgroundColor: '#FAF7F2',
            },
          },
        }}
      >
        <DialogTitle sx={{ pb: 1, pr: 6 }}>
          <Typography
            component="span"
            sx={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: '1.6rem',
              fontWeight: 600,
              color: 'primary.main',
            }}
          >
            Call Our Hosts
          </Typography>
          <IconButton
            aria-label="Close"
            onClick={() => setCallDialogOpen(false)}
            sx={{ position: 'absolute', right: 12, top: 12, color: 'primary.main' }}
          >
            <CloseRoundedIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pb: 3 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
            {VILLA_CONFIG.brand.bookingStatus} — reach Bhumika or Girish directly.
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {VILLA_CONFIG.hosts.map((host) => (
              <Button
                key={host.name}
                component="a"
                href={host.phoneHref}
                variant="outlined"
                fullWidth
                startIcon={<PhoneRoundedIcon />}
                sx={{
                  minHeight: 52,
                  justifyContent: 'flex-start',
                  px: 2.5,
                  borderColor: 'rgba(74, 55, 40, 0.24)',
                  color: 'primary.main',
                }}
              >
                {host.name} · {host.phoneDisplay}
              </Button>
            ))}
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
}
