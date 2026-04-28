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
  LinearProgress,
  IconButton,
} from '@mui/material';
import {
  BarChart,
  PieChart,
  TrendingUp,
  TrendingDown,
  Download,
  Print,
  Email,
  Assessment,
  School,
  People,
  Schedule,
  Grade,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart as RechartsBarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
} from 'recharts';

const attendanceReport = [
  {
    course: 'Data Structures & Algorithms',
    totalStudents: 45,
    present: 42,
    absent: 2,
    late: 1,
    attendanceRate: 93.3,
    trend: 'up',
  },
  {
    course: 'Database Management Systems',
    totalStudents: 38,
    present: 35,
    absent: 2,
    late: 1,
    attendanceRate: 92.1,
    trend: 'up',
  },
  {
    course: 'Software Engineering',
    totalStudents: 42,
    present: 40,
    absent: 1,
    late: 1,
    attendanceRate: 95.2,
    trend: 'up',
  },
  {
    course: 'Computer Networks',
    totalStudents: 35,
    present: 30,
    absent: 4,
    late: 1,
    attendanceRate: 85.7,
    trend: 'down',
  },
];

const gradeReport = [
  {
    course: 'Data Structures & Algorithms',
    totalStudents: 45,
    averageGrade: 78.5,
    passRate: 85.7,
    gradeDistribution: {
      A: 8,
      B: 15,
      C: 12,
      D: 6,
      F: 4,
    },
  },
  {
    course: 'Database Management Systems',
    totalStudents: 38,
    averageGrade: 82.3,
    passRate: 89.5,
    gradeDistribution: {
      A: 10,
      B: 18,
      C: 8,
      D: 2,
      F: 0,
    },
  },
  {
    course: 'Software Engineering',
    totalStudents: 42,
    averageGrade: 85.1,
    passRate: 92.9,
    gradeDistribution: {
      A: 12,
      B: 20,
      C: 7,
      D: 2,
      F: 1,
    },
  },
];

const assignmentReport = [
  {
    assignment: 'Binary Tree Implementation',
    course: 'Data Structures & Algorithms',
    totalStudents: 45,
    submitted: 42,
    pending: 3,
    submissionRate: 93.3,
    averageScore: 78.5,
  },
  {
    assignment: 'Database Design Project',
    course: 'Database Management Systems',
    totalStudents: 38,
    submitted: 35,
    pending: 3,
    submissionRate: 92.1,
    averageScore: 82.3,
  },
  {
    assignment: 'Software Requirements Document',
    course: 'Software Engineering',
    totalStudents: 42,
    submitted: 40,
    pending: 2,
    submissionRate: 95.2,
    averageScore: 85.1,
  },
];

// Chart data for visual representations
const attendanceTrendData = [
  { week: 'Week 1', present: 42, absent: 3, late: 0 },
  { week: 'Week 2', present: 44, absent: 1, late: 0 },
  { week: 'Week 3', present: 41, absent: 4, late: 0 },
  { week: 'Week 4', present: 43, absent: 2, late: 0 },
  { week: 'Week 5', present: 45, absent: 0, late: 0 },
  { week: 'Week 6', present: 42, absent: 3, late: 0 },
];

const gradeDistributionData = [
  { name: 'A', value: 12, color: '#4CAF50' },
  { name: 'B', value: 18, color: '#2196F3' },
  { name: 'C', value: 8, color: '#FF9800' },
  { name: 'D', value: 2, color: '#FF5722' },
  { name: 'F', value: 1, color: '#f44336' },
];

const coursePerformanceData = [
  { course: 'Data Structures', attendance: 95, grades: 88, assignments: 92 },
  { course: 'Database Systems', attendance: 92, grades: 85, assignments: 89 },
  { course: 'Software Engineering', attendance: 89, grades: 82, assignments: 87 },
  { course: 'Computer Networks', attendance: 87, grades: 79, assignments: 84 },
];

