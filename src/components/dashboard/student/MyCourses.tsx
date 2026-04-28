import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Avatar,
  Button,
  Paper,
} from '@mui/material';
import {
  Class,
  Person,
  Schedule,
  Book,
  Assignment,
} from '@mui/icons-material';

const courses = [
  {
    id: 1,
    name: 'Data Structures & Algorithms',
    code: 'CS-301',
    instructor: 'Dr. Sarah Johnson',
    credits: 3,
    schedule: 'Mon, Wed, Fri 10:00 AM',
    room: 'Room 201',
    status: 'Active',
    progress: 75,
    assignments: 5,
    nextClass: '2024-01-15',
  },
  {
    id: 2,
    name: 'Database Management Systems',
    code: 'CS-302',
    instructor: 'Prof. Michael Chen',
    credits: 3,
    schedule: 'Tue, Thu 2:00 PM',
    room: 'Room 105',
    status: 'Active',
    progress: 60,
    assignments: 3,
    nextClass: '2024-01-16',
  },
  {
    id: 3,
    name: 'Software Engineering',
    code: 'CS-303',
    instructor: 'Dr. Emily Rodriguez',
    credits: 4,
    schedule: 'Mon, Wed 3:00 PM',
    room: 'Room 301',
    status: 'Active',
    progress: 45,
    assignments: 7,
    nextClass: '2024-01-15',
  },
  {
    id: 4,
    name: 'Computer Networks',
    code: 'CS-304',
    instructor: 'Prof. David Kim',
    credits: 3,
    schedule: 'Tue, Thu 11:00 AM',
    room: 'Room 205',
    status: 'Active',
    progress: 30,
    assignments: 2,
    nextClass: '2024-01-16',
  },
];

export const MyCourses: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        My Courses
      </Typography>
      
      <Grid container spacing={3}>
        {courses.map((course) => (
          <Grid item xs={12} md={6} lg={4} key={course.id}>
            <Card
              sx={{
                height: '100%',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4,
                },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar
                    sx={{
                      bgcolor: '#195BFF',
                      width: 50,
                      height: 50,
                      mr: 2,
                    }}
                  >
                    <Class />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                      {course.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {course.code}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Chip
                    label={course.status}
                    color="success"
                    size="small"
                    sx={{ mb: 1 }}
                  />
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    <Person sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                    {course.instructor}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    <Schedule sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                    {course.schedule}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    <Book sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                    {course.room} • {course.credits} Credits
                  </Typography>
                </Box>

                <Paper
                  sx={{
                    p: 2,
                    mb: 2,
                    bgcolor: '#F7F8FB',
                    borderRadius: 2,
                  }}
                >
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 'medium' }}>
                    Progress: {course.progress}%
                  </Typography>
                  <Box
                    sx={{
                      width: '100%',
                      height: 8,
                      bgcolor: '#E0E0E0',
                      borderRadius: 4,
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      sx={{
                        width: `${course.progress}%`,
                        height: '100%',
                        bgcolor: '#4CAF50',
                        transition: 'width 0.3s ease',
                      }}
                    />
                  </Box>
                </Paper>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2" color="text.secondary">
                    <Assignment sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                    {course.assignments} Assignments
                  </Typography>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      bgcolor: '#195BFF',
                      '&:hover': { bgcolor: '#0F3FD9' },
                    }}
                  >
                    View Details
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};








