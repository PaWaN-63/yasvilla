import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Dialog from '@mui/material/Dialog';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import OpenInFullRoundedIcon from '@mui/icons-material/OpenInFullRounded';
import {
  GALLERY_CATEGORIES,
  GalleryCategory,
  VILLA_PHOTOS,
  VillaPhoto,
} from '../config/assets';

const INITIAL_ALL_COUNT = 11; // 2 featured (6+6) + 9 highlights (3x4 + 3x4 + 3x4) = 4 balanced rows

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mobileSlide, setMobileSlide] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);

  const availableCategories = useMemo(() => {
    const present = new Set(VILLA_PHOTOS.map((p) => p.category));
    return GALLERY_CATEGORIES.filter((cat) => cat === 'All' || present.has(cat));
  }, []);

  const filteredPhotos = useMemo<VillaPhoto[]>(() => {
    if (selectedCategory === 'All') return VILLA_PHOTOS;
    return VILLA_PHOTOS.filter((photo) => photo.category === selectedCategory);
  }, [selectedCategory]);

  const visibleDesktopPhotos = useMemo<VillaPhoto[]>(() => {
    if (selectedCategory !== 'All' || showAllPhotos) return filteredPhotos;
    return filteredPhotos.slice(0, INITIAL_ALL_COUNT);
  }, [filteredPhotos, selectedCategory, showAllPhotos]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setSelectedCategory(category);
    setMobileSlide(0);
    setLightboxIndex(null);
    if (mobileScrollRef.current) {
      mobileScrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  // Keyboard navigation inside Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  // Track mobile swipe carousel index (accounting for 16px flex gap)
  const handleMobileScroll = () => {
    const el = mobileScrollRef.current;
    if (!el || filteredPhotos.length === 0) return;
    const step = el.clientWidth * 0.84 + 16;
    if (step > 0) {
      const idx = Math.round(el.scrollLeft / step);
      setMobileSlide(Math.min(Math.max(idx, 0), filteredPhotos.length - 1));
    }
  };

  const scrollMobileTo = (index: number) => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.84 + 16;
    el.scrollTo({ left: index * step, behavior: 'smooth' });
    setMobileSlide(index);
  };

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  // Compute balanced 12-col Grid spans tailored to real 16:9 villa photography
  const getGridSize = (index: number) => {
    if (selectedCategory !== 'All') {
      if (filteredPhotos.length === 2) return { xs: 12, sm: 6, md: 6, lg: 6 };
      return { xs: 12, sm: 6, md: 4, lg: 4 };
    }
    if (index === 0 || index === 1) return { xs: 12, sm: 6, md: 6, lg: 6 };
    return { xs: 12, sm: 6, md: 4, lg: 4 };
  };

  return (
    <Box
      id="gallery"
      component="section"
      sx={{
        backgroundColor: '#F1ECE4',
        py: { xs: 9, sm: 11, md: 14 },
        scrollMarginTop: { xs: 68, md: 80 },
      }}
    >
      <Container maxWidth="lg">
        {/* Section Header */}
        <Grid
          container
          spacing={3}
          alignItems={{ xs: 'flex-start', md: 'flex-end' }}
          justifyContent="space-between"
          sx={{ mb: { xs: 4, md: 6 } }}
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <Box sx={{ width: 28, height: 1, backgroundColor: 'secondary.main' }} />
              <Typography variant="overline">Visual Sanctuary</Typography>
            </Box>
            <Typography
              variant="h2"
              sx={{
                color: 'primary.main',
                fontSize: { xs: '2.25rem', sm: '2.75rem', md: '3.15rem' },
              }}
            >
              Inside YasVilla
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 460, ml: { md: 'auto' } }}>
              Sun-washed stone decks, open-air timber pavilions, and tranquil evening lanterns — explore every corner of the retreat.
            </Typography>
          </Grid>
        </Grid>

        {/* Category Filter Pills */}
        <Box
          role="tablist"
          aria-label="Photo gallery categories"
          sx={{
            display: 'flex',
            gap: 1.25,
            overflowX: 'auto',
            pb: 1.5,
            mb: { xs: 3, md: 4.5 },
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {availableCategories.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === 'All'
                ? VILLA_PHOTOS.length
                : VILLA_PHOTOS.filter((p) => p.category === category).length;

            return (
              <Chip
                key={category}
                role="tab"
                aria-selected={active}
                clickable
                label={`${category} (${count})`}
                onClick={() => handleCategoryChange(category)}
                sx={{
                  minHeight: 42,
                  px: 1.25,
                  flexShrink: 0,
                  fontSize: '0.84rem',
                  fontWeight: active ? 600 : 500,
                  backgroundColor: active ? '#4A3728' : '#FAF7F2',
                  color: active ? '#FAF7F2' : '#4A3728',
                  border: active
                    ? '1px solid #4A3728'
                    : '1px solid rgba(74, 55, 40, 0.16)',
                  transition: 'all 220ms ease',
                  '&:hover': {
                    backgroundColor: active ? '#2F2218' : 'rgba(200, 109, 81, 0.12)',
                    borderColor: active ? '#2F2218' : '#C86D51',
                  },
                }}
              />
            );
          })}
        </Box>
      </Container>

      {/* Mobile Edge-to-Edge Swipeable Gallery (xs only) */}
      <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
        <Box
          ref={mobileScrollRef}
          onScroll={handleMobileScroll}
          sx={{
            display: 'flex',
            gap: 2,
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            px: 2,
            pb: 2,
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {filteredPhotos.map((photo, index) => (
            <Box
              key={photo.id}
              onClick={() => openLightbox(index)}
              role="button"
              tabIndex={0}
              aria-label={`Open ${photo.title} in fullscreen`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') openLightbox(index);
              }}
              sx={{
                position: 'relative',
                flex: '0 0 84vw',
                aspectRatio: '4 / 3',
                borderRadius: 3,
                overflow: 'hidden',
                scrollSnapAlign: 'center',
                backgroundColor: '#E4DCCE',
                boxShadow: '0 14px 32px rgba(35, 28, 22, 0.12)',
              }}
            >
              <Box
                component="img"
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(22,17,13,0) 48%, rgba(22,17,13,0.78) 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  p: 2.25,
                }}
              >
                <Typography
                  variant="overline"
                  sx={{ color: 'rgba(250, 247, 242, 0.82)', fontSize: '0.64rem', mb: 0.25 }}
                >
                  {photo.category}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontSize: '1.35rem',
                    fontWeight: 600,
                    color: '#FAF7F2',
                    lineHeight: 1.15,
                  }}
                >
                  {photo.title}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Mobile Carousel Progress Bar / Dots & Counter */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            px: 2.5,
            pt: 1,
          }}
        >
          {filteredPhotos.length > 10 ? (
            <Box
              sx={{
                flex: 1,
                maxWidth: 180,
                height: 4,
                borderRadius: 99,
                backgroundColor: 'rgba(74, 55, 40, 0.16)',
                overflow: 'hidden',
              }}
            >
              <Box
                sx={{
                  width: `${((mobileSlide + 1) / filteredPhotos.length) * 100}%`,
                  height: '100%',
                  borderRadius: 99,
                  backgroundColor: '#C86D51',
                  transition: 'width 240ms ease',
                }}
              />
            </Box>
          ) : (
            <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
              {filteredPhotos.map((photo, idx) => (
                <Box
                  key={photo.id}
                  component="button"
                  type="button"
                  aria-label={`View photo ${idx + 1}: ${photo.title}`}
                  onClick={() => scrollMobileTo(idx)}
                  sx={{
                    p: 0,
                    border: 'none',
                    cursor: 'pointer',
                    width: idx === mobileSlide ? 20 : 6,
                    height: 6,
                    borderRadius: 99,
                    backgroundColor: idx === mobileSlide ? '#C86D51' : 'rgba(74, 55, 40, 0.24)',
                    transition: 'all 240ms ease',
                  }}
                />
              ))}
            </Box>
          )}
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500, flexShrink: 0 }}>
            Tap to expand · {mobileSlide + 1}/{filteredPhotos.length}
          </Typography>
        </Box>
      </Box>

      {/* Tablet & Desktop Responsive Editorial Grid (sm+) */}
      <Container maxWidth="lg" sx={{ display: { xs: 'none', sm: 'block' } }}>
        <Grid container spacing={{ sm: 2.5, md: 3 }}>
          {visibleDesktopPhotos.map((photo, index) => {
            const size = getGridSize(index);
            const isFeatured = selectedCategory === 'All' && (index === 0 || index === 1);

            return (
              <Grid key={photo.id} size={size}>
                <Box
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${photo.title} fullscreen`}
                  onClick={() => openLightbox(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openLightbox(index);
                    }
                  }}
                  sx={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: isFeatured ? '16 / 10' : '4 / 3',
                    borderRadius: 3,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    backgroundColor: '#E4DCCE',
                    boxShadow: '0 10px 28px rgba(47, 34, 24, 0.08)',
                    '&:focus-visible': {
                      outline: '2px solid #C86D51',
                      outlineOffset: 3,
                    },
                    '&:hover .gallery-img': {
                      transform: 'scale(1.05)',
                    },
                    '&:hover .gallery-overlay': {
                      opacity: 1,
                    },
                    '&:hover .gallery-expand': {
                      opacity: 1,
                      transform: 'scale(1)',
                    },
                  }}
                >
                  <Box
                    className="gallery-img"
                    component="img"
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      transition: 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />

                  {/* Subtle permanent bottom scrim + hover reveal */}
                  <Box
                    className="gallery-overlay"
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(22,17,13,0.04) 0%, rgba(22,17,13,0.12) 48%, rgba(22,17,13,0.78) 100%)',
                      opacity: isFeatured ? 0.94 : 0.82,
                      transition: 'opacity 320ms ease',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                      p: { sm: 2.25, md: isFeatured ? 3 : 2.5 },
                    }}
                  >
                    <Typography
                      variant="overline"
                      sx={{
                        color: 'rgba(250, 247, 242, 0.82)',
                        fontSize: '0.64rem',
                        mb: 0.25,
                      }}
                    >
                      {photo.category}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: '"Cormorant Garamond", Georgia, serif',
                        fontSize: { sm: '1.3rem', md: isFeatured ? '1.75rem' : '1.4rem' },
                        fontWeight: 500,
                        color: '#FAF7F2',
                        lineHeight: 1.15,
                      }}
                    >
                      {photo.title}
                    </Typography>
                  </Box>

                  {/* Top-right expand cue */}
                  <Box
                    className="gallery-expand"
                    sx={{
                      position: 'absolute',
                      top: 14,
                      right: 14,
                      width: 38,
                      height: 38,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(35, 28, 22, 0.56)',
                      backdropFilter: 'blur(8px)',
                      color: '#FAF7F2',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: 0,
                      transform: 'scale(0.9)',
                      transition: 'all 260ms ease',
                    }}
                  >
                    <OpenInFullRoundedIcon sx={{ fontSize: 18 }} />
                  </Box>
                </Box>
              </Grid>
            );
          })}
        </Grid>

        {/* Expand / Collapse toggle for full 28-photo gallery */}
        {selectedCategory === 'All' && filteredPhotos.length > INITIAL_ALL_COUNT && (
          <Box sx={{ textAlign: 'center', mt: 5 }}>
            <Button
              variant="outlined"
              onClick={() => setShowAllPhotos((prev) => !prev)}
              sx={{
                minHeight: 48,
                px: 4,
                borderColor: 'rgba(74, 55, 40, 0.34)',
                color: 'primary.main',
                '&:hover': {
                  borderColor: '#C86D51',
                  backgroundColor: 'rgba(200, 109, 81, 0.08)',
                },
              }}
            >
              {showAllPhotos
                ? 'Show Highlights Only'
                : `View All ${filteredPhotos.length} Photos`}
            </Button>
          </Box>
        )}
      </Container>

      {/* Full-Screen MUI Dialog Lightbox with Swipe & Keyboard Navigation */}
      <Dialog
        open={activePhoto !== null}
        onClose={closeLightbox}
        fullScreen
        slotProps={{
          paper: {
            sx: {
              backgroundColor: 'rgba(22, 17, 13, 0.97)',
              color: '#FAF7F2',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            },
          },
        }}
      >
        {activePhoto && (
          <>
            {/* Top Bar */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                px: { xs: 2, md: 4 },
                py: 2,
                borderBottom: '1px solid rgba(250, 247, 242, 0.08)',
              }}
            >
              <Box>
                <Typography
                  variant="overline"
                  sx={{ color: 'rgba(250, 247, 242, 0.68)', fontSize: '0.68rem', display: 'block' }}
                >
                  {activePhoto.category}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: 'rgba(250, 247, 242, 0.9)', fontWeight: 500 }}
                >
                  {String((lightboxIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                  {String(filteredPhotos.length).padStart(2, '0')}
                </Typography>
              </Box>
              <IconButton
                aria-label="Close photo lightbox"
                onClick={closeLightbox}
                sx={{
                  width: 48,
                  height: 48,
                  color: '#FAF7F2',
                  border: '1px solid rgba(250, 247, 242, 0.2)',
                  '&:hover': { backgroundColor: 'rgba(250, 247, 242, 0.12)' },
                }}
              >
                <CloseRoundedIcon />
              </IconButton>
            </Box>

            {/* Main Image Stage with Touch Swipe */}
            <Box
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
                if (Math.abs(delta) > 48) {
                  if (delta > 0) showPrev();
                  else showNext();
                }
                touchStartX.current = null;
              }}
              sx={{
                position: 'relative',
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                px: { xs: 1.5, md: 10 },
                py: { xs: 2, md: 3 },
                overflow: 'hidden',
                userSelect: 'none',
              }}
            >
              {filteredPhotos.length > 1 && (
                <IconButton
                  aria-label="Previous photo"
                  onClick={showPrev}
                  sx={{
                    position: 'absolute',
                    left: { xs: 8, md: 28 },
                    zIndex: 2,
                    width: 48,
                    height: 48,
                    color: '#FAF7F2',
                    backgroundColor: 'rgba(35, 28, 22, 0.6)',
                    border: '1px solid rgba(250, 247, 242, 0.22)',
                    '&:hover': { backgroundColor: 'rgba(200, 109, 81, 0.85)' },
                  }}
                >
                  <ChevronLeftRoundedIcon />
                </IconButton>
              )}

              <Box
                component="img"
                src={activePhoto.src}
                alt={activePhoto.title}
                sx={{
                  maxWidth: '100%',
                  maxHeight: { xs: '62vh', md: '68vh' },
                  objectFit: 'contain',
                  borderRadius: 2,
                  boxShadow: '0 24px 64px rgba(0, 0, 0, 0.45)',
                }}
              />

              {filteredPhotos.length > 1 && (
                <IconButton
                  aria-label="Next photo"
                  onClick={showNext}
                  sx={{
                    position: 'absolute',
                    right: { xs: 8, md: 28 },
                    zIndex: 2,
                    width: 48,
                    height: 48,
                    color: '#FAF7F2',
                    backgroundColor: 'rgba(35, 28, 22, 0.6)',
                    border: '1px solid rgba(250, 247, 242, 0.22)',
                    '&:hover': { backgroundColor: 'rgba(200, 109, 81, 0.85)' },
                  }}
                >
                  <ChevronRightRoundedIcon />
                </IconButton>
              )}
            </Box>

            {/* Caption & Thumbnail Strip */}
            <Box
              sx={{
                px: { xs: 2.5, md: 4 },
                pt: 2,
                pb: { xs: 3, md: 3 },
                borderTop: '1px solid rgba(250, 247, 242, 0.08)',
                textAlign: 'center',
              }}
            >
              <Typography
                sx={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontSize: { xs: '1.5rem', md: '1.9rem' },
                  fontWeight: 500,
                  color: '#FAF7F2',
                  mb: 0.5,
                }}
              >
                {activePhoto.title}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: 'rgba(250, 247, 242, 0.72)',
                  maxWidth: 640,
                  mx: 'auto',
                  mb: { xs: 0, md: 2 },
                }}
              >
                {activePhoto.caption}
              </Typography>

              {/* Desktop Thumbnails */}
              <Box
                sx={{
                  display: { xs: 'none', md: 'flex' },
                  justifyContent: 'center',
                  gap: 1,
                  overflowX: 'auto',
                  pb: 0.5,
                }}
              >
                {filteredPhotos.map((photo, idx) => (
                  <Box
                    key={photo.id}
                    component="button"
                    type="button"
                    aria-label={`Jump to ${photo.title}`}
                    onClick={() => setLightboxIndex(idx)}
                    sx={{
                      width: 60,
                      height: 44,
                      p: 0,
                      borderRadius: 1,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border:
                        idx === lightboxIndex
                          ? '2px solid #C86D51'
                          : '2px solid transparent',
                      opacity: idx === lightboxIndex ? 1 : 0.45,
                      transition: 'all 200ms ease',
                      backgroundColor: 'transparent',
                      flexShrink: 0,
                      '&:hover': { opacity: 0.9 },
                    }}
                  >
                    <Box
                      component="img"
                      src={photo.src}
                      alt={photo.title}
                      sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Box>
                ))}
              </Box>
            </Box>
          </>
        )}
      </Dialog>
    </Box>
  );
}
