import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  Switch,
  FormControlLabel,
  Divider,
  Alert,
  Snackbar,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Avatar,
  IconButton,
} from '@mui/material';
import {
  Save,
  Security,
  Notifications,
  School,
  Person,
  Email,
  Lock,
  Backup,
  Restore,
  Upload,
} from '@mui/icons-material';

interface SystemSettings {
  siteName: string;
  siteDescription: string;
  adminEmail: string;
  supportEmail: string;
  maxFileSize: number;
  allowedFileTypes: string[];
  sessionTimeout: number;
  maintenanceMode: boolean;
  registrationEnabled: boolean;
  emailNotifications: boolean;
  smsNotifications: boolean;
  backupEnabled: boolean;
  backupFrequency: string;
  securityLevel: 'low' | 'medium' | 'high';
  passwordPolicy: {
    minLength: number;
    requireUppercase: boolean;
    requireLowercase: boolean;
    requireNumbers: boolean;
    requireSpecialChars: boolean;
  };
}

const defaultSettings: SystemSettings = {
  siteName: 'College Management System',
  siteDescription: 'A comprehensive college management system for students, faculty, and administrators',
  adminEmail: 'admin@college.com',
  supportEmail: 'support@college.com',
  maxFileSize: 10, // MB
  allowedFileTypes: ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png'],
  sessionTimeout: 30, // minutes
  maintenanceMode: false,
  registrationEnabled: true,
  emailNotifications: true,
  smsNotifications: false,
  backupEnabled: true,
  backupFrequency: 'daily',
  securityLevel: 'medium',
  passwordPolicy: {
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: false,
  },
};

