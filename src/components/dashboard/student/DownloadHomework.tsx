import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from '@mui/material';
import {
  Download,
  Assignment,
  Schedule,
  Person,
  FileDownload,
  Visibility,
} from '@mui/icons-material';

const homeworkData = [
  {
    id: 1,
    title: 'Binary Tree Implementation',
    course: 'Data Structures & Algorithms',
    code: 'CS-301',
    instructor: 'Dr. Sarah Johnson',
    assignedDate: '2024-01-10',
    dueDate: '2024-01-20',
    status: 'Available',
    fileSize: '2.3 MB',
    description: 'Implement a binary tree with insertion, deletion, and traversal methods.',
  },
  {
    id: 2,
    title: 'Database Design Project',
    course: 'Database Management Systems',
    code: 'CS-302',
    instructor: 'Prof. Michael Chen',
    assignedDate: '2024-01-08',
    dueDate: '2024-01-25',
    status: 'Available',
    fileSize: '1.8 MB',
    description: 'Design a complete database schema for a library management system.',
  },
  {
    id: 3,
    title: 'Software Requirements Document',
    course: 'Software Engineering',
    code: 'CS-303',
    instructor: 'Dr. Emily Rodriguez',
    assignedDate: '2024-01-05',
    dueDate: '2024-01-18',
    status: 'Overdue',
    fileSize: '3.1 MB',
    description: 'Create a comprehensive SRS document for an e-commerce application.',
  },
  {
    id: 4,
    title: 'Network Protocol Analysis',
    course: 'Computer Networks',
    code: 'CS-304',
    instructor: 'Prof. David Kim',
    assignedDate: '2024-01-12',
    dueDate: '2024-01-22',
    status: 'Available',
    fileSize: '1.5 MB',
    description: 'Analyze TCP/IP protocols and create a detailed report.',
  },
  {
    id: 5,
    title: 'Algorithm Complexity Analysis',
    course: 'Data Structures & Algorithms',
    code: 'CS-301',
    instructor: 'Dr. Sarah Johnson',
    assignedDate: '2024-01-15',
    dueDate: '2024-01-30',
    status: 'Upcoming',
    fileSize: '2.7 MB',
    description: 'Analyze time and space complexity of various sorting algorithms.',
  },
];

export const DownloadHomework: React.FC = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'success';
      case 'Overdue':
        return 'error';
      case 'Upcoming':
        return 'warning';
      default:
        return 'default';
    }
  };

  const handleDownload = (homework: any) => {
    // Simulate download
    console.log(`Downloading: ${homework.title}`);
    // In a real app, this would trigger an actual download
  };

  const handleView = (homework: any) => {
    // Simulate view
    console.log(`Viewing: ${homework.title}`);
    // In a real app, this would open a preview
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Assignment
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
                    5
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
                <Download sx={{ color: '#195BFF', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    3
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Available Now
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
                <Schedule sx={{ color: '#FFA726', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    1
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Overdue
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
                <FileDownload sx={{ color: '#9C27B0', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    11.4 MB
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Size
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Homework List */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Assignment List
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Assignment</TableCell>
                  <TableCell>Course</TableCell>
                  <TableCell>Instructor</TableCell>
                  <TableCell>Due Date</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Size</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {homeworkData.map((homework) => (
                  <TableRow key={homework.id}>
                    <TableCell>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                          {homework.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {homework.description}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                          {homework.course}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {homework.code}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Person sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2">
                          {homework.instructor}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2">
                          {homework.dueDate}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Assigned: {homework.assignedDate}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={homework.status}
                        color={getStatusColor(homework.status) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {homework.fileSize}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <IconButton
                          size="small"
                          onClick={() => handleView(homework)}
                          sx={{
                            color: '#195BFF',
                            '&:hover': { bgcolor: 'rgba(25, 91, 255, 0.1)' },
                          }}
                        >
                          <Visibility />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => handleDownload(homework)}
                          disabled={homework.status === 'Upcoming'}
                          sx={{
                            color: homework.status === 'Upcoming' ? 'text.disabled' : '#4CAF50',
                            '&:hover': { 
                              bgcolor: homework.status === 'Upcoming' ? 'transparent' : 'rgba(76, 175, 80, 0.1)' 
                            },
                          }}
                        >
                          <Download />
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
