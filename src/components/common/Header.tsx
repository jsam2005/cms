import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  IconButton,
  InputBase,
  Badge,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
  alpha,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material';
import {
  School,
  Search as SearchIcon,
  Notifications,
  Person,
  Menu as MenuIcon,
  Close as CloseIcon,
  Login,
  PersonAdd,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface HeaderProps {
  showSearch?: boolean;
  showAuth?: boolean;
  onNotificationClick?: () => void;
  notificationCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  showSearch = false,
  showAuth = false,
  onNotificationClick,
  notificationCount = 0,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogin = () => {
    navigate('/login');
  };

  const handleSignup = () => {
    navigate('/signup');
  };

  const handleLogout = () => {
    logout();
    handleClose();
    navigate('/');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search:', searchValue);
    // Implement search functionality
  };

  const drawer = (
    <Box sx={{ width: 250 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#0172ff' }}>
          COLLEGE
        </Typography>
        <IconButton onClick={handleDrawerToggle}>
          <CloseIcon />
        </IconButton>
      </Box>
      <List>
        {['Home', 'About Us', 'Admissions', 'Academics', 'Campus Life', 'Contact Us'].map((text) => (
          <ListItem key={text} disablePadding>
            <ListItemButton onClick={() => navigate('/')}>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="fixed" sx={{ bgcolor: 'white', color: '#1A1A1A', boxShadow: 1 }}>
        <Toolbar sx={{ py: 0.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 3 }}>
            <School sx={{ fontSize: 28, color: '#0172ff', mr: 1 }} />
            <Typography
              variant="h6"
              sx={{ fontWeight: 'bold', color: '#0172ff', cursor: 'pointer' }}
              onClick={() => navigate('/')}
            >
              COLLEGE
            </Typography>
          </Box>

          {!isMobile && !isAuthenticated && (
            <Box sx={{ display: 'flex', gap: 3, flexGrow: 1 }}>
              {['Home', 'About Us', 'Admissions', 'Academics', 'Campus Life', 'Contact Us'].map((item) => (
                <Button
                  key={item}
                  color="inherit"
                  sx={{ textTransform: 'none', fontWeight: 500, fontSize: '0.9rem' }}
                  onClick={() => navigate('/')}
                >
                  {item}
                </Button>
              ))}
            </Box>
          )}

          <Box sx={{ flexGrow: 1 }} />

          {/* Search Bar */}
          {showSearch && (
            <Box
              component="form"
              onSubmit={handleSearch}
              sx={{
                position: 'relative',
                borderRadius: 1,
                backgroundColor: alpha(theme.palette.common.black, 0.05),
                '&:hover': {
                  backgroundColor: alpha(theme.palette.common.black, 0.1),
                },
                marginRight: 2,
                width: { xs: '100px', sm: '200px', md: '300px' },
              }}
            >
              <Box
                sx={{
                  padding: theme.spacing(0, 2),
                  height: '100%',
                  position: 'absolute',
                  pointerEvents: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <SearchIcon />
              </Box>
              <InputBase
                placeholder="Search…"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                sx={{
                  color: 'inherit',
                  width: '100%',
                  '& .MuiInputBase-input': {
                    padding: theme.spacing(1, 1, 1, 0),
                    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
                    transition: theme.transitions.create('width'),
                    width: '100%',
                  },
                }}
              />
            </Box>
          )}

          {/* Notification Icon */}
          {isAuthenticated && (
            <IconButton
              onClick={onNotificationClick}
              sx={{ mr: 1, color: '#1A1A1A' }}
            >
              <Badge badgeContent={notificationCount} color="error">
                <Notifications />
              </Badge>
            </IconButton>
          )}

          {/* Auth Buttons */}
          {showAuth && !isAuthenticated && (
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              <Button
                variant="outlined"
                startIcon={<Login />}
                onClick={handleLogin}
                size="small"
                sx={{
                  borderColor: '#0172ff',
                  color: '#0172ff',
                  textTransform: 'none',
                  '&:hover': { borderColor: '#0056cc', bgcolor: 'rgba(1, 114, 255, 0.1)' },
                }}
              >
                Portal
              </Button>
              <Button
                variant="contained"
                startIcon={<PersonAdd />}
                onClick={handleSignup}
                size="small"
                sx={{
                  bgcolor: '#0172ff',
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#0056cc' },
                }}
              >
                Apply Now
              </Button>
            </Box>
          )}

          {/* Profile Menu */}
          {isAuthenticated && (
            <>
              <IconButton onClick={handleProfileClick} sx={{ ml: 1 }}>
                <Person sx={{ color: '#0172ff' }} />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                PaperProps={{
                  sx: {
                    mt: 1,
                    minWidth: 150,
                  },
                }}
              >
                <MenuItem onClick={() => { navigate('/dashboard'); handleClose(); }}>
                  Dashboard
                </MenuItem>
                <MenuItem onClick={() => { navigate('/dashboard'); handleClose(); }}>
                  Profile
                </MenuItem>
                <MenuItem onClick={() => { navigate('/dashboard'); handleClose(); }}>
                  Settings
                </MenuItem>
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </>
          )}

          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ ml: 1 }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
      >
        {drawer}
      </Drawer>

      {/* Spacer for fixed AppBar */}
      <Toolbar />
    </>
  );
};



