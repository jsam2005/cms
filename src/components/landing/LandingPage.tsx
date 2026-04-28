import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
  Fab,
} from '@mui/material';
import {
  Engineering,
  Business,
  Science,
  Palette,
  Computer,
  ArrowUpward,
  PersonAdd,
  School,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { Header } from '../common/Header';
import { Footer } from '../common/Footer';

const programs = [
  {
    title: 'Engineering',
    description: 'Cutting-edge engineering programs with state-of-the-art facilities',
    icon: <Engineering sx={{ fontSize: 40, color: '#0172ff' }} />,
    color: '#0172ff',
  },
  {
    title: 'Business',
    description: 'Comprehensive business education for future leaders',
    icon: <Business sx={{ fontSize: 40, color: '#4CAF50' }} />,
    color: '#4CAF50',
  },
  {
    title: 'Computer Science',
    description: 'Advanced technology and programming courses',
    icon: <Computer sx={{ fontSize: 40, color: '#FF9800' }} />,
    color: '#FF9800',
  },
  {
    title: 'Arts & Sciences',
    description: 'Liberal arts education fostering critical thinking',
    icon: <Palette sx={{ fontSize: 40, color: '#9C27B0' }} />,
    color: '#9C27B0',
  },
  {
    title: 'Natural Sciences',
    description: 'Research-driven science programs and laboratories',
    icon: <Science sx={{ fontSize: 40, color: '#f44336' }} />,
    color: '#f44336',
  },
  {
    title: 'Education',
    description: 'Preparing the next generation of educators',
    icon: <School sx={{ fontSize: 40, color: '#2196F3' }} />,
    color: '#2196F3',
  },
];

const stats = [
  { number: '5000+', label: 'Students' },
  { number: '200+', label: 'Faculty' },
  { number: '50+', label: 'Programs' },
  { number: '95%', label: 'Success Rate' },
];


export const LandingPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApply = () => {
    navigate('/signup');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Header */}
      <Header showAuth={true} />

      {/* Hero Section */}
      <Box
        sx={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/assets/images/college-campus-bg.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          color: 'white',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 'bold',
                  mb: 2,
                  fontSize: { xs: '2rem', md: '3rem' },
                  lineHeight: 1.2,
                }}
              >
                Welcome to College Management System
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  mb: 2,
                  opacity: 0.9,
                  fontSize: { xs: '1.1rem', md: '1.3rem' },
                }}
              >
                Shaping Tomorrow's Leaders Through Excellence in Education
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  mb: 3,
                  fontSize: '1rem',
                  opacity: 0.8,
                  maxWidth: '600px',
                }}
              >
                Join our vibrant community of learners, innovators, and future leaders. 
                Experience world-class education with cutting-edge facilities, 
                expert faculty, and a commitment to academic excellence.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<PersonAdd />}
                  onClick={handleApply}
                  sx={{
                    bgcolor: '#0172ff',
                    px: 3,
                    py: 1.2,
                    fontSize: '1rem',
                    '&:hover': { bgcolor: '#0056cc' },
                  }}
                >
                  Apply Now
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Stats Section */}
      <Box sx={{ py: 4, bgcolor: '#f8f9fa' }}>
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            {stats.map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 'bold',
                      color: '#0172ff',
                      mb: 0.5,
                    }}
                  >
                    {stat.number}
                  </Typography>
                  <Typography variant="h6" color="text.secondary">
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Programs Section */}
      <Box sx={{ py: 5 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 'bold',
                mb: 1.5,
                color: '#1A1A1A',
              }}
            >
              Featured Programs
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ maxWidth: '600px', mx: 'auto' }}
            >
              Discover our comprehensive range of academic programs designed to 
              prepare you for success in your chosen field.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {programs.map((program, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: 4,
                    },
                  }}
                >
                  <CardContent sx={{ p: 3, textAlign: 'center' }}>
                    <Box sx={{ mb: 2 }}>
                      {program.icon}
                    </Box>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 'bold',
                        mb: 1.5,
                        color: program.color,
                      }}
                    >
                      {program.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {program.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: 5, bgcolor: '#0172ff', color: 'white' }}>
        <Container maxWidth="lg">
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 'bold',
                  mb: 1.5,
                }}
              >
                Ready to Start Your Journey?
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  opacity: 0.9,
                  mb: 2,
                }}
              >
                Join thousands of students who have chosen our college for their education. 
                Apply now and take the first step towards your future.
              </Typography>
            </Grid>
            <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'center', md: 'right' } }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<PersonAdd />}
                onClick={handleApply}
                sx={{
                  bgcolor: 'white',
                  color: '#0172ff',
                  px: 3,
                  py: 1.2,
                  fontSize: '1rem',
                  '&:hover': { bgcolor: '#f5f5f5' },
                }}
              >
                Apply Now
              </Button>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Footer */}
      <Footer />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Fab
          color="primary"
          size="medium"
          onClick={scrollToTop}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            bgcolor: '#0172ff',
            '&:hover': { bgcolor: '#0056cc' },
          }}
        >
          <ArrowUpward />
        </Fab>
      )}
    </Box>
  );
};
