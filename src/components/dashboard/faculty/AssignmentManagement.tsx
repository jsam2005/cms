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
} from '@mui/material';
import {
  Assignment,
  Add,
  Edit,
  Delete,
  Upload,
  Download,
  Visibility,
  Schedule,
  People,
} from '@mui/icons-material';

const assignmentsData = [
  {
    id: 1,
    title: 'Binary Tree Implementation',
    course: 'Data Structures & Algorithms',
    code: 'CS-301',
    assignedDate: '2024-01-10',
    dueDate: '2024-01-20',
    status: 'Active',
    submissions: 42,
    totalStudents: 45,
    fileSize: '2.3 MB',
    description: 'Implement a binary tree with insertion, deletion, and traversal methods.',
  },
  {
    id: 2,
    title: 'Database Design Project',
    course: 'Database Management Systems',
    code: 'CS-302',
    assignedDate: '2024-01-08',
    dueDate: '2024-01-25',
    status: 'Active',
    submissions: 35,
    totalStudents: 38,
    fileSize: '1.8 MB',
    description: 'Design a complete database schema for a library management system.',
  },
  {
    id: 3,
    title: 'Software Requirements Document',
    course: 'Software Engineering',
    code: 'CS-303',
    assignedDate: '2024-01-05',
    dueDate: '2024-01-18',
    status: 'Grading',
    submissions: 40,
    totalStudents: 42,
    fileSize: '3.1 MB',
    description: 'Create a comprehensive SRS document for an e-commerce application.',
  },
  {
    id: 4,
    title: 'Network Protocol Analysis',
    course: 'Computer Networks',
    code: 'CS-304',
    assignedDate: '2024-01-12',
    dueDate: '2024-01-22',
    status: 'Active',
    submissions: 30,
    totalStudents: 35,
    fileSize: '1.5 MB',
    description: 'Analyze TCP/IP protocols and create a detailed report.',
  },
];

const assignmentStats = [
  {
    course: 'Data Structures & Algorithms',
    totalAssignments: 5,
    active: 2,
    grading: 1,
    completed: 2,
    avgSubmissions: 89.2,
  },
  {
    course: 'Database Management Systems',
    totalAssignments: 3,
    active: 1,
    grading: 0,
    completed: 2,
    avgSubmissions: 92.1,
  },
  {
    course: 'Software Engineering',
    totalAssignments: 7,
    active: 0,
    grading: 1,
    completed: 6,
    avgSubmissions: 95.2,
  },
];

export const AssignmentManagement: React.FC = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'success';
      case 'Grading':
        return 'warning';
      case 'Completed':
        return 'primary';
      default:
        return 'default';
    }
  };

  const getSubmissionRate = (submissions: number, total: number) => {
    return ((submissions / total) * 100).toFixed(1);
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Assignment Management
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Assignment sx={{ color: '#4CAF50', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {assignmentsData.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Assignments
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
                <Schedule sx={{ color: '#195BFF', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {assignmentsData.filter(a => a.status === 'Active').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Assignments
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
                <People sx={{ color: '#FFA726', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {assignmentsData.reduce((sum, a) => sum + a.submissions, 0)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Submissions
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
                <Upload sx={{ color: '#9C27B0', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    91.2%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Avg Submission Rate
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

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
                sx={{
                  bgcolor: '#4CAF50',
                  '&:hover': { bgcolor: '#388E3C' },
                }}
              >
                Create Assignment
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="outlined"
                startIcon={<Upload />}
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
                Upload Files
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="outlined"
                startIcon={<Download />}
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
                Download All
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="outlined"
                startIcon={<People />}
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
                Grade Submissions
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Course Statistics */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Course Statistics
          </Typography>
          <Grid container spacing={3}>
            {assignmentStats.map((stat, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper sx={{ p: 3, bgcolor: '#F7F8FB' }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                    {stat.course}
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      Total Assignments: {stat.totalAssignments}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      Active: {stat.active} | Grading: {stat.grading} | Completed: {stat.completed}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                      Avg Submission Rate: {stat.avgSubmissions}%
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Assignments List */}
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              All Assignments
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Filter by Course</InputLabel>
                <Select label="Filter by Course" defaultValue="">
                  <MenuItem value="">All Courses</MenuItem>
                  <MenuItem value="CS-301">CS-301</MenuItem>
                  <MenuItem value="CS-302">CS-302</MenuItem>
                  <MenuItem value="CS-303">CS-303</MenuItem>
                  <MenuItem value="CS-304">CS-304</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Filter by Status</InputLabel>
                <Select label="Filter by Status" defaultValue="">
                  <MenuItem value="">All Status</MenuItem>
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Grading">Grading</MenuItem>
                  <MenuItem value="Completed">Completed</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Assignment</TableCell>
                  <TableCell>Course</TableCell>
                  <TableCell>Due Date</TableCell>
                  <TableCell>Submissions</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {assignmentsData.map((assignment) => (
                  <TableRow key={assignment.id}>
                    <TableCell>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                          {assignment.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {assignment.description}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          File Size: {assignment.fileSize}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                          {assignment.course}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {assignment.code}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2">
                          {assignment.dueDate}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Assigned: {assignment.assignedDate}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {assignment.submissions}/{assignment.totalStudents}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {getSubmissionRate(assignment.submissions, assignment.totalStudents)}%
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={assignment.status}
                        color={getStatusColor(assignment.status) as any}
                        size="small"
                      />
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
    </Box>
  );
};








