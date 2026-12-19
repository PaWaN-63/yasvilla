import { useEffect, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import FlightTakeoffOutlinedIcon from '@mui/icons-material/FlightTakeoffOutlined';
import RestaurantOutlinedIcon from '@mui/icons-material/RestaurantOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import { VILLA_PHOTOS } from '../config/assets';
import { VILLA_CONFIG } from '../config/villaConfig';

const SLIDE_IDS = [
  'story-entrance-door',
  'hero-pool-deck',
  'interior-great-room',
  'pool-thatched-gazebo',
  'room-terracotta-suite',
  'interior-sunken-lounge',
  'interior-sage-kitchen',
  'garden-lawn-walkway',
];

export default function StorySection() {
  const storyPhotos = useMemo(() => {
    const picked = SLIDE_IDS.map((id) => VILLA_PHOTOS.find((p) => p.id === id)).filter(
      (p): p is (typeof VILLA_PHOTOS)[number] => Boolean(p)
    );
    return picked.length > 0 ? picked : VILLA_PHOTOS.slice(0, 6);
  }, []);

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || storyPhotos.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % storyPhotos.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [paused, storyPhotos.length]);

  const currentPhoto = storyPhotos[activeIndex];

  return (
    <Box
      id="story"
      component="section"
      sx={{
        backgroundColor: 'background.default',
        py: { xs: 9, sm: 11, md: 14 },
        scrollMarginTop: { xs: 68, md: 80 },
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 8, lg: 10 }} alignItems="center">
          {/* Auto-Rotating Villa Slideshow */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              sx={{
                position: 'relative',
                pr: { xs: 0, sm: 3 },
                pb: { xs: 0, sm: 3 },
              }}
            >
              {/* Soft Limestone Editorial Offset Backdrop */}
              <Box
                aria-hidden="true"
                sx={{
                  display: { xs: 'none', sm: 'block' },
                  position: 'absolute',
                  top: 28,
                  right: 0,
                  bottom: 0,
                  left: 28,
                  borderRadius: 3,
                  backgroundColor: '#F1ECE4',
                  border: '1px solid rgba(74, 55, 40, 0.08)',
                }}
              />

              <Box
                sx={{
                  position: 'relative',
                  zIndex: 1,
                  borderRadius: 3,
                  overflow: 'hidden',
                  aspectRatio: { xs: '16 / 10', sm: '4 / 3' },
                  boxShadow: '0 24px 60px rgba(47, 34, 24, 0.12)',
                  backgroundColor: '#E4DCCE',
                }}
              >
                {storyPhotos.map((photo, idx) => (
                  <Box
                    key={photo.id}
                    component="img"
                    src={photo.src}
                    alt={photo.title}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      opacity: idx === activeIndex ? 1 : 0,
                      transform: idx === activeIndex ? 'scale(1)' : 'scale(1.03)',
                      transition: 'opacity 600ms ease, transform 1000ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                ))}

                {/* Subtle bottom gradient for crisp indicator dots */}
                <Box
                  aria-hidden="true"
                  sx={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: 64,
                    background:
                      'linear-gradient(180deg, rgba(22,17,13,0) 0%, rgba(22,17,13,0.42) 100%)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Slide Indicator Dots */}
                {storyPhotos.length > 1 && (
                  <Box
                    role="tablist"
                    aria-label="Story photo slideshow"
                    sx={{
                      position: 'absolute',
                      left: 16,
                      bottom: 16,
                      zIndex: 2,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.75,
                    }}
                  >
                    {storyPhotos.map((photo, idx) => (
                      <Box
                        key={photo.id}
                        component="button"
                        type="button"
                        role="tab"
                        aria-selected={idx === activeIndex}
                        aria-label={`Show ${photo.title}`}
                        onClick={() => setActiveIndex(idx)}
                        sx={{
                          p: 0,
                          border: 'none',
                          cursor: 'pointer',
                          width: idx === activeIndex ? 22 : 7,
                          height: 7,
                          borderRadius: 99,
                          backgroundColor:
                            idx === activeIndex ? '#FAF7F2' : 'rgba(250, 247, 242, 0.48)',
                          transition: 'all 260ms ease',
                          '&:hover': { backgroundColor: '#FAF7F2' },
                        }}
                      />
                    ))}
                  </Box>
                )}
              </Box>

              {/* Minimal Floating Caption Badge */}
              <Box
                sx={{
                  position: { xs: 'relative', sm: 'absolute' },
                  bottom: { sm: 40 },
                  right: { sm: -12 },
                  zIndex: 2,
                  mt: { xs: 2, sm: 0 },
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.25,
                  px: 2.25,
                  py: 1.25,
                  borderRadius: 2,
                  backgroundColor: '#FAF7F2',
                  border: '1px solid rgba(74, 55, 40, 0.12)',
                  boxShadow: { sm: '0 14px 34px rgba(47, 34, 24, 0.09)' },
                }}
              >
                <SpaOutlinedIcon sx={{ color: 'secondary.main', fontSize: 18 }} />
                <Typography
                  variant="body2"
                  sx={{
                    color: 'primary.main',
                    fontWeight: 500,
                    fontSize: '0.82rem',
                    letterSpacing: '0.02em',
                  }}
                >
                  {currentPhoto?.title ?? 'Private Bali-themed sanctuary'}
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Editorial Story Copy */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ maxWidth: 540 }}>
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Box sx={{ width: 28, height: 1, backgroundColor: 'secondary.main' }} />
                <Typography variant="overline">{VILLA_CONFIG.story.overline}</Typography>
              </Box>

              <Typography
                variant="h2"
                sx={{
                  color: 'primary.main',
                  fontSize: { xs: '2.25rem', sm: '2.75rem', md: '3.1rem' },
                  mb: 3,
                  textWrap: 'balance',
                }}
              >
                {VILLA_CONFIG.story.heading}
              </Typography>

              {VILLA_CONFIG.story.paragraphs.map((paragraph, idx) => (
                <Typography
                  key={idx}
                  variant="body1"
                  sx={{
                    mb: 2.5,
                    color: '#54463B',
                    fontSize: { xs: '0.96rem', md: '1.01rem' },
                    lineHeight: 1.82,
                  }}
                >
                  {paragraph}
                </Typography>
              ))}

              {/* Dining & Airport Convenience Highlights */}
              <Box
                sx={{
                  mt: 1,
                  p: 2.25,
                  borderRadius: 2.5,
                  backgroundColor: '#F1ECE4',
                  border: '1px solid rgba(74, 55, 40, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.5,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                  <RestaurantOutlinedIcon
                    sx={{ color: '#C86D51', fontSize: 20, mt: 0.2, flexShrink: 0 }}
                  />
                  <Typography variant="body2" sx={{ color: 'primary.main', lineHeight: 1.6 }}>
                    {VILLA_CONFIG.story.foodNote}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <FlightTakeoffOutlinedIcon
                    sx={{ color: 'secondary.main', fontSize: 20, flexShrink: 0 }}
                  />
                  <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 500 }}>
                    Conveniently located just a <strong>1.5-hour drive to the airport</strong>.
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 4 }} />

              {/* Experience Pillars */}
              <Grid container spacing={{ xs: 2.5, sm: 3 }}>
                {VILLA_CONFIG.story.pillars.map((pillar) => (
                  <Grid key={pillar.label} size={6}>
                    <Box>
                      <Typography
                        sx={{
                          fontFamily: '"Cormorant Garamond", Georgia, serif',
                          fontSize: { xs: '1.75rem', sm: '2rem' },
                          fontWeight: 600,
                          color: 'primary.main',
                          lineHeight: 1.1,
                          mb: 0.5,
                        }}
                      >
                        {pillar.value}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'text.secondary',
                          fontSize: '0.84rem',
                          letterSpacing: '0.02em',
                        }}
                      >
                        {pillar.label}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
