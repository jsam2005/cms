import React from 'react';
import { Box, BoxProps, SxProps, Theme } from '@mui/material';

interface BackgroundImageProps extends Omit<BoxProps, 'sx'> {
  imagePath?: string;
  fallbackGradient?: string;
  overlayOpacity?: number;
  children: React.ReactNode;
  sx?: SxProps<Theme>;
}

export const BackgroundImage: React.FC<BackgroundImageProps> = ({
  imagePath = '/assets/images/college-campus-bg.jpg',
  fallbackGradient = 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
  overlayOpacity = 0.4,
  children,
  sx,
  ...boxProps
}) => {
  return (
    <Box
      {...boxProps}
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `linear-gradient(rgba(0, 0, 0, ${overlayOpacity}), rgba(0, 0, 0, ${overlayOpacity})), url('${imagePath}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: fallbackGradient,
          opacity: 0.3,
          zIndex: 1,
        },
        // Fallback background if image fails to load
        '@media (max-width: 768px)': {
          backgroundAttachment: 'scroll', // Better performance on mobile
        },
        ...sx,
      }}
    >
      {children}
    </Box>
  );
};
