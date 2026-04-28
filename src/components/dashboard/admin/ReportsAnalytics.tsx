import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  Assessment,
  TrendingUp,
  TrendingDown,
  People,
  School,
  AccountBalance,
  Download,
  Visibility,
  BarChart,
  PieChart,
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

interface ReportData {
  id: string;
  title: string;
  type: 'academic' | 'financial' | 'attendance' | 'enrollment';
  generatedDate: string;
  status: 'completed' | 'generating' | 'failed';
  fileSize: string;
  downloadCount: number;
}

interface AnalyticsData {
  totalStudents: number;
  totalFaculty: number;
  totalCourses: number;
  totalRevenue: number;
  studentGrowth: number;
  facultyGrowth: number;
  courseGrowth: number;
  revenueGrowth: number;
}

const mockReports: ReportData[] = [
  {
    id: '1',
    title: 'Student Enrollment Report - Spring 2024',
    type: 'enrollment',
    generatedDate: '2024-01-15',
    status: 'completed',
    fileSize: '2.3 MB',
    downloadCount: 15,
  },
  {
    id: '2',
    title: 'Financial Summary - Q1 2024',
    type: 'financial',
    generatedDate: '2024-01-10',
    status: 'completed',
    fileSize: '1.8 MB',
    downloadCount: 8,
  },
  {
    id: '3',
    title: 'Attendance Analysis - January 2024',
    type: 'attendance',
    generatedDate: '2024-02-01',
    status: 'completed',
    fileSize: '3.1 MB',
    downloadCount: 22,
  },
  {
    id: '4',
    title: 'Academic Performance Report',
    type: 'academic',
    generatedDate: '2024-01-20',
    status: 'generating',
    fileSize: '--',
    downloadCount: 0,
  },
];

const mockAnalytics: AnalyticsData = {
  totalStudents: 1250,
  totalFaculty: 85,
  totalCourses: 120,
  totalRevenue: 2500000,
  studentGrowth: 8.5,
  facultyGrowth: 3.2,
  courseGrowth: 12.1,
  revenueGrowth: 15.3,
};

// Chart data for visual representations
const enrollmentTrendData = [
  { month: 'Jan', students: 1200, faculty: 80, courses: 110 },
  { month: 'Feb', students: 1220, faculty: 82, courses: 112 },
  { month: 'Mar', students: 1240, faculty: 83, courses: 115 },
  { month: 'Apr', students: 1250, faculty: 85, courses: 118 },
  { month: 'May', students: 1270, faculty: 85, courses: 120 },
  { month: 'Jun', students: 1250, faculty: 85, courses: 120 },
];

const revenueData = [
  { month: 'Jan', tuition: 1800000, other: 200000, total: 2000000 },
  { month: 'Feb', tuition: 1850000, other: 220000, total: 2070000 },
  { month: 'Mar', tuition: 1900000, other: 250000, total: 2150000 },
  { month: 'Apr', tuition: 1950000, other: 280000, total: 2230000 },
  { month: 'May', tuition: 2000000, other: 300000, total: 2300000 },
  { month: 'Jun', tuition: 2100000, other: 320000, total: 2420000 },
];

const departmentData = [
  { name: 'Computer Science', students: 450, percentage: 36 },
  { name: 'Engineering', students: 380, percentage: 30.4 },
  { name: 'Business', students: 250, percentage: 20 },
  { name: 'Arts', students: 170, percentage: 13.6 },
];

const attendanceData = [
  { course: 'Data Structures', attendance: 95, performance: 88 },
  { course: 'Database Systems', attendance: 92, performance: 85 },
  { course: 'Software Engineering', attendance: 89, performance: 82 },
  { course: 'Computer Networks', attendance: 87, performance: 79 },
  { course: 'Algorithms', attendance: 94, performance: 91 },
];

const COLORS = ['#4CAF50', '#2196F3', '#FF9800', '#9C27B0', '#f44336'];

