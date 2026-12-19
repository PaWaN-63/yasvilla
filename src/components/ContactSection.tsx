import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import DirectionsCarOutlinedIcon from '@mui/icons-material/DirectionsCarOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import FlightTakeoffOutlinedIcon from '@mui/icons-material/FlightTakeoffOutlined';
import InstagramIcon from '@mui/icons-material/Instagram';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import hostsPhoto from '../assets/hosts-girish-bhumika.jpg';
import { STORY_PHOTO } from '../config/assets';
import { VILLA_CONFIG } from '../config/villaConfig';

export default function ContactSection() {
  return (
    <Box
      id="contact"
      component="section"
      sx={{
        backgroundColor: '#F1ECE4',
        py: { xs: 9, sm: 11, md: 14 },
        scrollMarginTop: { xs: 68, md: 80 },
      }}
    >
      <Container maxWidth="lg">
        {/* Section Intro */}
        <Box sx={{ maxWidth: 620, mb: { xs: 5, md: 7 } }}>
          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
            <Box sx={{ width: 28, height: 1, backgroundColor: 'secondary.main' }} />
            <Typography variant="overline">Direct Reservations</Typography>
          </Box>
          <Typography
            variant="h2"
            sx={{
              color: 'primary.main',
              fontSize: { xs: '2.25rem', sm: '2.75rem', md: '3.15rem' },
              mb: 1.5,
            }}
          >
            Begin Your Stay at YasVilla
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Reach out directly to our hosts for transparent rates, flexible check-in requests, and personalized stay planning.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 3.5, md: 4 }} alignItems="stretch">
          {/* Left Column: Meet Your Hosts & Direct Call Card */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              elevation={0}
              sx={{
                height: '100%',
                p: { xs: 3, sm: 4 },
                borderRadius: 3.5,
                backgroundColor: '#FAF7F2',
                border: '1px solid rgba(74, 55, 40, 0.1)',
                boxShadow: '0 16px 42px rgba(47, 34, 24, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <Box>
                {/* Meet Your Hosts Header with Medium-Large Portrait */}
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: 'center',
                    textAlign: { xs: 'center', sm: 'left' },
                    gap: { xs: 2.25, sm: 3 },
                    mb: 3.5,
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: 164, sm: 168, md: 176 },
                      height: { xs: 164, sm: 168, md: 176 },
                      borderRadius: 3.5,
                      overflow: 'hidden',
                      flexShrink: 0,
                      border: '3px solid #F1ECE4',
                      boxShadow: '0 14px 32px rgba(47, 34, 24, 0.14)',
                      backgroundColor: '#E4DCCE',
                    }}
                  >
                    <Box
                      component="img"
                      src={hostsPhoto}
                      alt="Girish and Bhumika, hosts of YasVilla"
                      loading="lazy"
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center 22%',
                        display: 'block',
                      }}
                    />
                  </Box>

                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      variant="overline"
                      sx={{ display: 'block', lineHeight: 1.25, mb: 0.75 }}
                    >
                      Meet Your Hosts
                    </Typography>
                    <Typography
                      variant="h3"
                      sx={{
                        color: 'primary.main',
                        fontSize: { xs: '1.9rem', sm: '2.15rem' },
                        lineHeight: 1.12,
                        mb: 1.25,
                      }}
                    >
                      {VILLA_CONFIG.contact.hostName}
                    </Typography>
                    <Chip
                      size="small"
                      label={VILLA_CONFIG.brand.bookingStatus}
                      sx={{
                        backgroundColor: 'rgba(74, 99, 78, 0.14)',
                        color: 'secondary.dark',
                        fontWeight: 600,
                        fontSize: '0.72rem',
                        letterSpacing: '0.04em',
                        height: 26,
                      }}
                    />
                  </Box>
                </Box>

                {/* Host Phone Cards (Call only) */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75 }}>
                  {VILLA_CONFIG.hosts.map((host) => (
                    <Box
                      key={host.name}
                      sx={{
                        p: 2.25,
                        borderRadius: 2.5,
                        backgroundColor: '#F1ECE4',
                        border: '1px solid rgba(74, 55, 40, 0.08)',
                        transition: 'border-color 220ms ease, box-shadow 220ms ease',
                        '&:hover': {
                          borderColor: 'rgba(200, 109, 81, 0.36)',
                          boxShadow: '0 8px 20px rgba(47, 34, 24, 0.06)',
                        },
                      }}
                    >
                      <Grid container spacing={1.5} alignItems="center" justifyContent="space-between">
                        <Grid size={{ xs: 12, sm: 'auto' }}>
                          <Typography
                            variant="caption"
                            sx={{ color: 'text.secondary', display: 'block', lineHeight: 1.2 }}
                          >
                            {host.role}
                          </Typography>
                          <Typography
                            sx={{ fontWeight: 700, color: 'primary.main', fontSize: '1.05rem', mt: 0.25 }}
                          >
                            {host.name}
                          </Typography>
                          <Typography
                            component="a"
                            href={host.phoneHref}
                            sx={{
                              color: 'text.primary',
                              textDecoration: 'none',
                              fontSize: '0.94rem',
                              fontWeight: 500,
                              '&:hover': { color: '#C86D51' },
                            }}
                          >
                            {host.phoneDisplay}
                          </Typography>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 'auto' }}>
                          <Button
                            component="a"
                            href={host.phoneHref}
                            variant="contained"
                            size="small"
                            startIcon={<PhoneOutlinedIcon fontSize="small" />}
                            sx={{
                              minHeight: 44,
                              px: 2.75,
                              width: { xs: '100%', sm: 'auto' },
                              backgroundColor: '#C86D51',
                              color: '#FAF7F2',
                              fontSize: '0.84rem',
                              fontWeight: 600,
                              boxShadow: 'none',
                              '&:hover': {
                                backgroundColor: '#B15A3F',
                                boxShadow: '0 6px 16px rgba(200, 109, 81, 0.26)',
                              },
                            }}
                          >
                            Call
                          </Button>
                        </Grid>
                      </Grid>
                    </Box>
                  ))}
                </Box>
              </Box>

              <Box>
                <Divider sx={{ my: 3 }} />

                {/* Secondary Contact Info */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {/* Instagram */}
                  <Box
                    component="a"
                    href={VILLA_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      textDecoration: 'none',
                      color: 'inherit',
                      '&:hover .contact-value': { color: '#C86D51' },
                    }}
                  >
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        backgroundColor: 'rgba(200, 109, 81, 0.12)',
                        color: '#C86D51',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <InstagramIcon fontSize="small" />
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                        Instagram
                      </Typography>
                      <Typography
                        className="contact-value"
                        sx={{
                          fontWeight: 600,
                          color: 'primary.main',
                          transition: 'color 200ms ease',
                        }}
                      >
                        {VILLA_CONFIG.contact.instagramHandle}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Email */}
                  <Box
                    component="a"
                    href={`mailto:${VILLA_CONFIG.contact.email}`}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      textDecoration: 'none',
                      color: 'inherit',
                      '&:hover .contact-value': { color: '#C86D51' },
                    }}
                  >
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        backgroundColor: 'rgba(74, 55, 40, 0.08)',
                        color: 'primary.main',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <EmailOutlinedIcon fontSize="small" />
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                        Host Email
                      </Typography>
                      <Typography
                        className="contact-value"
                        sx={{
                          fontWeight: 600,
                          color: 'primary.main',
                          transition: 'color 200ms ease',
                          wordBreak: 'break-word',
                        }}
                      >
                        {VILLA_CONFIG.contact.email}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Check-in / Check-out */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        backgroundColor: 'rgba(74, 99, 78, 0.12)',
                        color: 'secondary.main',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <AccessTimeOutlinedIcon fontSize="small" />
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                        Check-in / Check-out
                      </Typography>
                      <Typography sx={{ fontWeight: 600, color: 'primary.main', fontSize: '0.94rem' }}>
                        From {VILLA_CONFIG.contact.checkIn} · Until {VILLA_CONFIG.contact.checkOut}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Paper>
          </Grid>

          {/* Right Column: Rich Editorial Location & Directions Card */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              id="location"
              elevation={0}
              sx={{
                height: '100%',
                borderRadius: 3.5,
                overflow: 'hidden',
                backgroundColor: '#231C16',
                color: '#FAF7F2',
                boxShadow: '0 16px 42px rgba(35, 28, 22, 0.16)',
                display: 'flex',
                flexDirection: 'column',
                scrollMarginTop: { xs: 80, md: 96 },
              }}
            >
              {/* Top Villa Entrance Visual Preview */}
              {STORY_PHOTO && (
                <Box
                  sx={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16 / 9',
                    overflow: 'hidden',
                    backgroundColor: '#16110D',
                    flexShrink: 0,
                  }}
                >
                  <Box
                    component="img"
                    src={STORY_PHOTO.src}
                    alt="YasVilla entrance at Tippasandra Hand Post"
                    loading="lazy"
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      transition: 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
                      '&:hover': { transform: 'scale(1.04)' },
                    }}
                  />
                  <Box
                    aria-hidden="true"
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(22,17,13,0.08) 0%, rgba(35,28,22,0.18) 55%, rgba(35,28,22,0.92) 100%)',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 18,
                      left: 18,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.75,
                      px: 1.75,
                      py: 0.7,
                      borderRadius: 999,
                      backgroundColor: 'rgba(35, 28, 22, 0.72)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid rgba(250, 247, 242, 0.18)',
                    }}
                  >
                    <LocationOnOutlinedIcon sx={{ color: '#C86D51', fontSize: 16 }} />
                    <Typography
                      variant="overline"
                      sx={{
                        color: '#FAF7F2',
                        fontSize: '0.64rem',
                        letterSpacing: '0.16em',
                        lineHeight: 1,
                      }}
                    >
                      Location & Directions
                    </Typography>
                  </Box>
                </Box>
              )}

              {/* Location Content Body */}
              <Box
                sx={{
                  p: { xs: 3, sm: 4 },
                  pt: { xs: 2.5, sm: 3 },
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  <Typography
                    variant="h3"
                    sx={{
                      color: '#FAF7F2',
                      fontSize: { xs: '1.85rem', sm: '2.2rem' },
                      lineHeight: 1.16,
                      mb: 0.75,
                    }}
                  >
                    {VILLA_CONFIG.location.addressLine1}
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      color: 'rgba(250, 247, 242, 0.78)',
                      fontSize: { xs: '1rem', sm: '1.08rem' },
                      mb: 3,
                    }}
                  >
                    {VILLA_CONFIG.location.addressLine2}
                  </Typography>

                  {/* Compact Key Highlight Tiles */}
                  <Grid container spacing={1.5} sx={{ mb: 3 }}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box
                        sx={{
                          p: 2,
                          height: '100%',
                          borderRadius: 2.5,
                          backgroundColor: 'rgba(250, 247, 242, 0.06)',
                          border: '1px solid rgba(250, 247, 242, 0.1)',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 1.5,
                        }}
                      >
                        <FlightTakeoffOutlinedIcon
                          sx={{ color: '#C86D51', fontSize: 20, mt: 0.2, flexShrink: 0 }}
                        />
                        <Box>
                          <Typography
                            sx={{
                              color: '#FAF7F2',
                              fontWeight: 600,
                              fontSize: '0.94rem',
                              lineHeight: 1.25,
                            }}
                          >
                            1.5 hr drive
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: 'rgba(250, 247, 242, 0.66)', display: 'block', mt: 0.25 }}
                          >
                            To the airport
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box
                        sx={{
                          p: 2,
                          height: '100%',
                          borderRadius: 2.5,
                          backgroundColor: 'rgba(250, 247, 242, 0.06)',
                          border: '1px solid rgba(250, 247, 242, 0.1)',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 1.5,
                        }}
                      >
                        <DirectionsCarOutlinedIcon
                          sx={{ color: '#8BAA8F', fontSize: 20, mt: 0.2, flexShrink: 0 }}
                        />
                        <Box>
                          <Typography
                            sx={{
                              color: '#FAF7F2',
                              fontWeight: 600,
                              fontSize: '0.94rem',
                              lineHeight: 1.25,
                            }}
                          >
                            Hassan Highway
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: 'rgba(250, 247, 242, 0.66)', display: 'block', mt: 0.25 }}
                          >
                            Just off Kunigal Bypass
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>

                <Box>
                  <Typography
                    variant="body2"
                    sx={{ color: 'rgba(250, 247, 242, 0.58)', mb: 2, fontSize: '0.84rem' }}
                  >
                    {VILLA_CONFIG.location.coordinatesNote}
                  </Typography>
                  <Button
                    component="a"
                    href={VILLA_CONFIG.location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="contained"
                    fullWidth
                    endIcon={<OpenInNewRoundedIcon fontSize="small" />}
                    sx={{
                      minHeight: 52,
                      backgroundColor: '#C86D51',
                      color: '#FAF7F2',
                      fontWeight: 600,
                      boxShadow: '0 8px 22px rgba(200, 109, 81, 0.26)',
                      '&:hover': {
                        backgroundColor: '#B15A3F',
                        boxShadow: '0 12px 26px rgba(200, 109, 81, 0.34)',
                        transform: 'translateY(-1px)',
                      },
                    }}
                  >
                    Open in Google Maps
                  </Button>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
