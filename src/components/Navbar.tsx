import { useEffect, useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import Chip from '@mui/material/Chip';
import InstagramIcon from '@mui/icons-material/Instagram';
import VillaLogo from './VillaLogo';
import { VILLA_CONFIG, buildWhatsAppUrl } from '../config/villaConfig';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ids = VILLA_CONFIG.navLinks.map((l) => l.href.replace('#', ''));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: scrolled ? 'rgba(250, 247, 242, 0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(74, 55, 40, 0.1)'
            : '1px solid rgba(250, 247, 242, 0.12)',
          transition:
            'background-color 320ms ease, backdrop-filter 320ms ease, border-color 320ms ease, color 320ms ease',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 68, md: 82 },
            }}
          >
            <Grid container alignItems="center" justifyContent="space-between" sx={{ width: '100%' }}>
              {/* Brand Logo & Wordmark */}
              <Grid size={{ xs: 'auto' }}>
                <Box
                  component="a"
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: { xs: 1.1, md: 1.35 },
                    textDecoration: 'none',
                    color: scrolled ? 'primary.main' : '#FAF7F2',
                    transition: 'color 260ms ease',
                    minHeight: 44,
                  }}
                >
                  <VillaLogo
                    size={{ xs: 42, md: 48 }}
                    borderColor={
                      scrolled ? 'rgba(74, 55, 40, 0.2)' : 'rgba(250, 247, 242, 0.55)'
                    }
                    elevation={!scrolled}
                  />
                  <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: '"Cormorant Garamond", Georgia, serif',
                        fontSize: { xs: '1.6rem', md: '1.85rem' },
                        fontWeight: 600,
                        letterSpacing: '0.02em',
                        lineHeight: 0.95,
                        color: scrolled ? 'primary.main' : '#FAF7F2',
                        textShadow: scrolled ? 'none' : '0 1px 12px rgba(22, 17, 13, 0.38)',
                        transition: 'color 260ms ease, text-shadow 260ms ease',
                      }}
                    >
                      {VILLA_CONFIG.brand.name}
                      <Box component="span" sx={{ color: '#C86D51', ml: 0.2 }}>
                        .
                      </Box>
                    </Typography>
                    <Typography
                      component="span"
                      sx={{
                        fontSize: '0.62rem',
                        fontWeight: 500,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: scrolled ? 'secondary.main' : 'rgba(250, 247, 242, 0.8)',
                        mt: 0.35,
                      }}
                    >
                      {VILLA_CONFIG.brand.stayType}
                    </Typography>
                  </Box>
                </Box>
              </Grid>

              {/* Desktop Navigation Links */}
              <Grid size={{ xs: 'auto' }} sx={{ display: { xs: 'none', md: 'block' } }}>
                <Box
                  component="nav"
                  aria-label="Primary navigation"
                  sx={{ display: 'flex', alignItems: 'center', gap: { md: 3, lg: 4 } }}
                >
                  {VILLA_CONFIG.navLinks.map((link) => {
                    const isActive = scrolled && activeSection === link.href;
                    return (
                      <Typography
                        key={link.href}
                        component="a"
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(link.href);
                        }}
                        sx={{
                          position: 'relative',
                          textDecoration: 'none',
                          fontSize: '0.86rem',
                          fontWeight: isActive ? 600 : 500,
                          letterSpacing: '0.05em',
                          color: isActive
                            ? '#C86D51'
                            : scrolled
                              ? 'primary.main'
                              : 'rgba(250, 247, 242, 0.92)',
                          transition: 'color 220ms ease',
                          py: 0.75,
                          '&::after': {
                            content: '""',
                            position: 'absolute',
                            left: 0,
                            bottom: 2,
                            width: '100%',
                            height: '1px',
                            backgroundColor: '#C86D51',
                            transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                            transformOrigin: isActive ? 'left' : 'right',
                            transition: 'transform 260ms ease',
                          },
                          '&:hover': {
                            color: scrolled ? '#C86D51' : '#FFFFFF',
                          },
                          '&:hover::after': {
                            transform: 'scaleX(1)',
                            transformOrigin: 'left',
                          },
                        }}
                      >
                        {link.label}
                      </Typography>
                    );
                  })}
                </Box>
              </Grid>

              {/* Desktop CTA & Mobile Menu Toggle */}
              <Grid size={{ xs: 'auto' }}>
                <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                  <Button
                    variant="contained"
                    onClick={() => handleNavClick('#contact')}
                    sx={{
                      backgroundColor: '#C86D51',
                      color: '#FAF7F2',
                      px: 3,
                      py: 1.1,
                      fontSize: '0.85rem',
                      fontWeight: 500,
                      letterSpacing: '0.04em',
                      boxShadow: scrolled ? '0 4px 14px rgba(200, 109, 81, 0.24)' : 'none',
                      '&:hover': {
                        backgroundColor: '#B15A3F',
                        transform: 'translateY(-1px)',
                        boxShadow: '0 8px 20px rgba(200, 109, 81, 0.3)',
                      },
                    }}
                  >
                    Reserve / Inquire
                  </Button>
                </Box>

                <IconButton
                  aria-label="Open navigation menu"
                  onClick={() => setMobileOpen(true)}
                  sx={{
                    display: { xs: 'inline-flex', md: 'none' },
                    width: 48,
                    height: 48,
                    color: scrolled ? 'primary.main' : '#FAF7F2',
                    border: scrolled
                      ? '1px solid rgba(74, 55, 40, 0.14)'
                      : '1px solid rgba(250, 247, 242, 0.28)',
                    borderRadius: 2,
                  }}
                >
                  <MenuRoundedIcon />
                </IconButton>
              </Grid>
            </Grid>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer Menu */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 'min(86vw, 340px)',
              backgroundColor: '#FAF7F2',
              px: 3,
              py: 2.5,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            },
          },
        }}
      >
        <Box>
          <Grid container alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
            <Grid size="auto">
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25 }}>
                <VillaLogo size={46} borderColor="rgba(74, 55, 40, 0.2)" />
                <Box>
                  <Typography
                    sx={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontSize: '1.65rem',
                      fontWeight: 600,
                      color: 'primary.main',
                      lineHeight: 1,
                    }}
                  >
                    {VILLA_CONFIG.brand.name}
                    <Box component="span" sx={{ color: '#C86D51', ml: 0.2 }}>
                      .
                    </Box>
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: 'secondary.main',
                      fontWeight: 600,
                      fontSize: '0.62rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {VILLA_CONFIG.brand.stayType}
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size="auto">
              <IconButton
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                sx={{ width: 48, height: 48, color: 'primary.main' }}
              >
                <CloseRoundedIcon />
              </IconButton>
            </Grid>
          </Grid>

          <Chip
            size="small"
            label={VILLA_CONFIG.brand.bookingStatus}
            sx={{
              mb: 2,
              backgroundColor: 'rgba(74, 99, 78, 0.14)',
              color: 'secondary.dark',
              fontWeight: 600,
              fontSize: '0.72rem',
              letterSpacing: '0.06em',
            }}
          />

          <Divider sx={{ mb: 2 }} />

          <List disablePadding>
            {VILLA_CONFIG.navLinks.map((link) => (
              <ListItem key={link.href} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => handleNavClick(link.href)}
                  sx={{
                    minHeight: 52,
                    borderRadius: 2,
                    px: 1.5,
                    '&:hover': {
                      backgroundColor: '#F1ECE4',
                    },
                  }}
                >
                  <ListItemText
                    primary={link.label}
                    slotProps={{
                      primary: {
                        sx: {
                          fontFamily: '"Cormorant Garamond", Georgia, serif',
                          fontSize: '1.5rem',
                          fontWeight: 500,
                          color: 'primary.main',
                        },
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Button
            variant="contained"
            fullWidth
            onClick={() => handleNavClick('#contact')}
            sx={{
              mt: 3,
              minHeight: 50,
              backgroundColor: '#C86D51',
              color: '#FAF7F2',
              '&:hover': { backgroundColor: '#B15A3F' },
            }}
          >
            Reserve / Inquire
          </Button>
        </Box>

        <Box sx={{ pt: 3 }}>
          <Divider sx={{ mb: 2 }} />
          <Typography variant="overline" sx={{ display: 'block', mb: 1.5 }}>
            Contact Hosts
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
            {VILLA_CONFIG.hosts.map((host) => (
              <Grid key={host.name} container spacing={1} alignItems="center">
                <Grid size={6}>
                  <Button
                    component="a"
                    href={host.phoneHref}
                    variant="outlined"
                    fullWidth
                    startIcon={<PhoneRoundedIcon fontSize="small" />}
                    sx={{
                      minHeight: 44,
                      px: 1,
                      borderColor: 'rgba(74, 55, 40, 0.24)',
                      color: 'primary.main',
                      fontSize: '0.8rem',
                    }}
                  >
                    {host.name}
                  </Button>
                </Grid>
                <Grid size={6}>
                  <Button
                    component="a"
                    href={buildWhatsAppUrl(undefined, host.whatsappNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="contained"
                    fullWidth
                    startIcon={<WhatsAppIcon fontSize="small" />}
                    sx={{
                      minHeight: 44,
                      px: 1,
                      backgroundColor: '#4A634E',
                      color: '#FAF7F2',
                      fontSize: '0.8rem',
                      '&:hover': { backgroundColor: '#3A4F3E' },
                    }}
                  >
                    WhatsApp
                  </Button>
                </Grid>
              </Grid>
            ))}
          </Box>
          <Button
            component="a"
            href={VILLA_CONFIG.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="text"
            fullWidth
            startIcon={<InstagramIcon fontSize="small" />}
            sx={{ mt: 1.5, color: 'text.secondary', fontSize: '0.82rem' }}
          >
            {VILLA_CONFIG.contact.instagramHandle}
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
