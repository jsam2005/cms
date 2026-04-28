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
} from '@mui/material';
import {
  People,
  CheckCircle,
  Cancel,
  Warning,
  TrendingUp,
  Search,
  FilterList,
} from '@mui/icons-material';

const attendanceData = [
  {
    id: 1,
    studentName: 'John Smith',
    studentId: 'STU-2024-001',
    course: 'Data Structures & Algorithms',
    date: '2024-01-15',
    status: 'Present',
    time: '10:00 AM',
  },
  {
    id: 2,
    studentName: 'Sarah Johnson',
    studentId: 'STU-2024-002',
    course: 'Data Structures & Algorithms',
    date: '2024-01-15',
    status: 'Present',
    time: '10:00 AM',
  },
  {
    id: 3,
    studentName: 'Mike Wilson',
    studentId: 'STU-2024-003',
    course: 'Data Structures & Algorithms',
    date: '2024-01-15',
    status: 'Absent',
    time: '10:00 AM',
  },
  {
    id: 4,
    studentName: 'Emily Davis',
    studentId: 'STU-2024-004',
    course: 'Data Structures & Algorithms',
    date: '2024-01-15',
    status: 'Late',
    time: '10:15 AM',
  },
];

const classStats = [
  {
    course: 'Data Structures & Algorithms',
    totalStudents: 45,
    present: 42,
    absent: 2,
    late: 1,
    attendanceRate: 93.3,
  },
  {
    course: 'Database Management Systems',
    totalStudents: 38,
    present: 35,
    absent: 2,
    late: 1,
    attendanceRate: 92.1,
  },
  {
    course: 'Software Engineering',
    totalStudents: 42,
    present: 40,
    absent: 1,
    late: 1,
    attendanceRate: 95.2,
  },
];

export const AttendanceManagement: React.FC = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Present':
        return 'success';
      case 'Absent':
        return 'error';
      case 'Late':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Present':
        return <CheckCircle sx={{ color: '#4CAF50' }} />;
      case 'Absent':
        return <Cancel sx={{ color: '#f44336' }} />;
      case 'Late':
        return <Warning sx={{ color: '#FFA726' }} />;
      default:
        return <Warning sx={{ color: '#FFA726' }} />;
    }
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Attendance Management
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <People sx={{ color: '#4CAF50', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {attendanceData.length}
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
                <CheckCircle sx={{ color: '#4CAF50', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {attendanceData.filter(s => s.status === 'Present').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Present Today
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
                    {attendanceData.filter(s => s.status === 'Absent').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Absent Today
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
                    93.3%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Overall Attendance
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Filters
          </Typography>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Course</InputLabel>
                <Select label="Course" defaultValue="">
                  <MenuItem value="">All Courses</MenuItem>
                  <MenuItem value="CS-301">Data Structures & Algorithms</MenuItem>
                  <MenuItem value="CS-302">Database Management Systems</MenuItem>
                  <MenuItem value="CS-303">Software Engineering</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                size="small"
                label="Date"
                type="date"
                defaultValue="2024-01-15"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Status</InputLabel>
                <Select label="Status" defaultValue="">
                  <MenuItem value="">All Status</MenuItem>
                  <MenuItem value="Present">Present</MenuItem>
                  <MenuItem value="Absent">Absent</MenuItem>
                  <MenuItem value="Late">Late</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="contained"
                startIcon={<Search />}
                sx={{
                  bgcolor: '#195BFF',
                  '&:hover': { bgcolor: '#0F3FD9' },
                }}
              >
                Search
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Class Statistics */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Class Statistics
          </Typography>
          <Grid container spacing={3}>
            {classStats.map((stat, index) => (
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
                      Present: {stat.present} | Absent: {stat.absent} | Late: {stat.late}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                      Attendance Rate: {stat.attendanceRate}%
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Attendance Records */}
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Attendance Records
            </Typography>
            <Button
              variant="contained"
              startIcon={<FilterList />}
              sx={{
                bgcolor: '#4CAF50',
                '&:hover': { bgcolor: '#388E3C' },
              }}
            >
              Mark Attendance
            </Button>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Student Name</TableCell>
                  <TableCell>Student ID</TableCell>
                  <TableCell>Course</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Time</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {attendanceData.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell>
                      <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                        {record.studentName}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {record.studentId}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {record.course}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {record.date}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {record.time}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        {getStatusIcon(record.status)}
                        <Chip
                          label={record.status}
                          color={getStatusColor(record.status) as any}
                          size="small"
                          sx={{ ml: 1 }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Button
                        size="small"
                        variant="outlined"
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








