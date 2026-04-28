import React, { useState } from 'react';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Badge,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard,
  People,
  School,
  Event,
  AttachMoney,
  Restaurant,
  Apps,
  BarChart,
  Extension,
  Widgets,
  Description,
  TableChart,
  Search,
  Notifications,
  CardGiftcard,
  Language,
  AccountCircle,
  KeyboardArrowDown,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 250;

interface LayoutProps {
  children: React.ReactNode;
}

const menuItems = [
  { label: 'Dashboard', icon: <Dashboard />, path: '/dashboard', highlight: true },
  { label: 'Students', icon: <People />, path: '/students' },
  { label: 'Teacher', icon: <School />, path: '/teachers' },
  { label: 'Events', icon: <Event />, path: '/events' },
  { label: 'Finance', icon: <AttachMoney />, path: '/finance' },
  { label: 'Food', icon: <Restaurant />, path: '/food' },
  { divider: true },
  { label: 'Apps', icon: <Apps />, path: '/apps' },
  { label: 'Charts', icon: <BarChart />, path: '/charts' },
  { label: 'Bootstrap', icon: <Extension />, path: '/bootstrap' },
  { label: 'Plugins', icon: <Widgets />, path: '/plugins' },
  { label: 'Widget', icon: <Widgets />, path: '/widget' },
  { label: 'Forms', icon: <Description />, path: '/forms' },
  { label: 'Table', icon: <TableChart />, path: '/table' },
];

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleProfileMenuClose();
    navigate('/login');
  };

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Logo */}
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography variant="h5" component="div" sx={{ fontWeight: 700, color: theme.palette.primary.main }}>
          College CMS
        </Typography>
      </Box>

      <Divider />

      {/* Menu Items */}
      <List sx={{ flexGrow: 1, pt: 1 }}>
        {menuItems.map((item, index) => {
          if (item.divider) {
            return <Divider key={`divider-${index}`} sx={{ my: 2 }} />;
          }

          const isActive = location.pathname === item.path;
          
          return (
            <ListItem key={item.label} disablePadding sx={{ mb: 0.5 }}>
                             <ListItemButton
                 onClick={() => navigate(item.path || '/dashboard')}
                sx={{
                  mx: 1,
                  borderRadius: 2,
                  backgroundColor: isActive ? theme.palette.primary.main : 'transparent',
                  color: isActive ? theme.palette.primary.contrastText : theme.palette.text.primary,
                  '&:hover': {
                    backgroundColor: isActive 
                      ? theme.palette.primary.dark 
                      : theme.palette.action.hover,
                  },
                  ...(item.highlight && isActive && {
                    boxShadow: `0 0 0 2px ${theme.palette.primary.light}`,
                  }),
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive ? theme.palette.primary.contrastText : theme.palette.text.secondary,
                    minWidth: 40,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: '0.875rem',
                    fontWeight: isActive ? 600 : 400,
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      {/* App Bar */}
      <AppBar
        position="fixed"
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          backgroundColor: 'white',
          color: 'text.primary',
          boxShadow: '0 2px 8px rgba(27,43,80,0.08)',
        }}
      >
        <Toolbar sx={{ height: 68, justifyContent: 'space-between' }}>
          {/* Left side */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>

            {/* Search Bar */}
            <TextField
              placeholder="Search here"
              size="small"
              sx={{
                width: 320,
                '& .MuiOutlinedInput-root': {
                  backgroundColor: theme.palette.background.paper,
                  '& fieldset': {
                    borderColor: theme.palette.divider,
                  },
                  '&:hover fieldset': {
                    borderColor: theme.palette.primary.main,
                  },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search color="action" />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {/* Right side */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* Dark Mode Toggle */}
            <IconButton color="inherit" size="small">
              <Language />
            </IconButton>

            {/* Notifications */}
            <IconButton color="inherit" size="small">
              <Badge badgeContent={4} color="error">
                <Notifications />
              </Badge>
            </IconButton>

            {/* Gifts */}
            <IconButton color="inherit" size="small">
              <Badge badgeContent={2} color="error">
                <CardGiftcard />
              </Badge>
            </IconButton>

            {/* Profile Menu */}
            <Box sx={{ display: 'flex', alignItems: 'center', ml: 2 }}>
              <Avatar
                sx={{ width: 32, height: 32, mr: 1 }}
                src={user?.avatar}
              >
                {user?.name?.charAt(0)}
              </Avatar>
              <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {user?.name || 'User Name'}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {user?.role === 'admin' ? 'Super Admin' : user?.role}
                </Typography>
              </Box>
              <IconButton
                size="small"
                onClick={handleProfileMenuOpen}
                sx={{ ml: 1 }}
              >
                <KeyboardArrowDown />
              </IconButton>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        <Drawer
          variant={isMobile ? 'temporary' : 'permanent'}
          open={isMobile ? mobileOpen : true}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              backgroundColor: 'white',
              borderRight: 'none',
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          mt: 8.5, // Account for AppBar height
        }}
      >
        {children}
      </Box>

      {/* Profile Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleProfileMenuClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <MenuItem onClick={handleProfileMenuClose}>Profile</MenuItem>
        <MenuItem onClick={handleProfileMenuClose}>Settings</MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>Logout</MenuItem>
      </Menu>
    </Box>
  );
};
