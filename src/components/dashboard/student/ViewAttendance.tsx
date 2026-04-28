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
  LinearProgress,
  Button,
} from '@mui/material';
import {
  CheckCircle,
  Cancel,
  Warning,
  TrendingUp,
} from '@mui/icons-material';

const attendanceData = [
  {
    course: 'Google Cloud Certification for Generative AI',
    code: 'CSA6414',
    totalClasses: 15,
    attended: 14,
    absent: 1,
    percentage: 93,
    status: 'Excellent',
  },
  {
    course: 'Mentor Mentee Meeting',
    code: 'MMA1193',
    totalClasses: 13,
    attended: 9,
    absent: 4,
    percentage: 69,
    status: 'Good',
  },
  {
    course: 'Data Structures & Algorithms',
    code: 'CS-301',
    totalClasses: 30,
    attended: 28,
    absent: 2,
    percentage: 93,
    status: 'Excellent',
  },
  {
    course: 'Database Management Systems',
    code: 'CS-302',
    totalClasses: 25,
    attended: 22,
    absent: 3,
    percentage: 88,
    status: 'Good',
  },
  {
    course: 'Software Engineering',
    code: 'CS-303',
    totalClasses: 20,
    attended: 18,
    absent: 2,
    percentage: 90,
    status: 'Excellent',
  },
  {
    course: 'Computer Networks',
    code: 'CS-304',
    totalClasses: 15,
    attended: 12,
    absent: 3,
    percentage: 80,
    status: 'Good',
  },
];

const recentAttendance = [
  { date: '2024-01-12', course: 'CS-301', status: 'Present', time: '10:00 AM' },
  { date: '2024-01-12', course: 'CS-302', status: 'Present', time: '2:00 PM' },
  { date: '2024-01-11', course: 'CS-303', status: 'Present', time: '3:00 PM' },
  { date: '2024-01-11', course: 'CS-304', status: 'Absent', time: '11:00 AM' },
  { date: '2024-01-10', course: 'CS-301', status: 'Present', time: '10:00 AM' },
];

export const ViewAttendance: React.FC = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Excellent':
        return 'success';
      case 'Good':
        return 'primary';
      case 'Warning':
        return 'warning';
      default:
        return 'error';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Present':
        return <CheckCircle sx={{ color: '#4CAF50' }} />;
      case 'Absent':
        return <Cancel sx={{ color: '#f44336' }} />;
      default:
        return <Warning sx={{ color: '#FFA726' }} />;
    }
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        View Attendance
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <CheckCircle sx={{ color: '#4CAF50', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    80
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Classes Attended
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
                <Cancel sx={{ color: '#f44336', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    10
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Absences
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
                <TrendingUp sx={{ color: '#195BFF', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    88.9%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Overall Attendance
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
                <Warning sx={{ color: '#FFA726', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    2
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Courses at Risk
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Course-wise Attendance Table */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Course-wise Attendance
          </Typography>
          <TableContainer component={Paper} sx={{ boxShadow: 1 }}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid #e0e0e0' }}>
                    S No.
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid #e0e0e0' }}>
                    Course Code
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid #e0e0e0' }}>
                    Course Name
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid #e0e0e0' }}>
                    Class Attended
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid #e0e0e0' }}>
                    Attended Hours
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid #e0e0e0' }}>
                    Total Class
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid #e0e0e0' }}>
                    Total Hours
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid #e0e0e0' }}>
                    %
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid #e0e0e0' }}>
                    View
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {attendanceData.map((course, index) => (
                  <TableRow key={index} sx={{ '&:hover': { bgcolor: '#f9f9f9' } }}>
                    <TableCell sx={{ border: '1px solid #e0e0e0' }}>
                      {index + 1}
                    </TableCell>
                    <TableCell sx={{ border: '1px solid #e0e0e0', fontWeight: 'medium' }}>
                      {course.code}
                    </TableCell>
                    <TableCell sx={{ border: '1px solid #e0e0e0' }}>
                      {course.course}
                    </TableCell>
                    <TableCell sx={{ border: '1px solid #e0e0e0' }}>
                      {course.attended}
                    </TableCell>
                    <TableCell sx={{ border: '1px solid #e0e0e0' }}>
                      {course.attended}
                    </TableCell>
                    <TableCell sx={{ border: '1px solid #e0e0e0' }}>
                      {course.totalClasses}
                    </TableCell>
                    <TableCell sx={{ border: '1px solid #e0e0e0' }}>
                      {course.totalClasses}
                    </TableCell>
                    <TableCell sx={{ border: '1px solid #e0e0e0' }}>
                      <Chip
                        label={`${course.percentage}%`}
                        sx={{
                          bgcolor: course.percentage >= 90 ? '#4CAF50' : course.percentage >= 75 ? '#FFA726' : '#f44336',
                          color: 'white',
                          fontWeight: 'bold',
                          minWidth: 60,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ border: '1px solid #e0e0e0' }}>
                      <Button
                        variant="contained"
                        size="small"
                        sx={{
                          bgcolor: '#f44336',
                          '&:hover': { bgcolor: '#d32f2f' },
                          textTransform: 'none',
                        }}
                      >
                        Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Recent Attendance */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Recent Attendance
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Date</TableCell>
                  <TableCell>Course</TableCell>
                  <TableCell>Time</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {recentAttendance.map((record, index) => (
                  <TableRow key={index}>
                    <TableCell>{record.date}</TableCell>
                    <TableCell>{record.course}</TableCell>
                    <TableCell>{record.time}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        {getStatusIcon(record.status)}
                        <Typography sx={{ ml: 1 }}>{record.status}</Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};
