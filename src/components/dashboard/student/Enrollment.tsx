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
  Avatar,
  IconButton,
} from '@mui/material';
import {
  School,
  Add,
  Remove,
  Person,
  Schedule,
  Book,
  CheckCircle,
  Cancel,
} from '@mui/icons-material';

const availableCourses = [
  {
    id: 1,
    name: 'Machine Learning',
    code: 'CS-401',
    instructor: 'Dr. Alex Thompson',
    credits: 3,
    schedule: 'Mon, Wed 2:00 PM',
    room: 'Room 301',
    capacity: 30,
    enrolled: 25,
    prerequisites: ['CS-301', 'CS-302'],
    description: 'Introduction to machine learning algorithms and applications.',
    status: 'Available',
  },
  {
    id: 2,
    name: 'Web Development',
    code: 'CS-402',
    instructor: 'Prof. Lisa Wang',
    credits: 3,
    schedule: 'Tue, Thu 10:00 AM',
    room: 'Room 205',
    capacity: 25,
    enrolled: 20,
    prerequisites: ['CS-301'],
    description: 'Modern web development using React and Node.js.',
    status: 'Available',
  },
  {
    id: 3,
    name: 'Mobile App Development',
    code: 'CS-403',
    instructor: 'Dr. James Miller',
    credits: 4,
    schedule: 'Mon, Wed, Fri 11:00 AM',
    room: 'Lab 301',
    capacity: 20,
    enrolled: 20,
    prerequisites: ['CS-301', 'CS-302'],
    description: 'Cross-platform mobile app development.',
    status: 'Full',
  },
  {
    id: 4,
    name: 'Cybersecurity',
    code: 'CS-404',
    instructor: 'Prof. Maria Garcia',
    credits: 3,
    schedule: 'Tue, Thu 3:00 PM',
    room: 'Room 105',
    capacity: 25,
    enrolled: 15,
    prerequisites: ['CS-304'],
    description: 'Fundamentals of cybersecurity and ethical hacking.',
    status: 'Available',
  },
];

const enrolledCourses = [
  {
    id: 1,
    name: 'Data Structures & Algorithms',
    code: 'CS-301',
    instructor: 'Dr. Sarah Johnson',
    credits: 3,
    schedule: 'Mon, Wed, Fri 10:00 AM',
    room: 'Room 201',
    status: 'Enrolled',
    enrollmentDate: '2024-01-10',
  },
  {
    id: 2,
    name: 'Database Management Systems',
    code: 'CS-302',
    instructor: 'Prof. Michael Chen',
    credits: 3,
    schedule: 'Tue, Thu 2:00 PM',
    room: 'Room 105',
    status: 'Enrolled',
    enrollmentDate: '2024-01-10',
  },
  {
    id: 3,
    name: 'Software Engineering',
    code: 'CS-303',
    instructor: 'Dr. Emily Rodriguez',
    credits: 4,
    schedule: 'Mon, Wed 3:00 PM',
    room: 'Room 301',
    status: 'Enrolled',
    enrollmentDate: '2024-01-10',
  },
  {
    id: 4,
    name: 'Computer Networks',
    code: 'CS-304',
    instructor: 'Prof. David Kim',
    credits: 3,
    schedule: 'Tue, Thu 11:00 AM',
    room: 'Room 205',
    status: 'Enrolled',
    enrollmentDate: '2024-01-10',
  },
];

export const Enrollment: React.FC = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'success';
      case 'Full':
        return 'error';
      case 'Enrolled':
        return 'primary';
      default:
        return 'default';
    }
  };

  const handleEnroll = (courseId: number) => {
    console.log(`Enrolling in course: ${courseId}`);
    // In a real app, this would make an API call
  };

  const handleDrop = (courseId: number) => {
    console.log(`Dropping course: ${courseId}`);
    // In a real app, this would make an API call
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Course Enrollment
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Add sx={{ color: '#FFA726', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {availableCourses.filter(c => c.status === 'Available').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Available Courses
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <School sx={{ color: '#4CAF50', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {availableCourses.filter(c => c.status === 'Full').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Full Courses
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Schedule sx={{ color: '#9C27B0', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    Open
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Enrollment Status
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>


      {/* Available Courses */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Available Courses for Enrollment
          </Typography>
          <Grid container spacing={3}>
            {availableCourses.map((course) => (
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
                        <School />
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

                    <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                      {course.description}
                    </Typography>

                    <Box sx={{ mb: 2 }}>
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

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        Prerequisites: {course.prerequisites.join(', ')}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Enrollment: {course.enrolled}/{course.capacity}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Chip
                        label={course.status}
                        color={getStatusColor(course.status) as any}
                        size="small"
                      />
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={course.status === 'Available' ? <Add /> : <Cancel />}
                        disabled={course.status === 'Full'}
                        onClick={() => handleEnroll(course.id)}
                        sx={{
                          bgcolor: course.status === 'Available' ? '#4CAF50' : '#f44336',
                          '&:hover': { 
                            bgcolor: course.status === 'Available' ? '#388E3C' : '#d32f2f' 
                          },
                        }}
                      >
                        {course.status === 'Available' ? 'Enroll' : 'Full'}
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};
