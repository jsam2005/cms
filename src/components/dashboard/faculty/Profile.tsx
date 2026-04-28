import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Avatar,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Divider,
  Paper,
  Chip,
  IconButton,
} from '@mui/material';
import {
  Edit,
  Save,
  Cancel,
  Email,
  Phone,
  LocationOn,
  School,
  Work,
  CalendarToday,
  Person,
  Security,
  Notifications,
  Language,
} from '@mui/icons-material';

const profileData = {
  personalInfo: {
    firstName: 'Dr. Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@university.edu',
    phone: '+1 (555) 123-4567',
    department: 'Computer Science',
    designation: 'Associate Professor',
    employeeId: 'EMP-2024-001',
    joiningDate: '2020-09-01',
    office: 'Room 205, Computer Science Building',
    specialization: 'Data Structures, Algorithms, Software Engineering',
  },
  academicInfo: {
    qualification: 'Ph.D. in Computer Science',
    university: 'Stanford University',
    yearOfCompletion: '2018',
    researchAreas: ['Machine Learning', 'Data Mining', 'Software Engineering'],
    publications: 25,
    citations: 150,
    hIndex: 12,
  },
  teachingInfo: {
    currentCourses: ['Data Structures & Algorithms', 'Database Management Systems', 'Software Engineering'],
    totalStudents: 160,
    yearsOfExperience: 6,
    teachingHours: 12,
    officeHours: 'Monday-Friday, 2:00 PM - 4:00 PM',
  },
  accountSettings: {
    notifications: {
      email: true,
      sms: false,
      push: true,
    },
    privacy: {
      profileVisibility: 'Public',
      contactInfo: 'Faculty Only',
    },
    language: 'English',
    timezone: 'EST (UTC-5)',
  },
};

