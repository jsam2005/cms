import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  IconButton,
  useTheme,
  Paper,
  Menu,
  MenuItem,
  Tooltip,
  InputBase,
  Badge,
  alpha,
} from '@mui/material';
import { useAuth } from '../../contexts/AuthContext';
import {
  People,
  List,
  Schedule,
  Assignment,
  Event,
  Article,
  Book,
  Assessment,
  Settings as SettingsIcon,
  Home,
  Search,
  Logout,
  Person,
  School,
  AccountBalance,
  Analytics,
  Menu as MenuIcon,
  Notifications,
} from '@mui/icons-material';
import { NotificationsPage } from '../common/Notifications';
import { StudentManagement } from './admin/StudentManagement';
import { FacultyManagement } from './admin/FacultyManagement';
import { AttendanceOverview } from './admin/AttendanceOverview';
import { ExamManagement } from './admin/ExamManagement';
import { FeeManagement } from './admin/FeeManagement';
import { ReportsAnalytics } from './admin/ReportsAnalytics';
import { Calendar } from './admin/Calendar';
import { News } from './admin/News';
import { Profile } from '../common/Profile';
import { Settings } from '../common/Settings';

const menuItems = [
  { label: 'Home', icon: <Home />, key: 'home' },
  { label: 'Student Management', icon: <People />, key: 'students' },
  { label: 'Faculty Management', icon: <List />, key: 'faculty' },
  { label: 'Attendance Overview', icon: <Schedule />, key: 'attendance' },
  { label: 'Exam Management', icon: <Assignment />, key: 'exams' },
  { label: 'Fee Management', icon: <AccountBalance />, key: 'fees' },
  { label: 'Reports & Analytics', icon: <Analytics />, key: 'reports' },
  { label: 'Calendar', icon: <Event />, key: 'calendar' },
  { label: 'News', icon: <Article />, key: 'news' },
  { label: 'Notifications', icon: <Notifications />, key: 'notifications' },
  { label: 'Profile', icon: <Person />, key: 'profile' },
  { label: 'Settings', icon: <SettingsIcon />, key: 'settings' },
];

const dashboardTiles = [
  { title: 'Student Management', icon: <People />, color: '#4CAF50', key: 'students' },
  { title: 'Faculty Management', icon: <List />, color: '#2196F3', key: 'faculty' },
  { title: 'Attendance Overview', icon: <Schedule />, color: '#f44336', key: 'attendance' },
  { title: 'Exam Management', icon: <Assignment />, color: '#9C27B0', key: 'exams' },
  { title: 'Fee Management', icon: <AccountBalance />, color: '#FF9800', key: 'fees' },
  { title: 'Reports & Analytics', icon: <Analytics />, color: '#009688', key: 'reports' },
  { title: 'Calendar', icon: <Event />, color: '#E91E63', key: 'calendar' },
  { title: 'News', icon: <Article />, color: '#8BC34A', key: 'news' },
  { title: 'Settings', icon: <Settings />, color: '#9E9E9E', key: 'settings' },
];