export const Settings: React.FC = () => {
  const [settings, setSettings] = useState<SystemSettings>(defaultSettings);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSaveSettings = () => {
    try {
      // Here you would typically save to backend
      console.log('Saving settings:', settings);
      setShowSuccess(true);
    } catch (error) {
      setErrorMessage('Failed to save settings');
      setShowError(true);
    }
  };

  const handleResetSettings = () => {
    setSettings(defaultSettings);
  };

  const handleBackup = () => {
    // Simulate backup process
    console.log('Creating backup...');
    setShowSuccess(true);
  };

  const handleRestore = () => {
    // Simulate restore process
    console.log('Restoring from backup...');
    setShowSuccess(true);
  };

  const updateSetting = (key: keyof SystemSettings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const updatePasswordPolicy = (key: keyof SystemSettings['passwordPolicy'], value: any) => {
    setSettings(prev => ({
      ...prev,
      passwordPolicy: { ...prev.passwordPolicy, [key]: value }
    }));
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        System Settings
      </Typography>

      <Grid container spacing={3}>
        {/* General Settings */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <School sx={{ fontSize: 24, color: '#4CAF50', mr: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  General Settings
                </Typography>
              </Box>
              
              <TextField
                fullWidth
                label="Site Name"
                value={settings.siteName}
                onChange={(e) => updateSetting('siteName', e.target.value)}
                sx={{ mb: 2 }}
              />
              
              <TextField
                fullWidth
                label="Site Description"
                multiline
                rows={3}
                value={settings.siteDescription}
                onChange={(e) => updateSetting('siteDescription', e.target.value)}
                sx={{ mb: 2 }}
              />
              
              <TextField
                fullWidth
                label="Admin Email"
                type="email"
                value={settings.adminEmail}
                onChange={(e) => updateSetting('adminEmail', e.target.value)}
                sx={{ mb: 2 }}
              />
              
              <TextField
                fullWidth
                label="Support Email"
                type="email"
                value={settings.supportEmail}
                onChange={(e) => updateSetting('supportEmail', e.target.value)}
                sx={{ mb: 2 }}
              />
              
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.registrationEnabled}
                    onChange={(e) => updateSetting('registrationEnabled', e.target.checked)}
                  />
                }
                label="Enable User Registration"
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Security Settings */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Security sx={{ fontSize: 24, color: '#f44336', mr: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Security Settings
                </Typography>
              </Box>
              
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Security Level</InputLabel>
                <Select
                  value={settings.securityLevel}
                  label="Security Level"
                  onChange={(e) => updateSetting('securityLevel', e.target.value)}
                >
                  <MenuItem value="low">Low</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="high">High</MenuItem>
                </Select>
              </FormControl>
              
              <TextField
                fullWidth
                label="Session Timeout (minutes)"
                type="number"
                value={settings.sessionTimeout}
                onChange={(e) => updateSetting('sessionTimeout', Number(e.target.value))}
                sx={{ mb: 2 }}
              />
              
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.maintenanceMode}
                    onChange={(e) => updateSetting('maintenanceMode', e.target.checked)}
                  />
                }
                label="Maintenance Mode"
              />
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                Password Policy
              </Typography>
              
              <TextField
                fullWidth
                label="Minimum Length"
                type="number"
                value={settings.passwordPolicy.minLength}
                onChange={(e) => updatePasswordPolicy('minLength', Number(e.target.value))}
                sx={{ mb: 2 }}
              />
              
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.passwordPolicy.requireUppercase}
                    onChange={(e) => updatePasswordPolicy('requireUppercase', e.target.checked)}
                  />
                }
                label="Require Uppercase"
              />
              
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.passwordPolicy.requireLowercase}
                    onChange={(e) => updatePasswordPolicy('requireLowercase', e.target.checked)}
                  />
                }
                label="Require Lowercase"
              />
              
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.passwordPolicy.requireNumbers}
                    onChange={(e) => updatePasswordPolicy('requireNumbers', e.target.checked)}
                  />
                }
                label="Require Numbers"
              />
              
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.passwordPolicy.requireSpecialChars}
                    onChange={(e) => updatePasswordPolicy('requireSpecialChars', e.target.checked)}
                  />
                }
                label="Require Special Characters"
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Notification Settings */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Notifications sx={{ fontSize: 24, color: '#FF9800', mr: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Notification Settings
                </Typography>
              </Box>
              
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.emailNotifications}
                    onChange={(e) => updateSetting('emailNotifications', e.target.checked)}
                  />
                }
                label="Email Notifications"
              />
              
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.smsNotifications}
                    onChange={(e) => updateSetting('smsNotifications', e.target.checked)}
                  />
                }
                label="SMS Notifications"
              />
            </CardContent>
          </Card>
        </Grid>

        {/* File Upload Settings */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Upload sx={{ fontSize: 24, color: '#2196F3', mr: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  File Upload Settings
                </Typography>
              </Box>
              
              <TextField
                fullWidth
                label="Maximum File Size (MB)"
                type="number"
                value={settings.maxFileSize}
                onChange={(e) => updateSetting('maxFileSize', Number(e.target.value))}
                sx={{ mb: 2 }}
              />
              
              <TextField
                fullWidth
                label="Allowed File Types"
                value={settings.allowedFileTypes.join(', ')}
                onChange={(e) => updateSetting('allowedFileTypes', e.target.value.split(', '))}
                placeholder="pdf, doc, docx, jpg, jpeg, png"
                sx={{ mb: 2 }}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Backup Settings */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Backup sx={{ fontSize: 24, color: '#9C27B0', mr: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Backup Settings
                </Typography>
              </Box>
              
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.backupEnabled}
                    onChange={(e) => updateSetting('backupEnabled', e.target.checked)}
                  />
                }
                label="Enable Automatic Backup"
              />
              
              <FormControl fullWidth sx={{ mt: 2 }}>
                <InputLabel>Backup Frequency</InputLabel>
                <Select
                  value={settings.backupFrequency}
                  label="Backup Frequency"
                  onChange={(e) => updateSetting('backupFrequency', e.target.value)}
                >
                  <MenuItem value="daily">Daily</MenuItem>
                  <MenuItem value="weekly">Weekly</MenuItem>
                  <MenuItem value="monthly">Monthly</MenuItem>
                </Select>
              </FormControl>
              
              <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                <Button
                  variant="outlined"
                  startIcon={<Backup />}
                  onClick={handleBackup}
                  fullWidth
                >
                  Create Backup
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Restore />}
                  onClick={handleRestore}
                  fullWidth
                >
                  Restore
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Admin Profile */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Person sx={{ fontSize: 24, color: '#4CAF50', mr: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Admin Profile
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ width: 60, height: 60, mr: 2, bgcolor: '#0172ff' }}>
                  A
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    Admin User
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    System Administrator
                  </Typography>
                </Box>
              </Box>
              
              <TextField
                fullWidth
                label="Full Name"
                defaultValue="Admin User"
                sx={{ mb: 2 }}
              />
              
              <TextField
                fullWidth
                label="Email"
                type="email"
                defaultValue="admin@college.com"
                sx={{ mb: 2 }}
              />
              
              <Button
                variant="outlined"
                startIcon={<Lock />}
                fullWidth
              >
                Change Password
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Action Buttons */}
      <Box sx={{ display: 'flex', gap: 2, mt: 4, justifyContent: 'flex-end' }}>
        <Button
          variant="outlined"
          onClick={handleResetSettings}
        >
          Reset to Default
        </Button>
        <Button
          variant="contained"
          startIcon={<Save />}
          onClick={handleSaveSettings}
        >
          Save Settings
        </Button>
      </Box>

      {/* Success/Error Messages */}
      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={() => setShowSuccess(false)} severity="success">
          Settings saved successfully!
        </Alert>
      </Snackbar>

      <Snackbar
        open={showError}
        autoHideDuration={5000}
        onClose={() => setShowError(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={() => setShowError(false)} severity="error">
          {errorMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};






