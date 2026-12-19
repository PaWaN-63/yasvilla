import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import AcUnitOutlinedIcon from '@mui/icons-material/AcUnitOutlined';
import BathtubOutlinedIcon from '@mui/icons-material/BathtubOutlined';
import DeckOutlinedIcon from '@mui/icons-material/DeckOutlined';
import DirectionsCarOutlinedIcon from '@mui/icons-material/DirectionsCarOutlined';
import KitchenOutlinedIcon from '@mui/icons-material/KitchenOutlined';
import LocalFireDepartmentOutlinedIcon from '@mui/icons-material/LocalFireDepartmentOutlined';
import ParkOutlinedIcon from '@mui/icons-material/ParkOutlined';
import PoolOutlinedIcon from '@mui/icons-material/PoolOutlined';
import RestaurantOutlinedIcon from '@mui/icons-material/RestaurantOutlined';
import SpeakerOutlinedIcon from '@mui/icons-material/SpeakerOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import WifiOutlinedIcon from '@mui/icons-material/WifiOutlined';
import { AmenityIconKey, VILLA_CONFIG } from '../config/villaConfig';

const ICON_MAP: Record<AmenityIconKey, ReactNode> = {
  pool: <PoolOutlinedIcon />,
  garden: <ParkOutlinedIcon />,
  deck: <DeckOutlinedIcon />,
  ac: <AcUnitOutlinedIcon />,
  wifi: <WifiOutlinedIcon />,
  kitchen: <KitchenOutlinedIcon />,
  caretaker: <SupportAgentOutlinedIcon />,
  parking: <DirectionsCarOutlinedIcon />,
  bathtub: <BathtubOutlinedIcon />,
  dining: <RestaurantOutlinedIcon />,
  firepit: <LocalFireDepartmentOutlinedIcon />,
  sound: <SpeakerOutlinedIcon />,
};

export default function AmenitiesSection() {
  const enabledAmenities = VILLA_CONFIG.amenities.filter((item) => item.enabled);

  return (
    <Box
      id="amenities"
      component="section"
      sx={{
        backgroundColor: 'background.default',
        py: { xs: 9, sm: 11, md: 14 },
        scrollMarginTop: { xs: 68, md: 80 },
      }}
    >
      <Container maxWidth="lg">
        {/* Centered Editorial Header */}
        <Box sx={{ textAlign: 'center', maxWidth: 640, mx: 'auto', mb: { xs: 5, md: 7 } }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.5,
              mb: 1.5,
            }}
          >
            <Box sx={{ width: 24, height: 1, backgroundColor: 'secondary.main' }} />
            <Typography variant="overline">Thoughtful Comforts</Typography>
            <Box sx={{ width: 24, height: 1, backgroundColor: 'secondary.main' }} />
          </Box>
          <Typography
            variant="h2"
            sx={{
              color: 'primary.main',
              fontSize: { xs: '2.25rem', sm: '2.75rem', md: '3.15rem' },
              mb: 2,
            }}
          >
            Amenities & Spaces
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Everything you need for an effortless stay — curated with natural materials, modern connectivity, and discreet care.
          </Typography>
        </Box>

        {/* Responsive Amenities Grid: xs=6 sm=4 md=3 */}
        <Grid container spacing={{ xs: 1.75, sm: 2.5, md: 3 }}>
          {enabledAmenities.map((amenity) => (
            <Grid key={amenity.id} size={{ xs: 6, sm: 4, md: 3 }}>
              <Paper
                elevation={0}
                sx={{
                  height: '100%',
                  p: { xs: 2.25, sm: 2.75, md: 3 },
                  borderRadius: 3,
                  backgroundColor: '#F1ECE4',
                  border: '1px solid rgba(74, 55, 40, 0.08)',
                  transition: 'all 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': {
                    backgroundColor: '#FAF7F2',
                    borderColor: 'rgba(200, 109, 81, 0.42)',
                    transform: 'translateY(-3px)',
                    boxShadow: '0 14px 32px rgba(47, 34, 24, 0.08)',
                  },
                  '&:hover .amenity-icon-wrap': {
                    backgroundColor: '#4A634E',
                    color: '#FAF7F2',
                  },
                }}
              >
                <Box
                  className="amenity-icon-wrap"
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2.5,
                    backgroundColor: 'rgba(74, 99, 78, 0.11)',
                    color: 'secondary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2.25,
                    transition: 'all 260ms ease',
                  }}
                >
                  {ICON_MAP[amenity.icon]}
                </Box>

                <Typography
                  variant="h6"
                  sx={{
                    color: 'primary.main',
                    fontSize: { xs: '0.94rem', sm: '1rem' },
                    fontWeight: 600,
                    lineHeight: 1.3,
                    mb: 0.75,
                  }}
                >
                  {amenity.label}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    fontSize: { xs: '0.78rem', sm: '0.84rem' },
                    lineHeight: 1.6,
                  }}
                >
                  {amenity.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
