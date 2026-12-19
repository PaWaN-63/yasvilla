import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';
import logoSrc from '../assets/yasvilla-logo.jpg';

interface VillaLogoProps {
  size?: number | { xs?: number; sm?: number; md?: number; lg?: number };
  borderColor?: string;
  elevation?: boolean;
  sx?: SxProps<Theme>;
}

/**
 * Renders the circular YasVilla crest with outer corner masking so it sits
 * cleanly on both dark hero/footer surfaces and alabaster sand backgrounds.
 */
export default function VillaLogo({
  size = 44,
  borderColor = 'rgba(200, 109, 81, 0.32)',
  elevation = false,
  sx,
}: VillaLogoProps) {
  return (
    <Box
      sx={[
        {
          width: size,
          height: size,
          borderRadius: '50%',
          overflow: 'hidden',
          flexShrink: 0,
          backgroundColor: '#F6F2EA',
          border: `1.5px solid ${borderColor}`,
          boxShadow: elevation ? '0 10px 28px rgba(22, 17, 13, 0.28)' : 'none',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <Box
        component="img"
        src={logoSrc}
        alt="YasVilla — Bali Themed Stay"
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: 'scale(1.03)',
          display: 'block',
        }}
      />
    </Box>
  );
}
