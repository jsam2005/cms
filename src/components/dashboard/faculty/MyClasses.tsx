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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  Class,
  Person,
  Schedule,
  Book,
  Assignment,
  People,
  School,
} from '@mui/icons-material';

const classesData = [
  {
    id: 1,
    name: 'Data Structures & Algorithms',
    code: 'CS-301',
    students: 45,
    credits: 3,
    schedule: 'Mon, Wed, Fri 10:00 AM',
    room: 'Room 201',
    status: 'Active',
    progress: 75,
    assignments: 5,
    nextClass: '2024-01-15',
    description: 'Advanced data structures and algorithm analysis.',
  },
  {
    id: 2,
    name: 'Database Management Systems',
    code: 'CS-302',
    students: 38,
    credits: 3,
    schedule: 'Tue, Thu 2:00 PM',
    room: 'Room 105',
    status: 'Active',
    progress: 60,
    assignments: 3,
    nextClass: '2024-01-16',
    description: 'Database design, implementation, and management.',
  },
  {
    id: 3,
    name: 'Software Engineering',
    code: 'CS-303',
    students: 42,
    credits: 4,
    schedule: 'Mon, Wed 3:00 PM',
    room: 'Room 301',
    status: 'Active',
    progress: 45,
    assignments: 7,
    nextClass: '2024-01-15',
    description: 'Software development lifecycle and methodologies.',
  },
  {
    id: 4,
    name: 'Computer Networks',
    code: 'CS-304',
    students: 35,
    credits: 3,
    schedule: 'Tue, Thu 11:00 AM',
    room: 'Room 205',
    status: 'Active',
    progress: 30,
    assignments: 2,
    nextClass: '2024-01-16',
    description: 'Network protocols, architecture, and security.',
  },
];

const upcomingClasses = [
  {
    time: '10:00 AM',
    course: 'Data Structures & Algorithms',
    code: 'CS-301',
    room: 'Room 201',
    students: 45,
    topic: 'Binary Trees Implementation',
  },
  {
    time: '2:00 PM',
    course: 'Database Management Systems',
    code: 'CS-302',
    room: 'Room 105',
    students: 38,
    topic: 'SQL Queries and Optimization',
  },
  {
    time: '3:00 PM',
    course: 'Software Engineering',
    code: 'CS-303',
    room: 'Room 301',
    students: 42,
    topic: 'Agile Development Practices',
  },
];

export const MyClasses: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        My Classes
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Class sx={{ color: '#4CAF50', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {classesData.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Classes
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
                    {classesData.reduce((sum, cls) => sum + cls.students, 0)}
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
                <Assignment sx={{ color: '#FFA726', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {classesData.reduce((sum, cls) => sum + cls.assignments, 0)}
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
                <School sx={{ color: '#9C27B0', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {classesData.reduce((sum, cls) => sum + cls.credits, 0)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Credits
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Today's Classes */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Today's Classes
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Time</TableCell>
                  <TableCell>Course</TableCell>
                  <TableCell>Room</TableCell>
                  <TableCell>Students</TableCell>
                  <TableCell>Topic</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {upcomingClasses.map((classItem, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {classItem.time}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                          {classItem.course}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {classItem.code}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {classItem.room}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {classItem.students}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {classItem.topic}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        size="small"
                        sx={{
                          bgcolor: '#195BFF',
                          '&:hover': { bgcolor: '#0F3FD9' },
                        }}
                      >
                        Start Class
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* All Classes */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            All Classes
          </Typography>
          <Grid container spacing={3}>
            {classesData.map((classItem) => (
              <Grid item xs={12} md={6} lg={4} key={classItem.id}>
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
                          {classItem.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {classItem.code}
                        </Typography>
                      </Box>
                    </Box>

                    <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                      {classItem.description}
                    </Typography>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        <People sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                        {classItem.students} Students
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        <Schedule sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                        {classItem.schedule}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        <Book sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                        {classItem.room} • {classItem.credits} Credits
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
                        Progress: {classItem.progress}%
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
                            width: `${classItem.progress}%`,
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
                        {classItem.assignments} Assignments
                      </Typography>
                      <Button
                        variant="contained"
                        size="small"
                        sx={{
                          bgcolor: '#195BFF',
                          '&:hover': { bgcolor: '#0F3FD9' },
                        }}
                      >
                        Manage Class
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








