import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  InputAdornment,
  IconButton,
  ToggleButtonGroup,
  ToggleButton,
  Fade,
  Slide,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Person,
  Lock,
  School,
  Home,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

type UserRole = 'student' | 'faculty' | 'admin';

export const ModernLoginForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('admin');
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
  });
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  // Clear any existing user data on component mount
  useEffect(() => {
    localStorage.removeItem('user');
    console.log('Cleared localStorage user data');
  }, []);

  const handleRoleChange = (
    event: React.MouseEvent<HTMLElement>,
    newRole: UserRole | null,
  ) => {
    if (newRole !== null) {
      setSelectedRole(newRole);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Map role to email for demo purposes
    const emailMap = {
      student: 'student@college.com',
      faculty: 'faculty@college.com',
      admin: 'admin@college.com',
    };
    
    // Always use the mapped email based on selected role
    const loginEmail = emailMap[selectedRole];
    const loginPassword = credentials.password || 'admin';
    
    console.log('Attempting login with:', { email: loginEmail, password: loginPassword, role: selectedRole });
    console.log('Email map:', emailMap);
    console.log('Selected role:', selectedRole);
    
    const success = await login({
      email: loginEmail,
      password: loginPassword,
    });
    
    console.log('Login result:', success);
    
    if (success) {
      navigate('/dashboard');
    } else {
      alert(`Login failed. Email: ${loginEmail}, Password: ${loginPassword}. Use password: admin`);
    }
  };

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials(prev => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleHomeClick = () => {
    navigate('/');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/assets/images/college-campus-bg.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        p: 2,
        pt: 10,
        '@media (max-width: 768px)': {
          backgroundAttachment: 'scroll',
        },
      }}
    >
      <Fade in timeout={800}>
        <Paper
          elevation={24}
          sx={{
            width: '900px',
            maxWidth: '95vw',
            height: '550px',
            margin: '24px auto',
            display: 'flex',
            boxShadow: '0 4px 32px rgba(44, 98, 202, 0.09)',
            borderRadius: '12px',
            overflow: 'hidden',
            background: '#fff',
            transform: 'scale(1)',
            transition: 'transform 0.3s ease-in-out',
            '&:hover': {
              transform: 'scale(1.02)',
            },
          }}
        >
          {/* Sidebar */}
          <Slide direction="right" in timeout={1000}>
            <Box
              sx={{
                width: '300px',
                background: 'linear-gradient(150deg, #0172ff 0%, #33c2ff 100%)',
                color: '#fff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '32px 24px',
              }}
            >
              {/* Logo */}
              <Box
                sx={{
                  height: '70px',
                  width: '70px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px',
                  animation: 'pulse 2s infinite',
                  '@keyframes pulse': {
                    '0%': {
                      transform: 'scale(1)',
                      boxShadow: '0 0 0 0 rgba(255, 255, 255, 0.7)',
                    },
                    '70%': {
                      transform: 'scale(1.05)',
                      boxShadow: '0 0 0 10px rgba(255, 255, 255, 0)',
                    },
                    '100%': {
                      transform: 'scale(1)',
                      boxShadow: '0 0 0 0 rgba(255, 255, 255, 0)',
                    },
                  },
                }}
              >
                <School sx={{ fontSize: 42, color: '#fff' }} />
              </Box>

              {/* Title */}
              <Typography
                sx={{
                  fontSize: '1.6rem',
                  fontWeight: 'bold',
                  marginBottom: '6px',
                }}
              >
                College
              </Typography>
              <Typography
                sx={{
                  fontSize: '1.1rem',
                  fontWeight: 'normal',
                }}
              >
                Management System
              </Typography>

              {/* Home Button */}
              <Button
                variant="outlined"
                onClick={handleHomeClick}
                sx={{
                  background: '#fff',
                  color: '#0172ff',
                  padding: '10px 28px',
                  borderRadius: '24px',
                  fontWeight: '600',
                  marginTop: '32px',
                  border: 'none',
                  fontSize: '0.95rem',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: 'rgba(255, 255, 255, 0.9)',
                    border: 'none',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                  },
                }}
                startIcon={<Home />}
              >
                Home
              </Button>
            </Box>
          </Slide>

          {/* Main Content */}
          <Slide direction="left" in timeout={1200}>
            <Box
              sx={{
                background: '#fff',
                padding: '32px 32px 24px 32px',
                flex: 1,
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Action Buttons */}
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
                <Button
                  component={Link}
                  to="/signup"
                  sx={{
                    background: 'none',
                    border: '1px solid #0172ff',
                    color: '#0172ff',
                    padding: '8px 20px',
                    borderRadius: '6px',
                    margin: '0 8px 0 0',
                    textTransform: 'none',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    '&:hover': {
                      background: 'rgba(1, 114, 255, 0.1)',
                    },
                  }}
                >
                  Registration
                </Button>
                <Button
                  sx={{
                    background: '#0172ff',
                    color: '#fff',
                    padding: '8px 20px',
                    borderRadius: '6px',
                    textTransform: 'none',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    '&:hover': {
                      background: '#0056cc',
                    },
                  }}
                >
                  Login
                </Button>
              </Box>

              {/* Form Title */}
              <Typography
                sx={{
                  fontSize: '1.6rem',
                  fontWeight: 'bold',
                  marginBottom: '20px',
                  textAlign: 'left',
                  color: '#24292f',
                }}
              >
                Login Form
              </Typography>

              {/* User Type Selection */}
              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="body2"
                  sx={{
                    color: '#666',
                    marginBottom: '10px',
                    fontSize: '0.95rem',
                    fontWeight: '500',
                  }}
                >
                  Select User Type:
                </Typography>
                <ToggleButtonGroup
                  value={selectedRole}
                  exclusive
                  onChange={handleRoleChange}
                  aria-label="user role"
                  sx={{
                    width: '100%',
                    '& .MuiToggleButton-root': {
                      flex: 1,
                      py: 1.5,
                      px: 3,
                      textTransform: 'capitalize',
                      fontWeight: 500,
                      border: '1px solid #dedede',
                      fontSize: '1rem',
                      '&.Mui-selected': {
                        backgroundColor: '#0172ff',
                        color: '#fff',
                        '&:hover': {
                          backgroundColor: '#0056cc',
                        },
                      },
                      '&:not(.Mui-selected)': {
                        backgroundColor: 'transparent',
                        color: '#666',
                        '&:hover': {
                          backgroundColor: 'rgba(1, 114, 255, 0.1)',
                        },
                      },
                    },
                  }}
                >
                  <ToggleButton value="student" aria-label="student">
                    Student
                  </ToggleButton>
                  <ToggleButton value="faculty" aria-label="faculty">
                    Faculty
                  </ToggleButton>
                  <ToggleButton value="admin" aria-label="admin">
                    Admin
                  </ToggleButton>
                </ToggleButtonGroup>
              </Box>

              {/* Login Form */}
              <form onSubmit={handleSubmit} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <TextField
                  fullWidth
                  label="Username"
                  type="text"
                  value={credentials.email}
                  onChange={handleChange('email')}
                  placeholder="Enter your username"
                  margin="normal"
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person color="action" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '8px',
                      height: '56px',
                      '& fieldset': {
                        borderColor: '#dedede',
                      },
                      '&:hover fieldset': {
                        borderColor: '#0172ff',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#0172ff',
                      },
                    },
                    marginBottom: '20px',
                  }}
                />

                <TextField
                  fullWidth
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={credentials.password}
                  onChange={handleChange('password')}
                  placeholder="Enter your password"
                  margin="normal"
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock color="action" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                          size="small"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '8px',
                      height: '56px',
                      '& fieldset': {
                        borderColor: '#dedede',
                      },
                      '&:hover fieldset': {
                        borderColor: '#0172ff',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#0172ff',
                      },
                    },
                    marginBottom: '16px',
                  }}
                />

                {/* Forget Password Link */}
                <Box sx={{ textAlign: 'right', mb: 3 }}>
                  <Typography
                    component="a"
                    href="#"
                    sx={{
                      fontSize: '1rem',
                      color: '#0172ff',
                      textDecoration: 'none',
                      cursor: 'pointer',
                      fontWeight: '500',
                      '&:hover': {
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    Forget Password ?
                  </Typography>
                </Box>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="contained"
                  disabled={isLoading}
                  sx={{
                    background: '#0172ff',
                    color: '#fff',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    width: '200px',
                    height: '48px',
                    textTransform: 'none',
                    fontSize: '1rem',
                    alignSelf: 'flex-start',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      background: '#0056cc',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 20px rgba(1, 114, 255, 0.3)',
                    },
                    '&:disabled': {
                      background: '#ccc',
                    },
                  }}
                >
                  {isLoading ? 'Loading...' : 'Submit'}
                </Button>
                
                {/* Quick Test Buttons */}
                <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => {
                      setCredentials({ email: 'admin@college.com', password: 'admin' });
                      setSelectedRole('admin');
                    }}
                    sx={{ flex: 1, fontSize: '0.8rem' }}
                  >
                    Test Admin
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => {
                      setCredentials({ email: 'faculty@college.com', password: 'admin' });
                      setSelectedRole('faculty');
                    }}
                    sx={{ flex: 1, fontSize: '0.8rem' }}
                  >
                    Test Faculty
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => {
                      setCredentials({ email: 'student@college.com', password: 'admin' });
                      setSelectedRole('student');
                    }}
                    sx={{ flex: 1, fontSize: '0.8rem' }}
                  >
                    Test Student
                  </Button>
                </Box>
              </form>

              {/* Forgot Password Link */}
              <Box sx={{ textAlign: 'center', mt: 2, mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Forgot your password?{' '}
                  <Button
                    variant="text"
                    onClick={() => navigate('/forgot-password')}
                    sx={{
                      color: '#0172ff',
                      textDecoration: 'none',
                      fontWeight: 500,
                      textTransform: 'none',
                      p: 0,
                      minWidth: 'auto',
                      '&:hover': {
                        textDecoration: 'underline',
                        backgroundColor: 'transparent',
                      },
                    }}
                  >
                    Reset it here
                  </Button>
                </Typography>
              </Box>


              {/* Support Information */}
              <Box sx={{ marginTop: 'auto', pt: 4 }}>
                <Typography
                  sx={{
                    fontSize: '1rem',
                    color: '#222',
                    marginBottom: '6px',
                    fontWeight: '500',
                  }}
                >
                  Technical Support number: 8940996552
                </Typography>
                <Typography
                  sx={{
                    fontSize: '1rem',
                    color: '#222',
                    marginBottom: '6px',
                    fontWeight: '500',
                  }}
                >
                  Technical Email Id: fees@rnic.in
                </Typography>
                <Typography
                  sx={{
                    fontSize: '1rem',
                    color: '#222',
                    fontWeight: '500',
                  }}
                >
                  Manager: 98663 77820
                </Typography>
              </Box>
            </Box>
          </Slide>
        </Paper>
      </Fade>
    </Box>
  );
};