export const AdminDashboard: React.FC = () => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [activePage, setActivePage] = React.useState('home');
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [searchValue, setSearchValue] = useState('');
  const [notificationCount] = useState(5);
  const { logout } = useAuth();

  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleClose();
  };

  const handleProfileMenuClick = (action: string) => {
    handleClose();
    if (action === 'profile') {
      setActivePage('profile');
    } else if (action === 'settings') {
      setActivePage('settings');
    }
  };

  const handleMenuClick = (key: string) => {
    setActivePage(key);
  };

  const handleTileClick = (key: string) => {
    setActivePage(key);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search:', searchValue);
  };

  const renderActivePage = () => {
    switch (activePage) {
      case 'students':
        return <StudentManagement />;
      case 'faculty':
        return <FacultyManagement />;
      case 'attendance':
        return <AttendanceOverview />;
      case 'exams':
        return <ExamManagement />;
      case 'fees':
        return <FeeManagement />;
      case 'reports':
        return <ReportsAnalytics />;
      case 'calendar':
        return <Calendar />;
      case 'news':
        return <News />;
      case 'notifications':
        return <NotificationsPage />;
      case 'profile':
        return <Profile />;
      case 'settings':
        return <Settings />;
      default:
        return (
          <Box>
            <Typography variant="h4" sx={{ mb: 2, fontWeight: 'bold', color: '#1A1A1A' }}>
              Welcome to Admin Dashboard
            </Typography>

            {/* Dashboard Tiles */}
            <Grid container spacing={2}>
              {dashboardTiles.map((tile, index) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                  <Card
                    sx={{
                      height: 120,
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: 4,
                      },
                    }}
                    onClick={() => handleTileClick(tile.key)}
                  >
                    <CardContent
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '100%',
                        p: 2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          borderRadius: '50%',
                          backgroundColor: tile.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mb: 1,
                        }}
                      >
                        {React.cloneElement(tile.icon, { sx: { color: 'white', fontSize: 24 } })}
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 'medium', textAlign: 'center' }}>
                        {tile.title}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        );
    }
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Sidebar */}
      <Paper
        sx={{
          width: sidebarOpen ? 280 : 70,
          backgroundColor: '#212121',
          color: 'white',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 2,
          position: 'fixed',
          height: '100vh',
          zIndex: 1000,
          transition: 'width 0.3s ease',
          borderRadius: 0,
        }}
      >
        {/* Header */}
        <Box sx={{ p: 2, borderBottom: '1px solid #424242', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {sidebarOpen && (
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  backgroundColor: '#0172ff',
                  borderRadius: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mr: 1,
                }}
              >
                <School sx={{ color: 'white', fontSize: 20 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                COLLEGE
              </Typography>
            </Box>
          )}
          <IconButton
            onClick={toggleSidebar}
            sx={{
              color: 'white',
              ml: sidebarOpen ? 0 : 'auto',
              mr: sidebarOpen ? 0 : 'auto',
            }}
          >
            <MenuIcon />
          </IconButton>
        </Box>

        {/* Menu Items */}
        <Box sx={{ flex: 1, p: 1 }}>
          {menuItems.map((item, index) => (
            <Tooltip
              key={index}
              title={!sidebarOpen ? item.label : ''}
              placement="right"
              arrow
            >
              <Box
                onClick={() => handleMenuClick(item.key)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  p: 2,
                  borderRadius: 1,
                  mb: 0.5,
                  cursor: 'pointer',
                  backgroundColor: activePage === item.key ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  },
                  justifyContent: sidebarOpen ? 'flex-start' : 'center',
                }}
              >
                {item.icon}
                {sidebarOpen && (
                  <Typography sx={{ ml: 2, fontSize: '0.9rem' }}>
                    {item.label}
                  </Typography>
                )}
              </Box>
            </Tooltip>
          ))}
        </Box>
      </Paper>

      {/* Main Content */}
      <Box sx={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column',
        marginLeft: sidebarOpen ? '280px' : '70px', // Account for fixed sidebar width
        height: '100vh',
        overflow: 'hidden',
        transition: 'margin-left 0.3s ease',
      }}>
        {/* Top Bar */}
        <Paper
          sx={{
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 3,
            backgroundColor: 'white',
            boxShadow: 1,
            position: 'sticky',
            top: 0,
            zIndex: 100,
          }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Admin
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Jason Statham
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            {/* Search Bar */}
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
                width: { xs: '150px', sm: '250px' },
              }}
            >
              <Box
                sx={{
                  padding: theme.spacing(0, 1.5),
                  height: '100%',
                  position: 'absolute',
                  pointerEvents: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Search />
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
                    paddingLeft: `calc(1em + ${theme.spacing(3.5)})`,
                    transition: theme.transitions.create('width'),
                    width: '100%',
                  },
                }}
              />
            </Box>

            {/* Notification Icon */}
            <IconButton onClick={() => setActivePage('notifications')}>
              <Badge badgeContent={notificationCount} color="error">
                <Notifications />
              </Badge>
            </IconButton>

            <IconButton
              onClick={handleProfileClick}
              sx={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: '#0172ff',
                color: 'white',
                '&:hover': {
                  backgroundColor: '#0056cc',
                },
              }}
            >
              <Person />
            </IconButton>
            <IconButton
              onClick={handleLogout}
              sx={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: '#f44336',
                color: 'white',
                '&:hover': {
                  backgroundColor: '#d32f2f',
                },
              }}
            >
              <Logout />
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
              <MenuItem onClick={() => handleProfileMenuClick('profile')}>Profile</MenuItem>
              <MenuItem onClick={() => handleProfileMenuClick('settings')}>Settings</MenuItem>
              <MenuItem onClick={handleLogout}>Logout</MenuItem>
            </Menu>
          </Box>
        </Paper>

        {/* Dashboard Content */}
        <Box sx={{ 
          flex: 1, 
          p: 2, 
          backgroundColor: '#f9fafb',
          overflow: 'auto',
          height: 'calc(100vh - 64px)', // Subtract top bar height
        }}>
          {renderActivePage()}
        </Box>
      </Box>
    </Box>
  );
};
