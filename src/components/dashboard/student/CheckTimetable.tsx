import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Avatar,
} from '@mui/material';
import {
  Schedule,
  Class,
  Person,
  LocationOn,
  AccessTime,
} from '@mui/icons-material';

const timetableData = [
  {
    day: 'Monday',
    classes: [
      {
        time: '09:00 - 10:30',
        course: 'Data Structures & Algorithms',
        code: 'CS-301',
        instructor: 'Dr. Sarah Johnson',
        room: 'Room 201',
        type: 'Lecture',
      },
      {
        time: '11:00 - 12:30',
        course: 'Software Engineering',
        code: 'CS-303',
        instructor: 'Dr. Emily Rodriguez',
        room: 'Room 301',
        type: 'Lecture',
      },
      {
        time: '14:00 - 15:30',
        course: 'Data Structures & Algorithms',
        code: 'CS-301',
        instructor: 'Dr. Sarah Johnson',
        room: 'Lab 201',
        type: 'Lab',
      },
    ],
  },
  {
    day: 'Tuesday',
    classes: [
      {
        time: '10:00 - 11:30',
        course: 'Database Management Systems',
        code: 'CS-302',
        instructor: 'Prof. Michael Chen',
        room: 'Room 105',
        type: 'Lecture',
      },
      {
        time: '14:00 - 15:30',
        course: 'Computer Networks',
        code: 'CS-304',
        instructor: 'Prof. David Kim',
        room: 'Room 205',
        type: 'Lecture',
      },
    ],
  },
  {
    day: 'Wednesday',
    classes: [
      {
        time: '09:00 - 10:30',
        course: 'Data Structures & Algorithms',
        code: 'CS-301',
        instructor: 'Dr. Sarah Johnson',
        room: 'Room 201',
        type: 'Lecture',
      },
      {
        time: '11:00 - 12:30',
        course: 'Software Engineering',
        code: 'CS-303',
        instructor: 'Dr. Emily Rodriguez',
        room: 'Room 301',
        type: 'Lecture',
      },
      {
        time: '15:00 - 16:30',
        course: 'Software Engineering',
        code: 'CS-303',
        instructor: 'Dr. Emily Rodriguez',
        room: 'Lab 301',
        type: 'Lab',
      },
    ],
  },
  {
    day: 'Thursday',
    classes: [
      {
        time: '10:00 - 11:30',
        course: 'Database Management Systems',
        code: 'CS-302',
        instructor: 'Prof. Michael Chen',
        room: 'Room 105',
        type: 'Lecture',
      },
      {
        time: '14:00 - 15:30',
        course: 'Computer Networks',
        code: 'CS-304',
        instructor: 'Prof. David Kim',
        room: 'Room 205',
        type: 'Lecture',
      },
    ],
  },
  {
    day: 'Friday',
    classes: [
      {
        time: '09:00 - 10:30',
        course: 'Data Structures & Algorithms',
        code: 'CS-301',
        instructor: 'Dr. Sarah Johnson',
        room: 'Room 201',
        type: 'Lecture',
      },
      {
        time: '11:00 - 12:30',
        course: 'Computer Networks',
        code: 'CS-304',
        instructor: 'Prof. David Kim',
        room: 'Lab 205',
        type: 'Lab',
      },
    ],
  },
];

const todayClasses = [
  {
    time: '09:00 - 10:30',
    course: 'Data Structures & Algorithms',
    code: 'CS-301',
    instructor: 'Dr. Sarah Johnson',
    room: 'Room 201',
    type: 'Lecture',
    status: 'Upcoming',
  },
  {
    time: '11:00 - 12:30',
    course: 'Software Engineering',
    code: 'CS-303',
    instructor: 'Dr. Emily Rodriguez',
    room: 'Room 301',
    type: 'Lecture',
    status: 'Upcoming',
  },
  {
    time: '14:00 - 15:30',
    course: 'Data Structures & Algorithms',
    code: 'CS-301',
    instructor: 'Dr. Sarah Johnson',
    room: 'Lab 201',
    type: 'Lab',
    status: 'Upcoming',
  },
];

export const CheckTimetable: React.FC = () => {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Lecture':
        return 'primary';
      case 'Lab':
        return 'secondary';
      case 'Tutorial':
        return 'success';
      default:
        return 'default';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Current':
        return 'success';
      case 'Upcoming':
        return 'warning';
      case 'Completed':
        return 'default';
      default:
        return 'default';
    }
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Check Timetable
      </Typography>

      {/* Today's Classes */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Today's Classes
          </Typography>
          <Grid container spacing={2}>
            {todayClasses.map((classItem, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper
                  sx={{
                    p: 3,
                    bgcolor: '#F7F8FB',
                    border: '1px solid #E0E0E0',
                    borderRadius: 2,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: '#195BFF',
                        width: 40,
                        height: 40,
                        mr: 2,
                      }}
                    >
                      <Class />
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                        {classItem.course}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {classItem.code}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <AccessTime sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                      <Typography variant="body2">{classItem.time}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Person sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                      <Typography variant="body2">{classItem.instructor}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <LocationOn sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                      <Typography variant="body2">{classItem.room}</Typography>
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Chip
                      label={classItem.type}
                      color={getTypeColor(classItem.type) as any}
                      size="small"
                    />
                    <Chip
                      label={classItem.status}
                      color={getStatusColor(classItem.status) as any}
                      size="small"
                    />
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Weekly Timetable */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Weekly Timetable
          </Typography>
          <Grid container spacing={3}>
            {timetableData.map((day, dayIndex) => (
              <Grid item xs={12} md={6} lg={4} key={dayIndex}>
                <Paper
                  sx={{
                    p: 3,
                    bgcolor: '#F7F8FB',
                    border: '1px solid #E0E0E0',
                    borderRadius: 2,
                    height: '100%',
                  }}
                >
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: '#195BFF' }}>
                    {day.day}
                  </Typography>
                  
                  {day.classes.length > 0 ? (
                    day.classes.map((classItem, classIndex) => (
                      <Paper
                        key={classIndex}
                        sx={{
                          p: 2,
                          mb: 2,
                          bgcolor: 'white',
                          border: '1px solid #E0E0E0',
                          borderRadius: 1,
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <Schedule sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                          <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                            {classItem.time}
                          </Typography>
                        </Box>
                        
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                          {classItem.course}
                        </Typography>
                        
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          {classItem.code}
                        </Typography>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <Person sx={{ fontSize: 14, mr: 1, color: 'text.secondary' }} />
                          <Typography variant="body2">{classItem.instructor}</Typography>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <LocationOn sx={{ fontSize: 14, mr: 1, color: 'text.secondary' }} />
                          <Typography variant="body2">{classItem.room}</Typography>
                        </Box>
                        
                        <Chip
                          label={classItem.type}
                          color={getTypeColor(classItem.type) as any}
                          size="small"
                        />
                      </Paper>
                    ))
                  ) : (
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                      No classes scheduled
                    </Typography>
                  )}
                </Paper>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};






