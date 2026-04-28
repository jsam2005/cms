import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Group,
  Add,
  Edit,
  Delete,
  Search,
  FilterList,
  Person,
  Email,
  Phone,
  School,
  Visibility,
  Block,
  CheckCircle,
} from '@mui/icons-material';

const studentData = [
  {
    id: 1,
    name: 'John Smith',
    studentId: 'STU-2024-001',
    email: 'john.smith@university.edu',
    phone: '+1 (555) 123-4567',
    course: 'Computer Science',
    year: '3rd Year',
    gpa: 3.8,
    status: 'Active',
    enrollmentDate: '2022-09-01',
    lastLogin: '2024-01-15',
    avatar: 'JS',
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    studentId: 'STU-2024-002',
    email: 'sarah.johnson@university.edu',
    phone: '+1 (555) 234-5678',
    course: 'Computer Science',
    year: '2nd Year',
    gpa: 3.9,
    status: 'Active',
    enrollmentDate: '2023-09-01',
    lastLogin: '2024-01-14',
    avatar: 'SJ',
  },
  {
    id: 3,
    name: 'Mike Wilson',
    studentId: 'STU-2024-003',
    email: 'mike.wilson@university.edu',
    phone: '+1 (555) 345-6789',
    course: 'Information Technology',
    year: '4th Year',
    gpa: 2.8,
    status: 'Suspended',
    enrollmentDate: '2021-09-01',
    lastLogin: '2024-01-10',
    avatar: 'MW',
  },
  {
    id: 4,
    name: 'Emily Davis',
    studentId: 'STU-2024-004',
    email: 'emily.davis@university.edu',
    phone: '+1 (555) 456-7890',
    course: 'Computer Science',
    year: '1st Year',
    gpa: 3.5,
    status: 'Active',
    enrollmentDate: '2024-09-01',
    lastLogin: '2024-01-15',
    avatar: 'ED',
  },
];

const courseStats = [
  {
    course: 'Computer Science',
    totalStudents: 125,
    active: 118,
    suspended: 5,
    graduated: 2,
    averageGPA: 3.4,
  },
  {
    course: 'Information Technology',
    totalStudents: 89,
    active: 82,
    suspended: 4,
    graduated: 3,
    averageGPA: 3.2,
  },
  {
    course: 'Software Engineering',
    totalStudents: 67,
    active: 64,
    suspended: 2,
    graduated: 1,
    averageGPA: 3.6,
  },
];

