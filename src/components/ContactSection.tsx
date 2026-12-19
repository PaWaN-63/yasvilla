import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import InstagramIcon from '@mui/icons-material/Instagram';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import hostsPhoto from '../assets/hosts-girish-bhumika.jpg';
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
                borderRadius: 3,
                backgroundColor: '#FAF7F2',
                border: '1px solid rgba(74, 55, 40, 0.1)',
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
                      boxShadow: '0 14px 34px rgba(47, 34, 24, 0.14)',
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
                        fontSize: { xs: '1.9rem', sm: '2.1rem' },
                        lineHeight: 1.15,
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
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
                  {VILLA_CONFIG.hosts.map((host) => (
                    <Box
                      key={host.name}
                      sx={{
                        p: 2.25,
                        borderRadius: 2.5,
                        backgroundColor: '#F1ECE4',
                        border: '1px solid rgba(74, 55, 40, 0.08)',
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
                              px: 2.5,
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
            </Paper>
          </Grid>

          {/* Right Column: Location & Google Maps Card */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              id="location"
              elevation={0}
              sx={{
                height: '100%',
                p: { xs: 3, sm: 4 },
                borderRadius: 3,
                backgroundColor: '#231C16',
                color: '#FAF7F2',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                scrollMarginTop: { xs: 80, md: 96 },
              }}
            >
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
                  <LocationOnOutlinedIcon sx={{ color: '#C86D51', fontSize: 24 }} />
                  <Typography
                    variant="overline"
                    sx={{ color: 'rgba(250, 247, 242, 0.72)', letterSpacing: '0.18em' }}
                  >
                    Location & Directions
                  </Typography>
                </Box>

                <Typography
                  variant="h3"
                  sx={{
                    color: '#FAF7F2',
                    fontSize: { xs: '1.85rem', sm: '2.25rem' },
                    lineHeight: 1.2,
                    mb: 1.25,
                  }}
                >
                  {VILLA_CONFIG.location.addressLine1}
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    color: 'rgba(250, 247, 242, 0.82)',
                    fontWeight: 400,
                    fontSize: { xs: '1.2rem', sm: '1.35rem' },
                    mb: 3.5,
                  }}
                >
                  {VILLA_CONFIG.location.addressLine2}
                </Typography>

                <Box component="ul" sx={{ m: 0, pl: 2.5, mb: 4 }}>
                  {VILLA_CONFIG.location.highlights.map((item) => (
                    <Typography
                      key={item}
                      component="li"
                      variant="body1"
                      sx={{
                        color: 'rgba(250, 247, 242, 0.78)',
                        fontSize: '0.96rem',
                        lineHeight: 1.7,
                        mb: 1.5,
                        '&::marker': { color: '#C86D51' },
                      }}
                    >
                      {item}
                    </Typography>
                  ))}
                </Box>
              </Box>

              <Box>
                <Typography
                  variant="body2"
                  sx={{ color: 'rgba(250, 247, 242, 0.6)', mb: 2.5 }}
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
                    boxShadow: 'none',
                    '&:hover': {
                      backgroundColor: '#B15A3F',
                      boxShadow: '0 8px 20px rgba(200, 109, 81, 0.28)',
                    },
                  }}
                >
                  Open in Google Maps
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