export const Profile: React.FC = () => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState('personal');

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const renderPersonalInfo = () => (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Personal Information
          </Typography>
          {!isEditing ? (
            <Button
              variant="outlined"
              startIcon={<Edit />}
              onClick={handleEdit}
              sx={{
                borderColor: '#195BFF',
                color: '#195BFF',
                '&:hover': { 
                  borderColor: '#0F3FD9',
                  bgcolor: 'rgba(25, 91, 255, 0.1)',
                },
              }}
            >
              Edit
            </Button>
          ) : (
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="contained"
                startIcon={<Save />}
                onClick={handleSave}
                sx={{
                  bgcolor: '#4CAF50',
                  '&:hover': { bgcolor: '#388E3C' },
                }}
              >
                Save
              </Button>
              <Button
                variant="outlined"
                startIcon={<Cancel />}
                onClick={handleCancel}
                sx={{
                  borderColor: '#f44336',
                  color: '#f44336',
                  '&:hover': { 
                    borderColor: '#d32f2f',
                    bgcolor: 'rgba(244, 67, 54, 0.1)',
                  },
                }}
              >
                Cancel
              </Button>
            </Box>
          )}
        </Box>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="First Name"
              value={profileData.personalInfo.firstName}
              disabled={!isEditing}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Last Name"
              value={profileData.personalInfo.lastName}
              disabled={!isEditing}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Email"
              value={profileData.personalInfo.email}
              disabled={!isEditing}
              InputProps={{
                startAdornment: <Email sx={{ color: 'text.secondary', mr: 1 }} />,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Phone"
              value={profileData.personalInfo.phone}
              disabled={!isEditing}
              InputProps={{
                startAdornment: <Phone sx={{ color: 'text.secondary', mr: 1 }} />,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Department"
              value={profileData.personalInfo.department}
              disabled={!isEditing}
              InputProps={{
                startAdornment: <School sx={{ color: 'text.secondary', mr: 1 }} />,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Designation"
              value={profileData.personalInfo.designation}
              disabled={!isEditing}
              InputProps={{
                startAdornment: <Work sx={{ color: 'text.secondary', mr: 1 }} />,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Employee ID"
              value={profileData.personalInfo.employeeId}
              disabled={!isEditing}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Joining Date"
              value={profileData.personalInfo.joiningDate}
              disabled={!isEditing}
              InputProps={{
                startAdornment: <CalendarToday sx={{ color: 'text.secondary', mr: 1 }} />,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Office Location"
              value={profileData.personalInfo.office}
              disabled={!isEditing}
              InputProps={{
                startAdornment: <LocationOn sx={{ color: 'text.secondary', mr: 1 }} />,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Specialization"
              value={profileData.personalInfo.specialization}
              disabled={!isEditing}
              multiline
              rows={2}
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  const renderAcademicInfo = () => (
    <Card>
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
          Academic Information
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Qualification"
              value={profileData.academicInfo.qualification}
              disabled
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="University"
              value={profileData.academicInfo.university}
              disabled
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Year of Completion"
              value={profileData.academicInfo.yearOfCompletion}
              disabled
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Publications"
              value={profileData.academicInfo.publications}
              disabled
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Citations"
              value={profileData.academicInfo.citations}
              disabled
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="H-Index"
              value={profileData.academicInfo.hIndex}
              disabled
            />
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
              Research Areas:
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {profileData.academicInfo.researchAreas.map((area, index) => (
                <Chip
                  key={index}
                  label={area}
                  color="primary"
                  variant="outlined"
                />
              ))}
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  const renderTeachingInfo = () => (
    <Card>
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
          Teaching Information
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Years of Experience"
              value={profileData.teachingInfo.yearsOfExperience}
              disabled
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Teaching Hours (per week)"
              value={profileData.teachingInfo.teachingHours}
              disabled
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Total Students"
              value={profileData.teachingInfo.totalStudents}
              disabled
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Office Hours"
              value={profileData.teachingInfo.officeHours}
              disabled
            />
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
              Current Courses:
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {profileData.teachingInfo.currentCourses.map((course, index) => (
                <Chip
                  key={index}
                  label={course}
                  color="secondary"
                  variant="outlined"
                />
              ))}
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  const renderAccountSettings = () => (
    <Card>
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
          Account Settings
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 2 }}>
              Notifications
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Email sx={{ color: 'text.secondary', mr: 1 }} />
                  <Typography variant="body2">Email Notifications</Typography>
                </Box>
                <Chip
                  label={profileData.accountSettings.notifications.email ? 'Enabled' : 'Disabled'}
                  color={profileData.accountSettings.notifications.email ? 'success' : 'default'}
                  size="small"
                />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Phone sx={{ color: 'text.secondary', mr: 1 }} />
                  <Typography variant="body2">SMS Notifications</Typography>
                </Box>
                <Chip
                  label={profileData.accountSettings.notifications.sms ? 'Enabled' : 'Disabled'}
                  color={profileData.accountSettings.notifications.sms ? 'success' : 'default'}
                  size="small"
                />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Notifications sx={{ color: 'text.secondary', mr: 1 }} />
                  <Typography variant="body2">Push Notifications</Typography>
                </Box>
                <Chip
                  label={profileData.accountSettings.notifications.push ? 'Enabled' : 'Disabled'}
                  color={profileData.accountSettings.notifications.push ? 'success' : 'default'}
                  size="small"
                />
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Profile Visibility</InputLabel>
              <Select
                label="Profile Visibility"
                value={profileData.accountSettings.privacy.profileVisibility}
                disabled
              >
                <MenuItem value="Public">Public</MenuItem>
                <MenuItem value="Faculty Only">Faculty Only</MenuItem>
                <MenuItem value="Private">Private</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Language</InputLabel>
              <Select
                label="Language"
                value={profileData.accountSettings.language}
                disabled
              >
                <MenuItem value="English">English</MenuItem>
                <MenuItem value="Spanish">Spanish</MenuItem>
                <MenuItem value="French">French</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Profile
      </Typography>

      {/* Profile Header */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Avatar
              sx={{
                width: 100,
                height: 100,
                bgcolor: '#E91E63',
                fontSize: 40,
                mr: 3,
              }}
            >
              SJ
            </Avatar>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                {profileData.personalInfo.firstName} {profileData.personalInfo.lastName}
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
                {profileData.personalInfo.designation}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {profileData.personalInfo.department}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Tab Navigation */}
      <Paper sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex' }}>
          {[
            { key: 'personal', label: 'Personal Info' },
            { key: 'academic', label: 'Academic Info' },
            { key: 'teaching', label: 'Teaching Info' },
            { key: 'settings', label: 'Account Settings' },
          ].map((tab) => (
            <Button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              sx={{
                flex: 1,
                py: 2,
                color: activeTab === tab.key ? '#195BFF' : 'text.secondary',
                borderBottom: activeTab === tab.key ? '2px solid #195BFF' : '2px solid transparent',
                '&:hover': {
                  bgcolor: 'rgba(25, 91, 255, 0.1)',
                },
              }}
            >
              {tab.label}
            </Button>
          ))}
        </Box>
      </Paper>

      {/* Tab Content */}
      {activeTab === 'personal' && renderPersonalInfo()}
      {activeTab === 'academic' && renderAcademicInfo()}
      {activeTab === 'teaching' && renderTeachingInfo()}
      {activeTab === 'settings' && renderAccountSettings()}
    </Box>
  );
};