export const StudentManagement: React.FC = () => {
  const [openDialog, setOpenDialog] = React.useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'success';
      case 'Suspended':
        return 'error';
      case 'Graduated':
        return 'primary';
      case 'Inactive':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getGPAColor = (gpa: number) => {
    if (gpa >= 3.7) return '#4CAF50';
    if (gpa >= 3.0) return '#FFA726';
    if (gpa >= 2.0) return '#FF9800';
    return '#f44336';
  };

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Student Management
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Group sx={{ color: '#4CAF50', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {studentData.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Students
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <CheckCircle sx={{ color: '#195BFF', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {studentData.filter(s => s.status === 'Active').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Students
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Block sx={{ color: '#f44336', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {studentData.filter(s => s.status === 'Suspended').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Suspended
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <School sx={{ color: '#9C27B0', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    3.4
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Average GPA
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Course Statistics */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Course Statistics
          </Typography>
          <Grid container spacing={3}>
            {courseStats.map((stat, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper sx={{ p: 3, bgcolor: '#F7F8FB' }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                    {stat.course}
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      Total Students: {stat.totalStudents}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      Active: {stat.active} | Suspended: {stat.suspended} | Graduated: {stat.graduated}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                      Average GPA: {stat.averageGPA}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Search & Filters
          </Typography>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                size="small"
                label="Search Students"
                placeholder="Name, ID, or Email"
                InputProps={{
                  startAdornment: <Search sx={{ color: 'text.secondary', mr: 1 }} />,
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Course</InputLabel>
                <Select label="Course" defaultValue="">
                  <MenuItem value="">All Courses</MenuItem>
                  <MenuItem value="Computer Science">Computer Science</MenuItem>
                  <MenuItem value="Information Technology">Information Technology</MenuItem>
                  <MenuItem value="Software Engineering">Software Engineering</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Year</InputLabel>
                <Select label="Year" defaultValue="">
                  <MenuItem value="">All Years</MenuItem>
                  <MenuItem value="1st Year">1st Year</MenuItem>
                  <MenuItem value="2nd Year">2nd Year</MenuItem>
                  <MenuItem value="3rd Year">3rd Year</MenuItem>
                  <MenuItem value="4th Year">4th Year</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Status</InputLabel>
                <Select label="Status" defaultValue="">
                  <MenuItem value="">All Status</MenuItem>
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Suspended">Suspended</MenuItem>
                  <MenuItem value="Graduated">Graduated</MenuItem>
                  <MenuItem value="Inactive">Inactive</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Quick Actions
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="contained"
                startIcon={<Add />}
                fullWidth
                onClick={handleOpenDialog}
                sx={{
                  bgcolor: '#4CAF50',
                  '&:hover': { bgcolor: '#388E3C' },
                }}
              >
                Add Student
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="outlined"
                startIcon={<FilterList />}
                fullWidth
                sx={{
                  borderColor: '#195BFF',
                  color: '#195BFF',
                  '&:hover': { 
                    borderColor: '#0F3FD9',
                    bgcolor: 'rgba(25, 91, 255, 0.1)',
                  },
                }}
              >
                Advanced Filter
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="outlined"
                startIcon={<Email />}
                fullWidth
                sx={{
                  borderColor: '#FFA726',
                  color: '#FFA726',
                  '&:hover': { 
                    borderColor: '#F57C00',
                    bgcolor: 'rgba(255, 167, 38, 0.1)',
                  },
                }}
              >
                Send Email
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="outlined"
                startIcon={<School />}
                fullWidth
                sx={{
                  borderColor: '#9C27B0',
                  color: '#9C27B0',
                  '&:hover': { 
                    borderColor: '#7B1FA2',
                    bgcolor: 'rgba(156, 39, 176, 0.1)',
                  },
                }}
              >
                Export Data
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Student List
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Student</TableCell>
                  <TableCell>Contact</TableCell>
                  <TableCell>Course & Year</TableCell>
                  <TableCell>GPA</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Last Login</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {studentData.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar sx={{ bgcolor: '#1976D2', mr: 2 }}>
                          {student.avatar}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                            {student.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {student.studentId}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                          <Email sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                          {student.email}
                        </Typography>
                        <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                          <Phone sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                          {student.phone}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                          {student.course}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {student.year}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          fontWeight: 'bold',
                          color: getGPAColor(student.gpa)
                        }}
                      >
                        {student.gpa}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={student.status}
                        color={getStatusColor(student.status) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {student.lastLogin}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <IconButton
                          size="small"
                          sx={{
                            color: '#195BFF',
                            '&:hover': { bgcolor: 'rgba(25, 91, 255, 0.1)' },
                          }}
                        >
                          <Visibility />
                        </IconButton>
                        <IconButton
                          size="small"
                          sx={{
                            color: '#4CAF50',
                            '&:hover': { bgcolor: 'rgba(76, 175, 80, 0.1)' },
                          }}
                        >
                          <Edit />
                        </IconButton>
                        <IconButton
                          size="small"
                          sx={{
                            color: '#f44336',
                            '&:hover': { bgcolor: 'rgba(244, 67, 54, 0.1)' },
                          }}
                        >
                          <Delete />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Add Student Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>Add New Student</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Full Name" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Student ID" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Email" type="email" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Phone Number" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Course</InputLabel>
                <Select label="Course">
                  <MenuItem value="Computer Science">Computer Science</MenuItem>
                  <MenuItem value="Information Technology">Information Technology</MenuItem>
                  <MenuItem value="Software Engineering">Software Engineering</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Year</InputLabel>
                <Select label="Year">
                  <MenuItem value="1st Year">1st Year</MenuItem>
                  <MenuItem value="2nd Year">2nd Year</MenuItem>
                  <MenuItem value="3rd Year">3rd Year</MenuItem>
                  <MenuItem value="4th Year">4th Year</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="GPA" type="number" inputProps={{ min: 0, max: 4, step: 0.1 }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select label="Status">
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Suspended">Suspended</MenuItem>
                  <MenuItem value="Graduated">Graduated</MenuItem>
                  <MenuItem value="Inactive">Inactive</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Enrollment Date" type="date" InputLabelProps={{ shrink: true }} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleCloseDialog}>
            Add Student
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};








