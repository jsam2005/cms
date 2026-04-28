import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Switch,
  FormControlLabel,
  TextField,
  Button,
  Divider,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Slider,
  Chip,
  Alert,
} from '@mui/material';
import {
  Notifications,
  Language,
  Palette,
  Security,
  Save,
  RestoreFromTrash,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

export const Settings: React.FC = () => {
  const { user } = useAuth();
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: true,
      sms: false,
      announcements: true,
      grades: true,
      assignments: true,
    },
    appearance: {
      theme: 'light',
      fontSize: 14,
      language: 'en',
    },
    privacy: {
      profileVisibility: 'public',
      showEmail: true,
      showDepartment: true,
    },
    preferences: {
      autoSave: true,
      darkMode: false,
      compactView: false,
    },
  });

  const [showAlert, setShowAlert] = useState(false);

  const handleNotificationChange = (key: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setSettings({
      ...settings,
      notifications: {
        ...settings.notifications,
        [key]: event.target.checked,
      },
    });
  };

  const handleAppearanceChange = (key: string) => (event: any) => {
    setSettings({
      ...settings,
      appearance: {
        ...settings.appearance,
        [key]: event.target.value,
      },
    });
  };

  const handlePrivacyChange = (key: string) => (event: any) => {
    setSettings({
      ...settings,
      privacy: {
        ...settings.privacy,
        [key]: event.target.value,
      },
    });
  };

  const handlePreferenceChange = (key: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setSettings({
      ...settings,
      preferences: {
        ...settings.preferences,
        [key]: event.target.checked,
      },
    });
  };

  const handleSaveSettings = () => {
    // Here you would typically save to backend
    localStorage.setItem('userSettings', JSON.stringify(settings));
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  const handleResetSettings = () => {
    setSettings({
      notifications: {
        email: true,
        push: true,
        sms: false,
        announcements: true,
        grades: true,
        assignments: true,
      },
      appearance: {
        theme: 'light',
        fontSize: 14,
        language: 'en',
      },
      privacy: {
        profileVisibility: 'public',
        showEmail: true,
        showDepartment: true,
      },
      preferences: {
        autoSave: true,
        darkMode: false,
        compactView: false,
      },
    });
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Settings
      </Typography>

      {showAlert && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Settings saved successfully!
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Notifications Settings */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Notifications sx={{ mr: 2, color: '#1976D2' }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Notifications
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.notifications.email}
                      onChange={handleNotificationChange('email')}
                    />
                  }
                  label="Email Notifications"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.notifications.push}
                      onChange={handleNotificationChange('push')}
                    />
                  }
                  label="Push Notifications"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.notifications.sms}
                      onChange={handleNotificationChange('sms')}
                    />
                  }
                  label="SMS Notifications"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.notifications.announcements}
                      onChange={handleNotificationChange('announcements')}
                    />
                  }
                  label="Announcements"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.notifications.grades}
                      onChange={handleNotificationChange('grades')}
                    />
                  }
                  label="Grade Updates"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.notifications.assignments}
                      onChange={handleNotificationChange('assignments')}
                    />
                  }
                  label="Assignment Reminders"
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Appearance Settings */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Palette sx={{ mr: 2, color: '#1976D2' }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Appearance
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <FormControl fullWidth>
                  <InputLabel>Theme</InputLabel>
                  <Select
                    value={settings.appearance.theme}
                    onChange={handleAppearanceChange('theme')}
                    label="Theme"
                  >
                    <MenuItem value="light">Light</MenuItem>
                    <MenuItem value="dark">Dark</MenuItem>
                    <MenuItem value="auto">Auto</MenuItem>
                  </Select>
                </FormControl>

                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Font Size: {settings.appearance.fontSize}px
                  </Typography>
                  <Slider
                    value={settings.appearance.fontSize}
                    onChange={(_, value) => setSettings({
                      ...settings,
                      appearance: { ...settings.appearance, fontSize: value as number }
                    })}
                    min={12}
                    max={20}
                    step={1}
                    marks
                    valueLabelDisplay="auto"
                  />
                </Box>

                <FormControl fullWidth>
                  <InputLabel>Language</InputLabel>
                  <Select
                    value={settings.appearance.language}
                    onChange={handleAppearanceChange('language')}
                    label="Language"
                  >
                    <MenuItem value="en">English</MenuItem>
                    <MenuItem value="es">Spanish</MenuItem>
                    <MenuItem value="fr">French</MenuItem>
                    <MenuItem value="de">German</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Privacy Settings */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Security sx={{ mr: 2, color: '#1976D2' }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Privacy
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <FormControl fullWidth>
                  <InputLabel>Profile Visibility</InputLabel>
                  <Select
                    value={settings.privacy.profileVisibility}
                    onChange={handlePrivacyChange('profileVisibility')}
                    label="Profile Visibility"
                  >
                    <MenuItem value="public">Public</MenuItem>
                    <MenuItem value="friends">Friends Only</MenuItem>
                    <MenuItem value="private">Private</MenuItem>
                  </Select>
                </FormControl>

                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.privacy.showEmail}
                      onChange={(e) => setSettings({
                        ...settings,
                        privacy: { ...settings.privacy, showEmail: e.target.checked }
                      })}
                    />
                  }
                  label="Show Email Address"
                />

                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.privacy.showDepartment}
                      onChange={(e) => setSettings({
                        ...settings,
                        privacy: { ...settings.privacy, showDepartment: e.target.checked }
                      })}
                    />
                  }
                  label="Show Department"
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Preferences */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                Preferences
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.preferences.autoSave}
                      onChange={handlePreferenceChange('autoSave')}
                    />
                  }
                  label="Auto-save Forms"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.preferences.darkMode}
                      onChange={handlePreferenceChange('darkMode')}
                    />
                  }
                  label="Dark Mode"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.preferences.compactView}
                      onChange={handlePreferenceChange('compactView')}
                    />
                  }
                  label="Compact View"
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Action Buttons */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button
                    variant="contained"
                    startIcon={<Save />}
                    onClick={handleSaveSettings}
                    sx={{ bgcolor: '#4CAF50' }}
                  >
                    Save Settings
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<RestoreFromTrash />}
                    onClick={handleResetSettings}
                    sx={{ color: '#f44336' }}
                  >
                    Reset to Default
                  </Button>
                </Box>
                <Chip
                  label={`${user?.role?.toUpperCase()} Settings`}
                  color="primary"
                  variant="outlined"
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};




