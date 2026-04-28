import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  LinearProgress,
} from '@mui/material';
import {
  Search,
  FilterList,
  People,
  Schedule,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Cancel,
} from '@mui/icons-material';

interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  instructorName: string;
}

interface AttendanceStats {
  totalStudents: number;
  presentToday: number;
  absentToday: number;
  lateToday: number;
  overallAttendance: number;
  attendanceTrend: 'up' | 'down';
  trendPercentage: number;
}

const mockAttendance: AttendanceRecord[] = [
  {
    id: '1',
    studentId: 'STU001',
    studentName: 'John Doe',
    courseId: 'CS101',
    courseName: 'Introduction to Programming',
    date: '2024-01-15',
    status: 'present',
    instructorName: 'Dr. Sarah Johnson',
  },
  {
    id: '2',
    studentId: 'STU002',
    studentName: 'Jane Smith',
    courseId: 'CS101',
    courseName: 'Introduction to Programming',
    date: '2024-01-15',
    status: 'late',
    instructorName: 'Dr. Sarah Johnson',
  },
  {
    id: '3',
    studentId: 'STU003',
    studentName: 'Mike Johnson',
    courseId: 'BUS201',
    courseName: 'Business Management',
    date: '2024-01-15',
    status: 'absent',
    instructorName: 'Prof. Michael Brown',
  },
  {
    id: '4',
    studentId: 'STU001',
    studentName: 'John Doe',
    courseId: 'ENG301',
    courseName: 'Advanced Engineering',
    date: '2024-01-15',
    status: 'present',
    instructorName: 'Dr. Emily Davis',
  },
];

const mockStats: AttendanceStats = {
  totalStudents: 150,
  presentToday: 120,
  absentToday: 25,
  lateToday: 5,
  overallAttendance: 80,
  attendanceTrend: 'up',
  trendPercentage: 5.2,
};

export const AttendanceOverview: React.FC = () => {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(mockAttendance);
  const [stats] = useState<AttendanceStats>(mockStats);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCourse, setFilterCourse] = useState('all');

  const filteredAttendance = attendance.filter(record => {
    const matchesSearch = record.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || record.status === filterStatus;
    const matchesCourse = filterCourse === 'all' || record.courseId === filterCourse;
    return matchesSearch && matchesStatus && matchesCourse;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present': return '#4CAF50';
      case 'absent': return '#f44336';
      case 'late': return '#FF9800';
      case 'excused': return '#2196F3';
      default: return '#9E9E9E';
    }
  };

  const getStatusIcon = (status: string): JSX.Element | undefined => {
    switch (status) {
      case 'present': return <CheckCircle />;
      case 'absent': return <Cancel />;
      case 'late': return <Schedule />;
      case 'excused': return <People />;
      default: return undefined;
    }
  };

  const uniqueCourses = Array.from(new Set(attendance.map(record => record.courseId)));

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Attendance Overview
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <People sx={{ fontSize: 40, color: '#4CAF50', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {stats.presentToday}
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
                <Cancel sx={{ fontSize: 40, color: '#f44336', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {stats.absentToday}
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
                <Schedule sx={{ fontSize: 40, color: '#FF9800', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {stats.lateToday}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Late Today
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
                {stats.attendanceTrend === 'up' ? (
                  <TrendingUp sx={{ fontSize: 40, color: '#4CAF50', mr: 2 }} />
                ) : (
                  <TrendingDown sx={{ fontSize: 40, color: '#f44336', mr: 2 }} />
                )}
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {stats.overallAttendance}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Overall Attendance
                  </Typography>
                  <Typography variant="caption" sx={{ 
                    color: stats.attendanceTrend === 'up' ? '#4CAF50' : '#f44336',
                    fontWeight: 'bold'
                  }}>
                    {stats.attendanceTrend === 'up' ? '+' : '-'}{stats.trendPercentage}% from last week
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Attendance Trend Chart */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
            Weekly Attendance Trend
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              This Week: {stats.overallAttendance}%
            </Typography>
            <LinearProgress
              variant="determinate"
              value={stats.overallAttendance}
              sx={{ flex: 1, height: 8, borderRadius: 4 }}
            />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Last Week: {stats.overallAttendance - stats.trendPercentage}%
            </Typography>
            <LinearProgress
              variant="determinate"
              value={stats.overallAttendance - stats.trendPercentage}
              sx={{ flex: 1, height: 8, borderRadius: 4, bgcolor: '#e0e0e0' }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Controls */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
            <TextField
              placeholder="Search attendance records..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
              sx={{ minWidth: 300 }}
            />
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Status</InputLabel>
              <Select
                value={filterStatus}
                label="Status"
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="present">Present</MenuItem>
                <MenuItem value="absent">Absent</MenuItem>
                <MenuItem value="late">Late</MenuItem>
                <MenuItem value="excused">Excused</MenuItem>
              </Select>
            </FormControl>
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Course</InputLabel>
              <Select
                value={filterCourse}
                label="Course"
                onChange={(e) => setFilterCourse(e.target.value)}
              >
                <MenuItem value="all">All Courses</MenuItem>
                {uniqueCourses.map(courseId => (
                  <MenuItem key={courseId} value={courseId}>
                    {courseId}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button
              variant="outlined"
              startIcon={<FilterList />}
              sx={{ ml: 'auto' }}
            >
              Export Report
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Attendance Table */}
      <Card>
        <CardContent>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>Student</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Course</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Instructor</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Time</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredAttendance.map((record) => (
                  <TableRow key={record.id} sx={{ '&:hover': { bgcolor: '#f9f9f9' } }}>
                    <TableCell>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                          {record.studentName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {record.studentId}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                          {record.courseName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {record.courseId}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{record.instructorName}</TableCell>
                    <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Chip
                        icon={getStatusIcon(record.status)}
                        label={record.status}
                        size="small"
                        sx={{
                          bgcolor: getStatusColor(record.status),
                          color: 'white',
                          textTransform: 'capitalize',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      {record.status === 'present' ? '09:00 AM' : 
                       record.status === 'late' ? '09:15 AM' : 
                       record.status === 'absent' ? '--' : 'Excused'}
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