export const ReportsAnalytics: React.FC = () => {
  const [reports] = useState<ReportData[]>(mockReports);
  const [analytics] = useState<AnalyticsData>(mockAnalytics);
  const [reportType, setReportType] = useState('all');
  const [timeRange, setTimeRange] = useState('month');

  const filteredReports = reports.filter(report => 
    reportType === 'all' || report.type === reportType
  );

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'academic': return '#4CAF50';
      case 'financial': return '#2196F3';
      case 'attendance': return '#FF9800';
      case 'enrollment': return '#9C27B0';
      default: return '#9E9E9E';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#4CAF50';
      case 'generating': return '#FF9800';
      case 'failed': return '#f44336';
      default: return '#9E9E9E';
    }
  };

  const getGrowthIcon = (growth: number) => {
    return growth >= 0 ? <TrendingUp sx={{ color: '#4CAF50' }} /> : <TrendingDown sx={{ color: '#f44336' }} />;
  };

  const getGrowthColor = (growth: number) => {
    return growth >= 0 ? '#4CAF50' : '#f44336';
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Reports & Analytics
      </Typography>

      {/* Analytics Overview */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <People sx={{ fontSize: 40, color: '#4CAF50', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      {analytics.totalStudents.toLocaleString()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Students
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  {getGrowthIcon(analytics.studentGrowth)}
                  <Typography variant="body2" sx={{ color: getGrowthColor(analytics.studentGrowth), fontWeight: 'bold' }}>
                    +{analytics.studentGrowth}%
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <School sx={{ fontSize: 40, color: '#2196F3', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      {analytics.totalFaculty}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Faculty
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  {getGrowthIcon(analytics.facultyGrowth)}
                  <Typography variant="body2" sx={{ color: getGrowthColor(analytics.facultyGrowth), fontWeight: 'bold' }}>
                    +{analytics.facultyGrowth}%
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Assessment sx={{ fontSize: 40, color: '#FF9800', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      {analytics.totalCourses}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Courses
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  {getGrowthIcon(analytics.courseGrowth)}
                  <Typography variant="body2" sx={{ color: getGrowthColor(analytics.courseGrowth), fontWeight: 'bold' }}>
                    +{analytics.courseGrowth}%
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <AccountBalance sx={{ fontSize: 40, color: '#9C27B0', mr: 2 }} />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      ${(analytics.totalRevenue / 1000000).toFixed(1)}M
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Revenue
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  {getGrowthIcon(analytics.revenueGrowth)}
                  <Typography variant="body2" sx={{ color: getGrowthColor(analytics.revenueGrowth), fontWeight: 'bold' }}>
                    +{analytics.revenueGrowth}%
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Visual Analytics Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Enrollment Trend Chart */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                Enrollment & Growth Trends
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={enrollmentTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="students" 
                    stroke="#4CAF50" 
                    strokeWidth={3}
                    name="Students"
                    dot={{ fill: '#4CAF50', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="faculty" 
                    stroke="#2196F3" 
                    strokeWidth={3}
                    name="Faculty"
                    dot={{ fill: '#2196F3', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="courses" 
                    stroke="#FF9800" 
                    strokeWidth={3}
                    name="Courses"
                    dot={{ fill: '#FF9800', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Department Distribution Pie Chart */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                Student Distribution by Department
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsPieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name}: ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="students"
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Revenue Analysis */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                Revenue Analysis
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="tuition" 
                    stackId="1" 
                    stroke="#4CAF50" 
                    fill="#4CAF50" 
                    name="Tuition Fees"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="other" 
                    stackId="1" 
                    stroke="#2196F3" 
                    fill="#2196F3" 
                    name="Other Fees"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Attendance vs Performance */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                Course Performance Analysis
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={attendanceData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[0, 100]} />
                  <YAxis dataKey="course" type="category" width={100} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="attendance" fill="#4CAF50" name="Attendance %" />
                  <Bar dataKey="performance" fill="#2196F3" name="Performance %" />
                </RechartsBarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Key Performance Indicators */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                Key Performance Indicators
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                      94.2%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Overall Attendance Rate
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#2196F3' }}>
                      87.5%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Student Satisfaction
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#FF9800' }}>
                      92.1%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Course Completion Rate
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#9C27B0' }}>
                      89.3%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Faculty Retention
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Report Generation Controls */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
            Generate New Report
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
            <FormControl sx={{ minWidth: 200 }}>
              <InputLabel>Report Type</InputLabel>
              <Select
                value={reportType}
                label="Report Type"
                onChange={(e) => setReportType(e.target.value)}
              >
                <MenuItem value="all">All Reports</MenuItem>
                <MenuItem value="academic">Academic Performance</MenuItem>
                <MenuItem value="financial">Financial Summary</MenuItem>
                <MenuItem value="attendance">Attendance Analysis</MenuItem>
                <MenuItem value="enrollment">Enrollment Report</MenuItem>
              </Select>
            </FormControl>
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Time Range</InputLabel>
              <Select
                value={timeRange}
                label="Time Range"
                onChange={(e) => setTimeRange(e.target.value)}
              >
                <MenuItem value="week">Last Week</MenuItem>
                <MenuItem value="month">Last Month</MenuItem>
                <MenuItem value="quarter">Last Quarter</MenuItem>
                <MenuItem value="year">Last Year</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="contained"
              startIcon={<BarChart />}
              sx={{ ml: 'auto' }}
            >
              Generate Report
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Reports Table */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
            Generated Reports
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>Report Title</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Type</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Generated Date</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>File Size</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Downloads</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredReports.map((report) => (
                  <TableRow key={report.id} sx={{ '&:hover': { bgcolor: '#f9f9f9' } }}>
                    <TableCell>
                      <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                        {report.title}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={report.type}
                        size="small"
                        sx={{
                          bgcolor: getTypeColor(report.type),
                          color: 'white',
                          textTransform: 'capitalize',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      {new Date(report.generatedDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{report.fileSize}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Download sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                        {report.downloadCount}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={report.status}
                        size="small"
                        sx={{
                          bgcolor: getStatusColor(report.status),
                          color: 'white',
                          textTransform: 'capitalize',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Button
                        size="small"
                        startIcon={<Visibility />}
                        sx={{ mr: 1 }}
                        disabled={report.status !== 'completed'}
                      >
                        View
                      </Button>
                      <Button
                        size="small"
                        startIcon={<Download />}
                        disabled={report.status !== 'completed'}
                      >
                        Download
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