const monthlyStatsData = [
  { month: 'Jan', students: 160, assignments: 45, grades: 42 },
  { month: 'Feb', students: 162, assignments: 48, grades: 46 },
  { month: 'Mar', students: 158, assignments: 42, grades: 40 },
  { month: 'Apr', students: 160, assignments: 50, grades: 48 },
  { month: 'May', students: 165, assignments: 52, grades: 50 },
  { month: 'Jun', students: 160, assignments: 45, grades: 43 },
];

const COLORS = ['#4CAF50', '#2196F3', '#FF9800', '#9C27B0', '#f44336'];

export const Reports: React.FC = () => {
  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? (
      <TrendingUp sx={{ color: '#4CAF50', fontSize: 20 }} />
    ) : (
      <TrendingDown sx={{ color: '#f44336', fontSize: 20 }} />
    );
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A':
        return '#4CAF50';
      case 'B':
        return '#2196F3';
      case 'C':
        return '#FF9800';
      case 'D':
        return '#FF5722';
      case 'F':
        return '#f44336';
      default:
        return '#9E9E9E';
    }
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Reports & Analytics
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Assessment sx={{ color: '#4CAF50', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    4
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Courses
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
                <People sx={{ color: '#195BFF', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    160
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
                <TrendingUp sx={{ color: '#FFA726', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    91.6%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Avg Attendance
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
                <Grade sx={{ color: '#9C27B0', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    82.0%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Avg Grade
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Visual Analytics Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Attendance Trend Chart */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                Weekly Attendance Trends
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={attendanceTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="present" 
                    stroke="#4CAF50" 
                    strokeWidth={3}
                    name="Present"
                    dot={{ fill: '#4CAF50', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="absent" 
                    stroke="#f44336" 
                    strokeWidth={3}
                    name="Absent"
                    dot={{ fill: '#f44336', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="late" 
                    stroke="#FF9800" 
                    strokeWidth={3}
                    name="Late"
                    dot={{ fill: '#FF9800', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Grade Distribution Pie Chart */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                Grade Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsPieChart>
                  <Pie
                    data={gradeDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {gradeDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Course Performance Analysis */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                Course Performance Analysis
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={coursePerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="course" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="attendance" fill="#4CAF50" name="Attendance %" />
                  <Bar dataKey="grades" fill="#2196F3" name="Average Grade %" />
                  <Bar dataKey="assignments" fill="#FF9800" name="Assignment Score %" />
                </RechartsBarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Monthly Statistics */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                Monthly Activity
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyStatsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="students" 
                    stackId="1" 
                    stroke="#4CAF50" 
                    fill="#4CAF50" 
                    name="Students"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="assignments" 
                    stackId="1" 
                    stroke="#2196F3" 
                    fill="#2196F3" 
                    name="Assignments"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="grades" 
                    stackId="1" 
                    stroke="#FF9800" 
                    fill="#FF9800" 
                    name="Grades"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Performance Metrics */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                Performance Metrics Overview
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                      91.6%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Average Attendance
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#2196F3' }}>
                      82.0%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Average Grade
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#FF9800' }}>
                      93.5%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Assignment Completion
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#9C27B0' }}>
                      4.2/5.0
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Student Rating
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Generate Reports
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="contained"
                startIcon={<Assessment />}
                fullWidth
                sx={{
                  bgcolor: '#4CAF50',
                  '&:hover': { bgcolor: '#388E3C' },
                }}
              >
                Attendance Report
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="contained"
                startIcon={<Grade />}
                fullWidth
                sx={{
                  bgcolor: '#195BFF',
                  '&:hover': { bgcolor: '#0F3FD9' },
                }}
              >
                Grade Report
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="contained"
                startIcon={<Schedule />}
                fullWidth
                sx={{
                  bgcolor: '#FFA726',
                  '&:hover': { bgcolor: '#F57C00' },
                }}
              >
                Assignment Report
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="contained"
                startIcon={<School />}
                fullWidth
                sx={{
                  bgcolor: '#9C27B0',
                  '&:hover': { bgcolor: '#7B1FA2' },
                }}
              >
                Student Report
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Attendance Report */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Attendance Report
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton
                sx={{
                  color: '#4CAF50',
                  '&:hover': { bgcolor: 'rgba(76, 175, 80, 0.1)' },
                }}
              >
                <Download />
              </IconButton>
              <IconButton
                sx={{
                  color: '#195BFF',
                  '&:hover': { bgcolor: 'rgba(25, 91, 255, 0.1)' },
                }}
              >
                <Print />
              </IconButton>
              <IconButton
                sx={{
                  color: '#FFA726',
                  '&:hover': { bgcolor: 'rgba(255, 167, 38, 0.1)' },
                }}
              >
                <Email />
              </IconButton>
            </Box>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Course</TableCell>
                  <TableCell>Total Students</TableCell>
                  <TableCell>Present</TableCell>
                  <TableCell>Absent</TableCell>
                  <TableCell>Late</TableCell>
                  <TableCell>Attendance Rate</TableCell>
                  <TableCell>Trend</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {attendanceReport.map((report, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                        {report.course}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {report.totalStudents}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: '#4CAF50', fontWeight: 'bold' }}>
                        {report.present}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: '#f44336', fontWeight: 'bold' }}>
                        {report.absent}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: '#FFA726', fontWeight: 'bold' }}>
                        {report.late}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography variant="body2" sx={{ fontWeight: 'bold', mr: 1 }}>
                          {report.attendanceRate}%
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={report.attendanceRate}
                          sx={{ width: 60, height: 6, borderRadius: 3 }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell>
                      {getTrendIcon(report.trend)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Grade Report */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Grade Distribution Report
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton
                sx={{
                  color: '#4CAF50',
                  '&:hover': { bgcolor: 'rgba(76, 175, 80, 0.1)' },
                }}
              >
                <Download />
              </IconButton>
              <IconButton
                sx={{
                  color: '#195BFF',
                  '&:hover': { bgcolor: 'rgba(25, 91, 255, 0.1)' },
                }}
              >
                <Print />
              </IconButton>
            </Box>
          </Box>
          <Grid container spacing={3}>
            {gradeReport.map((report, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper sx={{ p: 3, bgcolor: '#F7F8FB' }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                    {report.course}
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      Total Students: {report.totalStudents}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 1, fontWeight: 'bold', color: '#4CAF50' }}>
                      Average Grade: {report.averageGrade}%
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2, fontWeight: 'bold', color: '#1976D2' }}>
                      Pass Rate: {report.passRate}%
                    </Typography>
                  </Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Grade Distribution:
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {Object.entries(report.gradeDistribution).map(([grade, count]) => (
                      <Chip
                        key={grade}
                        label={`${grade}: ${count}`}
                        size="small"
                        sx={{
                          bgcolor: getGradeColor(grade),
                          color: 'white',
                          fontWeight: 'bold',
                        }}
                      />
                    ))}
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Assignment Report */}
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Assignment Submission Report
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton
                sx={{
                  color: '#4CAF50',
                  '&:hover': { bgcolor: 'rgba(76, 175, 80, 0.1)' },
                }}
              >
                <Download />
              </IconButton>
              <IconButton
                sx={{
                  color: '#195BFF',
                  '&:hover': { bgcolor: 'rgba(25, 91, 255, 0.1)' },
                }}
              >
                <Print />
              </IconButton>
            </Box>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Assignment</TableCell>
                  <TableCell>Course</TableCell>
                  <TableCell>Total Students</TableCell>
                  <TableCell>Submitted</TableCell>
                  <TableCell>Pending</TableCell>
                  <TableCell>Submission Rate</TableCell>
                  <TableCell>Average Score</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {assignmentReport.map((report, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                        {report.assignment}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {report.course}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {report.totalStudents}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: '#4CAF50', fontWeight: 'bold' }}>
                        {report.submitted}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: '#f44336', fontWeight: 'bold' }}>
                        {report.pending}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography variant="body2" sx={{ fontWeight: 'bold', mr: 1 }}>
                          {report.submissionRate}%
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={report.submissionRate}
                          sx={{ width: 60, height: 6, borderRadius: 3 }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {report.averageScore}%
                      </Typography>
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




