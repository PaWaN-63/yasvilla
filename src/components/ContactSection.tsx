import { FormEvent, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Snackbar from '@mui/material/Snackbar';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import Chip from '@mui/material/Chip';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import InstagramIcon from '@mui/icons-material/Instagram';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import hostsPhoto from '../assets/hosts-girish-bhumika.jpg';
import { VILLA_CONFIG, buildWhatsAppUrl } from '../config/villaConfig';

interface InquiryFormState {
  fullName: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  checkIn?: string;
  checkOut?: string;
}

const INITIAL_FORM: InquiryFormState = {
  fullName: '',
  phone: '',
  email: '',
  checkIn: '',
  checkOut: '',
  guests: '2',
  message: '',
};

const todayIso = () => new Date().toISOString().split('T')[0];

export default function ContactSection() {
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<InquiryFormState | null>(null);
  const [toastOpen, setToastOpen] = useState(false);

  const updateField = <K extends keyof InquiryFormState>(key: K, value: InquiryFormState[K]) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'checkIn' && prev.checkOut && value && prev.checkOut <= value) {
        next.checkOut = '';
      }
      return next;
    });
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (key === 'checkIn' && errors.checkOut) {
      setErrors((prev) => ({ ...prev, checkOut: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.checkIn && form.checkOut && form.checkOut <= form.checkIn) {
      nextErrors.checkOut = 'Check-out must be after check-in.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildInquiryMessage = (data: InquiryFormState): string => {
    const lines = [
      `Hello YasVilla! I would like to inquire about booking a stay.`,
      ``,
      `Name: ${data.fullName.trim()}`,
      `Phone: ${data.phone.trim()}`,
      data.email.trim() ? `Email: ${data.email.trim()}` : null,
      data.checkIn ? `Check-in: ${data.checkIn}` : null,
      data.checkOut ? `Check-out: ${data.checkOut}` : null,
      `Guests: ${data.guests}`,
      data.message.trim() ? `Notes: ${data.message.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedData(form);
    setToastOpen(true);
  };

  const handleSendViaWhatsApp = () => {
    if (!validate()) return;
    window.open(buildWhatsAppUrl(buildInquiryMessage(form)), '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setSubmittedData(null);
    setForm(INITIAL_FORM);
    setErrors({});
  };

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
            Book directly with our hosts for transparent rates, flexible check-in requests, and personalized stay planning.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 4, md: 5 }} alignItems="stretch">
          {/* Left Column: Direct Contact Details & Location Card */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              id="location"
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: 3,
                scrollMarginTop: { xs: 80, md: 96 },
              }}
            >
              {/* Host Contact Card */}
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, sm: 3.5 },
                  borderRadius: 3,
                  backgroundColor: '#FAF7F2',
                  border: '1px solid rgba(74, 55, 40, 0.1)',
                }}
              >
                {/* Meet the Hosts Header with Portrait */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: { xs: 2, sm: 2.25 },
                    mb: 3,
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: 84, sm: 92 },
                      height: { xs: 84, sm: 92 },
                      borderRadius: '50%',
                      overflow: 'hidden',
                      flexShrink: 0,
                      border: '2.5px solid #F1ECE4',
                      boxShadow: '0 8px 22px rgba(47, 34, 24, 0.14)',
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
                        objectPosition: 'center 25%',
                        display: 'block',
                      }}
                    />
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="overline" sx={{ display: 'block', lineHeight: 1.2, mb: 0.5 }}>
                      Meet Your Hosts
                    </Typography>
                    <Typography
                      variant="h4"
                      sx={{
                        color: 'primary.main',
                        fontSize: { xs: '1.55rem', sm: '1.75rem' },
                        lineHeight: 1.15,
                        mb: 1,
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
                        fontSize: '0.68rem',
                        letterSpacing: '0.04em',
                        height: 24,
                      }}
                    />
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.25 }}>
                  {/* Both Hosts: Bhumika & Girish */}
                  {VILLA_CONFIG.hosts.map((host) => (
                    <Box
                      key={host.name}
                      sx={{
                        p: 2,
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
                            sx={{ fontWeight: 700, color: 'primary.main', fontSize: '1rem', mt: 0.2 }}
                          >
                            {host.name}
                          </Typography>
                          <Typography
                            component="a"
                            href={host.phoneHref}
                            sx={{
                              color: 'text.primary',
                              textDecoration: 'none',
                              fontSize: '0.9rem',
                              fontWeight: 500,
                              '&:hover': { color: '#C86D51' },
                            }}
                          >
                            {host.phoneDisplay}
                          </Typography>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 'auto' }}>
                          <Box sx={{ display: 'flex', gap: 1 }}>
                            <Button
                              component="a"
                              href={host.phoneHref}
                              variant="outlined"
                              size="small"
                              startIcon={<PhoneOutlinedIcon fontSize="small" />}
                              sx={{
                                minHeight: 40,
                                px: 1.75,
                                borderColor: 'rgba(74, 55, 40, 0.28)',
                                color: 'primary.main',
                                fontSize: '0.8rem',
                              }}
                            >
                              Call
                            </Button>
                            <Button
                              component="a"
                              href={buildWhatsAppUrl(undefined, host.whatsappNumber)}
                              target="_blank"
                              rel="noopener noreferrer"
                              variant="contained"
                              size="small"
                              startIcon={<WhatsAppIcon fontSize="small" />}
                              sx={{
                                minHeight: 40,
                                px: 1.75,
                                backgroundColor: '#4A634E',
                                color: '#FAF7F2',
                                fontSize: '0.8rem',
                                '&:hover': { backgroundColor: '#3A4F3E' },
                              }}
                            >
                              Chat
                            </Button>
                          </Box>
                        </Grid>
                      </Grid>
                    </Box>
                  ))}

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

              {/* Location & Google Maps Card */}
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, sm: 3.5 },
                  borderRadius: 3,
                  backgroundColor: '#231C16',
                  color: '#FAF7F2',
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.5 }}>
                    <LocationOnOutlinedIcon sx={{ color: '#C86D51', fontSize: 22 }} />
                    <Typography
                      variant="overline"
                      sx={{ color: 'rgba(250, 247, 242, 0.72)', letterSpacing: '0.18em' }}
                    >
                      Location & Privacy
                    </Typography>
                  </Box>

                  <Typography
                    variant="h5"
                    sx={{ color: '#FAF7F2', fontSize: '1.5rem', mb: 1 }}
                  >
                    {VILLA_CONFIG.location.addressLine1}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: 'rgba(250, 247, 242, 0.76)', mb: 2.25, lineHeight: 1.7 }}
                  >
                    {VILLA_CONFIG.location.addressLine2}
                  </Typography>

                  <Box component="ul" sx={{ m: 0, pl: 2.25, mb: 2.5 }}>
                    {VILLA_CONFIG.location.highlights.map((item) => (
                      <Typography
                        key={item}
                        component="li"
                        variant="body2"
                        sx={{
                          color: 'rgba(250, 247, 242, 0.7)',
                          fontSize: '0.82rem',
                          mb: 0.75,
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
                    variant="caption"
                    sx={{ display: 'block', color: 'rgba(250, 247, 242, 0.56)', mb: 2 }}
                  >
                    {VILLA_CONFIG.location.coordinatesNote}
                  </Typography>
                  <Button
                    component="a"
                    href={VILLA_CONFIG.location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outlined"
                    fullWidth
                    endIcon={<OpenInNewRoundedIcon fontSize="small" />}
                    sx={{
                      minHeight: 46,
                      color: '#FAF7F2',
                      borderColor: 'rgba(250, 247, 242, 0.34)',
                      '&:hover': {
                        borderColor: '#C86D51',
                        backgroundColor: 'rgba(200, 109, 81, 0.14)',
                      },
                    }}
                  >
                    Open in Google Maps
                  </Button>
                </Box>
              </Paper>
            </Box>
          </Grid>

          {/* Right Column: Guest Inquiry Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper
              elevation={0}
              sx={{
                height: '100%',
                p: { xs: 3, sm: 4, md: 5 },
                borderRadius: 3,
                backgroundColor: '#FAF7F2',
                border: '1px solid rgba(74, 55, 40, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              {submittedData ? (
                <Box sx={{ textAlign: 'center', py: { xs: 3, md: 5 }, maxWidth: 480, mx: 'auto' }}>
                  <CheckCircleOutlineRoundedIcon
                    sx={{ fontSize: 56, color: 'secondary.main', mb: 2 }}
                  />
                  <Typography variant="h3" sx={{ color: 'primary.main', mb: 1.5 }}>
                    Inquiry Prepared
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3.5 }}>
                    Thank you, <strong>{submittedData.fullName}</strong>. Send your details directly via WhatsApp or email so our hosts can confirm availability and tailored rates right away.
                  </Typography>

                  <Grid container spacing={2} justifyContent="center">
                    {VILLA_CONFIG.hosts.map((host) => (
                      <Grid key={host.name} size={{ xs: 12, sm: 6 }}>
                        <Button
                          component="a"
                          href={buildWhatsAppUrl(
                            buildInquiryMessage(submittedData),
                            host.whatsappNumber
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="contained"
                          fullWidth
                          startIcon={<WhatsAppIcon />}
                          sx={{
                            minHeight: 50,
                            backgroundColor: '#4A634E',
                            color: '#FAF7F2',
                            '&:hover': { backgroundColor: '#3A4F3E' },
                          }}
                        >
                          WhatsApp {host.name}
                        </Button>
                      </Grid>
                    ))}
                    <Grid size={12}>
                      <Button
                        component="a"
                        href={`mailto:${VILLA_CONFIG.contact.email}?subject=${encodeURIComponent(
                          `YasVilla Inquiry — ${submittedData.fullName}`
                        )}&body=${encodeURIComponent(buildInquiryMessage(submittedData))}`}
                        variant="outlined"
                        fullWidth
                        startIcon={<EmailOutlinedIcon />}
                        sx={{
                          minHeight: 48,
                          borderColor: 'primary.main',
                          color: 'primary.main',
                        }}
                      >
                        Send via Email
                      </Button>
                    </Grid>
                  </Grid>

                  <Button
                    variant="text"
                    onClick={handleReset}
                    sx={{ mt: 3, color: 'text.secondary' }}
                  >
                    Submit another inquiry
                  </Button>
                </Box>
              ) : (
                <Box component="form" onSubmit={handleSubmit} noValidate>
                  <Typography variant="overline" sx={{ display: 'block', mb: 1 }}>
                    Availability Request
                  </Typography>
                  <Typography
                    variant="h3"
                    sx={{
                      color: 'primary.main',
                      fontSize: { xs: '1.9rem', sm: '2.25rem' },
                      mb: 1,
                    }}
                  >
                    Plan Your Escape
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3.5 }}>
                    Share your preferred dates and group size — no payment required to check availability.
                  </Typography>

                  <Grid container spacing={2.5}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        required
                        label="Full Name"
                        placeholder="e.g. Aarav Mehta"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        error={Boolean(errors.fullName)}
                        helperText={errors.fullName}
                        autoComplete="name"
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        required
                        label="Phone / WhatsApp"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        error={Boolean(errors.phone)}
                        helperText={errors.phone}
                        autoComplete="tel"
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        label="Email Address"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        error={Boolean(errors.email)}
                        helperText={errors.email}
                        autoComplete="email"
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        select
                        label="Number of Guests"
                        value={form.guests}
                        onChange={(e) => updateField('guests', e.target.value)}
                      >
                        {['1', '2', '3', '4', '5', '6', '7', '8+'].map((num) => (
                          <MenuItem key={num} value={num}>
                            {num} {num === '1' ? 'Guest' : 'Guests'}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        label="Check-in Date"
                        type="date"
                        value={form.checkIn}
                        onChange={(e) => updateField('checkIn', e.target.value)}
                        error={Boolean(errors.checkIn)}
                        helperText={errors.checkIn}
                        slotProps={{
                          inputLabel: { shrink: true },
                          htmlInput: { min: todayIso() },
                        }}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        label="Check-out Date"
                        type="date"
                        value={form.checkOut}
                        onChange={(e) => updateField('checkOut', e.target.value)}
                        error={Boolean(errors.checkOut)}
                        helperText={errors.checkOut}
                        slotProps={{
                          inputLabel: { shrink: true },
                          htmlInput: { min: form.checkIn || todayIso() },
                        }}
                      />
                    </Grid>

                    <Grid size={12}>
                      <TextField
                        label="Special Requests or Occasion"
                        placeholder="Celebrating an anniversary, early check-in request, private chef interest..."
                        multiline
                        minRows={4}
                        value={form.message}
                        onChange={(e) => updateField('message', e.target.value)}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        endIcon={<SendRoundedIcon fontSize="small" />}
                        sx={{
                          minHeight: 52,
                          backgroundColor: '#C86D51',
                          color: '#FAF7F2',
                          fontWeight: 500,
                          boxShadow: '0 8px 22px rgba(200, 109, 81, 0.24)',
                          '&:hover': {
                            backgroundColor: '#B15A3F',
                            boxShadow: '0 12px 26px rgba(200, 109, 81, 0.32)',
                            transform: 'translateY(-1px)',
                          },
                        }}
                      >
                        Request Availability
                      </Button>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Button
                        type="button"
                        variant="outlined"
                        fullWidth
                        onClick={handleSendViaWhatsApp}
                        startIcon={<WhatsAppIcon fontSize="small" />}
                        sx={{
                          minHeight: 52,
                          borderColor: '#4A634E',
                          color: '#4A634E',
                          '&:hover': {
                            borderColor: '#3A4F3E',
                            backgroundColor: 'rgba(74, 99, 78, 0.08)',
                          },
                        }}
                      >
                        Quick Send on WhatsApp
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={toastOpen}
        autoHideDuration={5000}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setToastOpen(false)}
          severity="success"
          variant="filled"
          sx={{ backgroundColor: '#4A634E', color: '#FAF7F2', borderRadius: 2 }}
        >
          Your inquiry is ready! Choose WhatsApp or Email above to reach our hosts directly.
        </Alert>
      </Snackbar>
    </Box>
  );
}
