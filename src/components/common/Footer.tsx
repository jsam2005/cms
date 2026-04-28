import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Button,
} from '@mui/material';
import {
  School,
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  LocationOn,
  Phone,
  Email,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const quickLinks = [
  { title: 'Admissions', href: '#admissions' },
  { title: 'Financial Aid', href: '#financial-aid' },
  { title: 'Student Services', href: '#services' },
  { title: 'Events', href: '#events' },
  { title: 'Campus Tour', href: '#tour' },
  { title: 'Alumni', href: '#alumni' },
];

export const Footer: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ bgcolor: '#1A1A1A', color: 'white', py: 4, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <School sx={{ fontSize: 28, color: '#0172ff', mr: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#0172ff' }}>
                COLLEGE
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ mb: 2, opacity: 0.8, lineHeight: 1.6 }}>
              Empowering students with quality education and innovative learning experiences 
              to shape the leaders of tomorrow.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {[
                { icon: <Facebook />, color: '#1877F2' },
                { icon: <Twitter />, color: '#1DA1F2' },
                { icon: <Instagram />, color: '#E4405F' },
                { icon: <LinkedIn />, color: '#0077B5' },
              ].map((social, index) => (
                <IconButton
                  key={index}
                  size="small"
                  sx={{
                    bgcolor: social.color,
                    color: 'white',
                    '&:hover': { bgcolor: social.color, opacity: 0.8 },
                  }}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
              Quick Links
            </Typography>
            <Grid container spacing={1}>
              {quickLinks.map((link, index) => (
                <Grid item xs={6} key={index}>
                  <Button
                    color="inherit"
                    size="small"
                    sx={{
                      textAlign: 'left',
                      justifyContent: 'flex-start',
                      opacity: 0.8,
                      textTransform: 'none',
                      fontSize: '0.875rem',
                      p: 0.5,
                      '&:hover': { opacity: 1 },
                    }}
                  >
                    {link.title}
                  </Button>
                </Grid>
              ))}
            </Grid>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
              Contact Information
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1.5 }}>
              <LocationOn sx={{ mr: 1.5, color: '#0172ff', fontSize: 20 }} />
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                123 College Avenue<br />
                Education City, EC 12345
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
              <Phone sx={{ mr: 1.5, color: '#0172ff', fontSize: 20 }} />
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                +1 (555) 123-4567
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Email sx={{ mr: 1.5, color: '#0172ff', fontSize: 20 }} />
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                info@college.edu
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Box
          sx={{
            borderTop: '1px solid #333',
            mt: 3,
            pt: 2,
            textAlign: 'center',
          }}
        >
          <Typography variant="body2" sx={{ opacity: 0.6, fontSize: '0.875rem' }}>
            © 2024 College Management System. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};



