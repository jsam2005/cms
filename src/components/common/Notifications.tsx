import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  Button,
  Tabs,
  Tab,
  Divider,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  Event,
  Assignment,
  Warning,
  Info,
  CheckCircle,
  Delete,
  MarkEmailRead,
} from '@mui/icons-material';

interface Notification {
  id: number;
  type: 'event' | 'assignment' | 'warning' | 'info' | 'success';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: 1,
    type: 'assignment',
    title: 'New Assignment Posted',
    message: 'Data Structures Assignment 3 has been posted. Due date: Nov 15, 2024',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 2,
    type: 'event',
    title: 'Upcoming Exam',
    message: 'Mathematics Midterm Exam scheduled for Nov 20, 2024',
    time: '5 hours ago',
    read: false,
  },
  {
    id: 3,
    type: 'warning',
    title: 'Low Attendance',
    message: 'Your attendance is below 75%. Please attend classes regularly.',
    time: '1 day ago',
    read: true,
  },
  {
    id: 4,
    type: 'success',
    title: 'Payment Confirmed',
    message: 'Your semester fee payment has been successfully processed.',
    time: '2 days ago',
    read: true,
  },
  {
    id: 5,
    type: 'info',
    title: 'Library Notice',
    message: 'Library will be closed on Nov 18, 2024 for maintenance.',
    time: '3 days ago',
    read: true,
  },
];

export const NotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'event':
        return <Event sx={{ color: '#2196F3' }} />;
      case 'assignment':
        return <Assignment sx={{ color: '#FF9800' }} />;
      case 'warning':
        return <Warning sx={{ color: '#f44336' }} />;
      case 'success':
        return <CheckCircle sx={{ color: '#4CAF50' }} />;
      default:
        return <Info sx={{ color: '#9C27B0' }} />;
    }
  };

  const handleMarkAsRead = (id: number) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const handleDelete = (id: number) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const filteredNotifications = notifications.filter(notif => {
    if (tabValue === 0) return true; // All
    if (tabValue === 1) return !notif.read; // Unread
    return notif.read; // Read
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1A1A1A' }}>
          Notifications
        </Typography>
        <Chip
          label={`${unreadCount} Unread`}
          color="primary"
          size="small"
        />
      </Box>

      <Card sx={{ mb: 2 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label={`All (${notifications.length})`} />
            <Tab label={`Unread (${unreadCount})`} />
            <Tab label={`Read (${notifications.length - unreadCount})`} />
          </Tabs>
        </Box>

        <CardContent sx={{ p: 0 }}>
          <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              size="small"
              startIcon={<MarkEmailRead />}
              onClick={handleMarkAllAsRead}
              disabled={unreadCount === 0}
            >
              Mark All as Read
            </Button>
          </Box>

          {filteredNotifications.length === 0 ? (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <NotificationsIcon sx={{ fontSize: 60, color: '#ccc', mb: 2 }} />
              <Typography color="text.secondary">
                No notifications to display
              </Typography>
            </Box>
          ) : (
            <List sx={{ p: 0 }}>
              {filteredNotifications.map((notification, index) => (
                <React.Fragment key={notification.id}>
                  <ListItem
                    sx={{
                      bgcolor: notification.read ? 'transparent' : 'rgba(1, 114, 255, 0.05)',
                      '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.02)' },
                      py: 2,
                    }}
                    secondaryAction={
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        {!notification.read && (
                          <IconButton
                            edge="end"
                            size="small"
                            onClick={() => handleMarkAsRead(notification.id)}
                            title="Mark as read"
                          >
                            <MarkEmailRead fontSize="small" />
                          </IconButton>
                        )}
                        <IconButton
                          edge="end"
                          size="small"
                          onClick={() => handleDelete(notification.id)}
                          title="Delete"
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </Box>
                    }
                  >
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      {getIcon(notification.type)}
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography
                            variant="subtitle2"
                            sx={{ fontWeight: notification.read ? 'normal' : 'bold' }}
                          >
                            {notification.title}
                          </Typography>
                          {!notification.read && (
                            <Box
                              sx={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                bgcolor: '#0172ff',
                              }}
                            />
                          )}
                        </Box>
                      }
                      secondary={
                        <Box sx={{ mt: 0.5 }}>
                          <Typography variant="body2" color="text.secondary">
                            {notification.message}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                            {notification.time}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                  {index < filteredNotifications.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};



