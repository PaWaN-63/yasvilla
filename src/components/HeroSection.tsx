import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { HERO_PHOTO } from '../config/assets';
import { VILLA_CONFIG } from '../config/villaConfig';

export default function HeroSection() {
  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <Box
      id="top"
      component="section"
      sx={{
        position: 'relative',
        width: '100%',
        minHeight: { xs: '100svh', md: '100vh' },
        maxHeight: { lg: 1080 },
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
        backgroundColor: '#231C16',
      }}
    >
      {/* Full-bleed Hero Photography */}
      {HERO_PHOTO && (
        <Box
          component="img"
          src={HERO_PHOTO.src}
          alt={HERO_PHOTO.title}
          loading="eager"
          decoding="async"
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            transform: 'scale(1.02)',
            animation: 'yasvillaKenBurns 22s ease-out forwards',
            '@keyframes yasvillaKenBurns': {
              '0%': { transform: 'scale(1.06)' },
              '100%': { transform: 'scale(1.0)' },
            },
          }}
        />
      )}

      {/* Subtle Layered Gradient Scrim for Crisp Editorial Legibility */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(22, 17, 13, 0.56) 0%, rgba(22, 17, 13, 0.16) 36%, rgba(22, 17, 13, 0.36) 62%, rgba(22, 17, 13, 0.80) 100%)',
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 18% 85%, rgba(35, 28, 22, 0.52) 0%, rgba(35, 28, 22, 0) 58%)',
        }}
      />

      {/* Foreground Content */}
      <Container
        maxWidth="xl"
        sx={{
          position: 'relative',
          zIndex: 2,
          pt: { xs: 14, md: 18 },
          pb: { xs: 12, sm: 10, md: 9 },
        }}
      >
        <Grid container spacing={{ xs: 3, md: 4 }} alignItems="flex-end" justifyContent="space-between">
          <Grid size={{ xs: 12, md: 8, lg: 7 }}>
            <Box
              sx={{
                display: 'inline-flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 1.5,
                mb: { xs: 2, md: 2.5 },
              }}
            >
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 1.75,
                  py: 0.65,
                  borderRadius: 999,
                  backgroundColor: 'rgba(74, 99, 78, 0.88)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(250, 247, 242, 0.22)',
                }}
              >
                <Box
                  component="span"
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    backgroundColor: '#DCE8D8',
                    boxShadow: '0 0 0 3px rgba(220, 232, 216, 0.24)',
                  }}
                />
                <Typography
                  variant="overline"
                  sx={{
                    color: '#FAF7F2',
                    letterSpacing: '0.16em',
                    fontSize: '0.68rem',
                    lineHeight: 1,
                  }}
                >
                  {VILLA_CONFIG.brand.bookingStatus}
                </Typography>
              </Box>
              <Typography
                variant="overline"
                sx={{
                  color: 'rgba(250, 247, 242, 0.9)',
                  letterSpacing: '0.18em',
                  fontSize: '0.7rem',
                }}
              >
                {VILLA_CONFIG.location.label}
              </Typography>
            </Box>

            <Typography
              variant="h1"
              sx={{
                color: '#FAF7F2',
                fontSize: { xs: '2.7rem', sm: '3.7rem', md: '4.5rem', lg: '5.1rem' },
                fontWeight: 500,
                lineHeight: { xs: 1.08, md: 1.03 },
                letterSpacing: '-0.015em',
                mb: { xs: 2.5, md: 3 },
                textWrap: 'balance',
              }}
            >
              {VILLA_CONFIG.brand.tagline}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{
                color: 'rgba(250, 247, 242, 0.86)',
                maxWidth: 560,
                fontSize: { xs: '0.96rem', md: '1.08rem' },
                lineHeight: 1.75,
                fontWeight: 300,
                mb: { xs: 4, md: 4.5 },
              }}
            >
              {VILLA_CONFIG.brand.subtitle}
            </Typography>

            <Grid container spacing={2} alignItems="center">
              <Grid size={{ xs: 12, sm: 'auto' }}>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => scrollToSection('#contact')}
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{
                    minHeight: 52,
                    px: 3.5,
                    backgroundColor: '#C86D51',
                    color: '#FAF7F2',
                    fontSize: '0.94rem',
                    fontWeight: 500,
                    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.24)',
                    '&:hover': {
                      backgroundColor: '#B15A3F',
                      transform: 'translateY(-1px)',
                      boxShadow: '0 14px 32px rgba(0, 0, 0, 0.32)',
                    },
                  }}
                >
                  Check Availability
                </Button>
              </Grid>
              <Grid size={{ xs: 12, sm: 'auto' }}>
                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => scrollToSection('#story')}
                  sx={{
                    minHeight: 52,
                    px: 3.5,
                    color: '#FAF7F2',
                    borderColor: 'rgba(250, 247, 242, 0.56)',
                    backgroundColor: 'rgba(250, 247, 242, 0.06)',
                    backdropFilter: 'blur(6px)',
                    fontSize: '0.94rem',
                    '&:hover': {
                      borderColor: '#FAF7F2',
                      backgroundColor: 'rgba(250, 247, 242, 0.16)',
                    },
                  }}
                >
                  Explore the Villa
                </Button>
              </Grid>
            </Grid>
          </Grid>

          {/* Subtle Editorial Scroll Prompt (Desktop) */}
          <Grid
            size={{ xs: 12, md: 4, lg: 5 }}
            sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'flex-end' }}
          >
            <Box
              component="button"
              type="button"
              onClick={() => scrollToSection('#story')}
              aria-label="Scroll down to villa story"
              sx={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 1.25,
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: 'rgba(250, 247, 242, 0.82)',
                transition: 'color 240ms ease, transform 240ms ease',
                '&:hover': {
                  color: '#FFFFFF',
                  transform: 'translateY(4px)',
                },
              }}
            >
              <Typography
                variant="overline"
                sx={{
                  color: 'inherit',
                  fontSize: '0.68rem',
                  letterSpacing: '0.24em',
                }}
              >
                Scroll to Unwind
              </Typography>
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  border: '1px solid rgba(250, 247, 242, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ArrowDownwardRoundedIcon fontSize="small" />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
