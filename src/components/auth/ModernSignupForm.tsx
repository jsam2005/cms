import React, { useState } from 'react';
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
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  useTheme,
  Fade,
  Slide,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Person,
  Lock,
  Email,
  Phone,
  School,
  Business,
  Home,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

// Add custom styles for form animations
const formStyles = `
  .animated-field {
    transition: all 0.3s ease;
  }
  .animated-field:hover {
    transform: translateY(-2px);
  }
  .animated-field:focus-within {
    transform: translateY(-1px);
  }
`;

type UserRole = 'student' | 'faculty';

export const ModernSignupForm: React.FC = () => {
  const theme = useTheme();
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: '',
    major: '',
    position: '',
    password: '',
    confirmPassword: '',
  });
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleRoleChange = (
    event: React.MouseEvent<HTMLElement>,
    newRole: UserRole | null,
  ) => {
    if (newRole !== null) {
      setSelectedRole(newRole);
    }
  };

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleSelectChange = (field: string) => (e: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleHomeClick = () => {
    navigate('/');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    const success = await register({
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
      role: selectedRole,
      department: formData.department,
      phone: formData.phone,
    });

    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <>
      <style>{formStyles}</style>
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/assets/images/college-campus-bg.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
          p: 2,
          overflow: 'hidden',
          '@media (max-width: 768px)': {
            backgroundAttachment: 'scroll',
          },
        }}
      >
        <Fade in timeout={800}>
          <Paper
            elevation={24}
            sx={{
              width: '1000px',
              maxWidth: '95vw',
              height: 'auto',
              minHeight: '700px',
              margin: '48px auto',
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
                  padding: '48px 24px',
                }}
              >
                {/* Logo */}
                <Box
                  sx={{
                    height: '80px',
                    width: '80px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '32px',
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
                  <School sx={{ fontSize: 48, color: '#fff' }} />
                </Box>

                {/* Title */}
                <Typography
                  sx={{
                    fontSize: '1.8rem',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                  }}
                >
                  College
                </Typography>
                <Typography
                  sx={{
                    fontSize: '1.2rem',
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
                    padding: '12px 32px',
                    borderRadius: '24px',
                    fontWeight: '600',
                    marginTop: '48px',
                    border: 'none',
                    fontSize: '1rem',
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
                  padding: '48px 40px 40px 40px',
                  width: '800px',
                  height: '850px',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                }}
              >
                {/* Action Buttons */}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
                  <Button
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
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: 'rgba(1, 114, 255, 0.1)',
                        transform: 'translateY(-1px)',
                      },
                    }}
                  >
                    Registration
                  </Button>
                  <Button
                    component={Link}
                    to="/login"
                    sx={{
                      background: '#0172ff',
                      color: '#fff',
                      padding: '8px 20px',
                      borderRadius: '6px',
                      textTransform: 'none',
                      fontSize: '0.9rem',
                      fontWeight: '500',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: '#0056cc',
                        transform: 'translateY(-1px)',
                      },
                    }}
                  >
                    Login
                  </Button>
                </Box>

                {/* Form Title */}
                <Typography
                  sx={{
                    fontSize: '1.8rem',
                    fontWeight: 'bold',
                    marginBottom: '24px',
                    textAlign: 'left',
                    color: '#24292f',
                  }}
                >
                  Registration Form
                </Typography>

                                 {/* User Type Selection */}
                 <Box sx={{ mb: 6 }}>
                   <Typography
                     variant="body2"
                     sx={{
                       color: '#666',
                       marginBottom: '16px',
                       fontSize: '1.1rem',
                       fontWeight: '600',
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
                        transition: 'all 0.3s ease',
                        '&.Mui-selected': {
                          backgroundColor: '#0172ff',
                          color: '#fff',
                          transform: 'scale(1.02)',
                          '&:hover': {
                            backgroundColor: '#0056cc',
                          },
                        },
                        '&:not(.Mui-selected)': {
                          backgroundColor: 'transparent',
                          color: '#666',
                          '&:hover': {
                            backgroundColor: 'rgba(1, 114, 255, 0.1)',
                            transform: 'scale(1.01)',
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
                  </ToggleButtonGroup>
                </Box>

                {/* Scrollable Form Container */}
                <Box sx={{ flex: 1, overflow: 'auto', pr: 1 }}>
                  <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                                                 <TextField
                           fullWidth
                           label="First Name"
                           placeholder="Enter your first name"
                           value={formData.firstName}
                           onChange={handleChange('firstName')}
                           required
                           className="animated-field"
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
                              transition: 'all 0.3s ease',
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
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                                                 <TextField
                           fullWidth
                           label="Last Name"
                           placeholder="Enter your last name"
                           value={formData.lastName}
                           onChange={handleChange('lastName')}
                           required
                           className="animated-field"
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '8px',
                              height: '56px',
                              transition: 'all 0.3s ease',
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
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                                                 <TextField
                           fullWidth
                           label="Email Address"
                           type="email"
                           placeholder="Enter your email address"
                           value={formData.email}
                           onChange={handleChange('email')}
                           required
                           className="animated-field"
                           InputProps={{
                             startAdornment: (
                               <InputAdornment position="start">
                                 <Email color="action" />
                               </InputAdornment>
                             ),
                           }}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '8px',
                              height: '56px',
                              transition: 'all 0.3s ease',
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
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                                                 <TextField
                           fullWidth
                           label="Phone Number"
                           placeholder="Enter your phone number"
                           value={formData.phone}
                           onChange={handleChange('phone')}
                           className="animated-field"
                           InputProps={{
                             startAdornment: (
                               <InputAdornment position="start">
                                 <Phone color="action" />
                               </InputAdornment>
                             ),
                           }}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '8px',
                              height: '56px',
                              transition: 'all 0.3s ease',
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
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                                                 <FormControl fullWidth className="animated-field">
                           <InputLabel>Department</InputLabel>
                           <Select
                             value={formData.department}
                             label="Department"
                             placeholder="Select your department"
                             onChange={handleSelectChange('department')}
                            sx={{
                              borderRadius: '8px',
                              height: '56px',
                              transition: 'all 0.3s ease',
                              '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#dedede',
                              },
                              '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#0172ff',
                              },
                              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#0172ff',
                              },
                            }}
                          >
                                                         <MenuItem value="">Select Department</MenuItem>
                             <MenuItem value="Computer Science">Computer Science</MenuItem>
                             <MenuItem value="Engineering">Engineering</MenuItem>
                             <MenuItem value="Business">Business</MenuItem>
                             <MenuItem value="Arts">Arts</MenuItem>
                             <MenuItem value="Medicine">Medicine</MenuItem>
                             <MenuItem value="Administration">Administration</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                                             {selectedRole === 'student' && (
                         <Grid item xs={12}>
                           <TextField
                             fullWidth
                             label="Major/Program"
                             placeholder="Enter your major or program"
                             value={formData.major}
                             onChange={handleChange('major')}
                             className="animated-field"
                             InputProps={{
                               startAdornment: (
                                 <InputAdornment position="start">
                                   <School color="action" />
                                 </InputAdornment>
                               ),
                             }}
                             sx={{
                               '& .MuiOutlinedInput-root': {
                                 borderRadius: '8px',
                                 height: '56px',
                                 transition: 'all 0.3s ease',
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
                             }}
                           />
                         </Grid>
                       )}
                       {selectedRole === 'faculty' && (
                         <Grid item xs={12}>
                           <TextField
                             fullWidth
                             label="Position/Title"
                             placeholder="Enter your position or title"
                             value={formData.position}
                             onChange={handleChange('position')}
                             className="animated-field"
                             InputProps={{
                               startAdornment: (
                                 <InputAdornment position="start">
                                   <Business color="action" />
                                 </InputAdornment>
                               ),
                             }}
                             sx={{
                               '& .MuiOutlinedInput-root': {
                                 borderRadius: '8px',
                                 height: '56px',
                                 transition: 'all 0.3s ease',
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
                             }}
                           />
                         </Grid>
                       )}
                      <Grid item xs={12}>
                                                 <TextField
                           fullWidth
                           label="Password"
                           type={showPassword ? 'text' : 'password'}
                           placeholder="Enter your password"
                           value={formData.password}
                           onChange={handleChange('password')}
                           required
                           className="animated-field"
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
                              transition: 'all 0.3s ease',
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
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                                                 <TextField
                           fullWidth
                           label="Confirm Password"
                           type={showConfirmPassword ? 'text' : 'password'}
                           placeholder="Confirm your password"
                           value={formData.confirmPassword}
                           onChange={handleChange('confirmPassword')}
                           required
                           className="animated-field"
                           InputProps={{
                             startAdornment: (
                               <InputAdornment position="start">
                                 <Lock color="action" />
                               </InputAdornment>
                             ),
                             endAdornment: (
                               <InputAdornment position="end">
                                 <IconButton
                                   onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                   edge="end"
                                   size="small"
                                 >
                                   {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                 </IconButton>
                               </InputAdornment>
                             ),
                           }}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '8px',
                              height: '56px',
                              transition: 'all 0.3s ease',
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
                          }}
                        />
                      </Grid>
                    </Grid>

                    {/* Submit Button */}
                    <Box sx={{ mt: 4, textAlign: 'center' }}>
                      <Button
                        type="submit"
                        variant="contained"
                        disabled={isLoading}
                        sx={{
                          background: '#0172ff',
                          color: '#fff',
                          borderRadius: '8px',
                          fontWeight: 'bold',
                          padding: '12px 48px',
                          textTransform: 'none',
                          fontSize: '1.1rem',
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
                        {isLoading ? 'Creating Account...' : 'Create Account'}
                      </Button>
                    </Box>
                  </form>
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
    </>
  );
};
