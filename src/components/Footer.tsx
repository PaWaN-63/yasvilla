import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import InstagramIcon from '@mui/icons-material/Instagram';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import VillaLogo from './VillaLogo';
import { VILLA_CONFIG, buildWhatsAppUrl } from '../config/villaConfig';

export default function Footer() {
  const year = new Date().getFullYear();

  const handleScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#231C16',
        color: '#FAF7F2',
        pt: { xs: 7, md: 8 },
        pb: { xs: 11, sm: 3.5 }, // extra bottom padding on mobile for sticky action bar
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 6 }}>
          {/* Brand Column */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.5 }}>
              <VillaLogo size={68} borderColor="rgba(250, 247, 242, 0.35)" elevation />
              <Box>
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontSize: '2.1rem',
                    fontWeight: 600,
                    color: '#FAF7F2',
                    lineHeight: 0.98,
                  }}
                >
                  {VILLA_CONFIG.brand.name}
                  <Box component="span" sx={{ color: '#C86D51', ml: 0.3 }}>
                    .
                  </Box>
                </Typography>
                <Typography
                  variant="overline"
                  sx={{
                    display: 'block',
                    color: 'rgba(250, 247, 242, 0.7)',
                    fontSize: '0.66rem',
                    letterSpacing: '0.18em',
                    mt: 0.5,
                  }}
                >
                  {VILLA_CONFIG.brand.stayType} · {VILLA_CONFIG.brand.bookingStatus}
                </Typography>
              </Box>
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(250, 247, 242, 0.68)',
                maxWidth: 380,
                lineHeight: 1.8,
                mb: 2.25,
              }}
            >
              {VILLA_CONFIG.brand.footerNote}
            </Typography>
            <Box
              component="a"
              href={VILLA_CONFIG.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'inline-flex',
                alignItems: 'flex-start',
                gap: 1,
                color: 'rgba(250, 247, 242, 0.65)',
                textDecoration: 'none',
                fontSize: '0.82rem',
                '&:hover': { color: '#FAF7F2' },
              }}
            >
              <LocationOnOutlinedIcon sx={{ fontSize: 18, color: '#C86D51', mt: 0.15 }} />
              <Box>
                {VILLA_CONFIG.location.addressLine1}{' '}
                {VILLA_CONFIG.location.addressLine2}
              </Box>
            </Box>
          </Grid>

          {/* Explore Links */}
          <Grid size={{ xs: 6, md: 3 }}>
            <Typography
              variant="overline"
              sx={{ color: '#C86D51', display: 'block', mb: 2, letterSpacing: '0.2em' }}
            >
              Explore
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
              {VILLA_CONFIG.navLinks.map((link) => (
                <Typography
                  key={link.href}
                  component="a"
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleScroll(link.href);
                  }}
                  variant="body2"
                  sx={{
                    color: 'rgba(250, 247, 242, 0.74)',
                    textDecoration: 'none',
                    transition: 'color 200ms ease',
                    '&:hover': { color: '#FAF7F2' },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Box>
          </Grid>

          {/* Direct Connect */}
          <Grid size={{ xs: 6, md: 4 }}>
            <Typography
              variant="overline"
              sx={{ color: '#C86D51', display: 'block', mb: 2, letterSpacing: '0.2em' }}
            >
              Connect
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {VILLA_CONFIG.hosts.map((host) => (
                <Box
                  key={host.name}
                  component="a"
                  href={host.phoneHref}
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1.25,
                    color: 'rgba(250, 247, 242, 0.74)',
                    textDecoration: 'none',
                    fontSize: '0.88rem',
                    '&:hover': { color: '#FAF7F2' },
                  }}
                >
                  <PhoneOutlinedIcon sx={{ fontSize: 18, color: '#C86D51' }} />
                  {host.name}: {host.phoneDisplay}
                </Box>
              ))}

              <Box
                component="a"
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.25,
                  color: 'rgba(250, 247, 242, 0.74)',
                  textDecoration: 'none',
                  fontSize: '0.88rem',
                  '&:hover': { color: '#FAF7F2' },
                }}
              >
                <WhatsAppIcon sx={{ fontSize: 18, color: '#6B856F' }} />
                WhatsApp Booking
              </Box>

              <Box
                component="a"
                href={`mailto:${VILLA_CONFIG.contact.email}`}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.25,
                  color: 'rgba(250, 247, 242, 0.74)',
                  textDecoration: 'none',
                  fontSize: '0.88rem',
                  wordBreak: 'break-word',
                  '&:hover': { color: '#FAF7F2' },
                }}
              >
                <EmailOutlinedIcon sx={{ fontSize: 18, color: '#C86D51' }} />
                {VILLA_CONFIG.contact.email}
              </Box>

              <Box
                component="a"
                href={VILLA_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.25,
                  color: 'rgba(250, 247, 242, 0.74)',
                  textDecoration: 'none',
                  fontSize: '0.88rem',
                  '&:hover': { color: '#FAF7F2' },
                }}
              >
                <InstagramIcon sx={{ fontSize: 18, color: '#C86D51' }} />
                {VILLA_CONFIG.contact.instagramHandle}
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(250, 247, 242, 0.1)', mt: { xs: 4, md: 5 }, mb: { xs: 2.5, md: 3 } }} />

        <Grid container spacing={1.5} justifyContent="space-between" alignItems="center">
          <Grid size={{ xs: 12, sm: 'auto' }}>
            <Typography
              variant="caption"
              sx={{
                color: 'rgba(250, 247, 242, 0.52)',
                whiteSpace: 'nowrap',
              }}
            >
              © {year} {VILLA_CONFIG.brand.name}. All rights reserved.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 'auto' }}>
            <Box
              component="a"
              href="https://primecodetech.com"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.9,
                textDecoration: 'none',
                color: 'rgba(250, 247, 242, 0.58)',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                transition: 'color 220ms ease',
                '&:hover': {
                  color: '#FAF7F2',
                },
                '&:hover .pc-mark-accent': {
                  stroke: '#D98970',
                },
              }}
            >
              <Typography
                variant="caption"
                component="span"
                sx={{ color: 'inherit', letterSpacing: '0.03em', whiteSpace: 'nowrap', lineHeight: 1 }}
              >
                Engineered by{' '}
                <Box component="span" sx={{ fontWeight: 600, color: 'inherit' }}>
                  PrimeCode Tech
                </Box>
              </Typography>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                style={{ width: 18, height: 18, minWidth: 18, minHeight: 18, display: 'block', flexShrink: 0 }}
              >
                <rect
                  x="1.5"
                  y="1.5"
                  width="21"
                  height="21"
                  rx="5"
                  stroke="rgba(250, 247, 242, 0.34)"
                  strokeWidth="1.5"
                />
                <path
                  d="M7.25 16.5V7.5H10.6C11.95 7.5 12.8 8.3 12.8 9.55C12.8 10.8 11.95 11.6 10.6 11.6H7.25"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  className="pc-mark-accent"
                  d="M17.2 9.2C16.55 8.15 15.5 7.5 14.3 7.5"
                  stroke="#C86D51"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                />
                <path
                  className="pc-mark-accent"
                  d="M17.2 14.8C16.55 15.85 15.5 16.5 14.3 16.5"
                  stroke="#C86D51"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                />
                <line
                  x1="14.9"
                  y1="10.2"
                  x2="13.7"
                  y2="13.8"
                  stroke="currentColor"
                  strokeWidth="1.45"
                  strokeLinecap="round"
                />
              </svg>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
