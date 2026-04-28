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
  useTheme,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Person,
  Lock,
  ArrowForward,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { BackgroundImage } from '../common/BackgroundImage';

type UserRole = 'student' | 'faculty' | 'admin';

export const LoginForm: React.FC = () => {
  const theme = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('admin');
  const [credentials, setCredentials] = useState({
    loginId: 'btrgr',
    password: 'r5t45t',
  });
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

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
      student: 'mike@example.com',
      faculty: 'sarah@example.com',
      admin: 'john@example.com',
    };
    
    const success = await login({
      email: emailMap[selectedRole],
      password: credentials.password,
    });
    
    if (success) {
      navigate('/dashboard');
    }
  };

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials(prev => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case 'student':
        return 'Student Login ID';
      case 'faculty':
        return 'Faculty Login ID';
      case 'admin':
        return 'Admin Login ID';
      default:
        return 'Login ID';
    }
  };

  return (
    <BackgroundImage p={2}>
      <Paper
        elevation={24}
        sx={{
          p: 4,
          width: '100%',
          maxWidth: 450,
          borderRadius: 3,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, color: theme.palette.text.primary }}>
            College Management System
          </Typography>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 500, color: theme.palette.text.secondary, textTransform: 'capitalize' }}>
            {selectedRole} Login
          </Typography>
        </Box>

        {/* Role Selection */}
        <Box sx={{ mb: 4 }}>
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
                px: 2,
                textTransform: 'capitalize',
                fontWeight: 500,
                border: `1px solid ${theme.palette.divider}`,
                '&.Mui-selected': {
                  backgroundColor: theme.palette.primary.main,
                  color: theme.palette.primary.contrastText,
                  '&:hover': {
                    backgroundColor: theme.palette.primary.dark,
                  },
                },
                '&:not(.Mui-selected)': {
                  backgroundColor: 'transparent',
                  color: theme.palette.text.secondary,
                  '&:hover': {
                    backgroundColor: theme.palette.action.hover,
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

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label={getRoleLabel(selectedRole)}
            value={credentials.loginId}
            onChange={handleChange('loginId')}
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
                borderRadius: 2,
              },
            }}
          />
          <TextField
            fullWidth
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={credentials.password}
            onChange={handleChange('password')}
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
                borderRadius: 2,
              },
            }}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            disabled={isLoading}
            endIcon={<ArrowForward />}
            sx={{
              mt: 3,
              mb: 2,
              py: 1.5,
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '1rem',
              backgroundColor: theme.palette.primary.main,
              '&:hover': {
                backgroundColor: theme.palette.primary.dark,
              },
            }}
          >
            Login
          </Button>
        </form>

        <Box sx={{ textAlign: 'center', mt: 3 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Don't have an account?{' '}
            <Link
              to="/signup"
              style={{
                color: theme.palette.primary.main,
                textDecoration: 'none',
                fontWeight: 500,
              }}
            >
              Sign up here
            </Link>
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Forgot your password?{' '}
            <Link
              to="/forgot-password"
              style={{
                color: theme.palette.primary.main,
                textDecoration: 'none',
                fontWeight: 500,
              }}
            >
              Reset it here
            </Link>
          </Typography>
        </Box>

        <Box sx={{ textAlign: 'center', mt: 2 }}>
          <Typography variant="caption" color="text.secondary" display="block">
            Demo Accounts:
          </Typography>
          <Typography variant="caption" color="text.secondary" display="block">
            Admin: john@example.com / password
          </Typography>
          <Typography variant="caption" color="text.secondary" display="block">
            Faculty: sarah@example.com / password
          </Typography>
          <Typography variant="caption" color="text.secondary" display="block">
            Student: mike@example.com / password
          </Typography>
        </Box>
      </Paper>
    </BackgroundImage>
  );
};
