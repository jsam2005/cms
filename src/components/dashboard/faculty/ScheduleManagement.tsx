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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Schedule,
  Add,
  Edit,
  Delete,
  LocationOn,
  AccessTime,
  Group,
  CalendarToday,
  Today,
  Event,
} from '@mui/icons-material';

const scheduleData = [
  {
    id: 1,
    course: 'Data Structures & Algorithms',
    code: 'CS-301',
    day: 'Monday',
    startTime: '09:00',
    endTime: '10:30',
    room: 'Room 101',
    building: 'Computer Science Building',
    students: 45,
    type: 'Lecture',
    status: 'Active',
  },
  {
    id: 2,
    course: 'Database Management Systems',
    code: 'CS-302',
    day: 'Monday',
    startTime: '11:00',
    endTime: '12:30',
    room: 'Room 102',
    building: 'Computer Science Building',
    students: 38,
    type: 'Lecture',
    status: 'Active',
  },
  {
    id: 3,
    course: 'Software Engineering',
    code: 'CS-303',
    day: 'Tuesday',
    startTime: '10:00',
    endTime: '11:30',
    room: 'Lab 201',
    building: 'Engineering Building',
    students: 42,
    type: 'Lab',
    status: 'Active',
  },
  {
    id: 4,
    course: 'Computer Networks',
    code: 'CS-304',
    day: 'Wednesday',
    startTime: '14:00',
    endTime: '15:30',
    room: 'Room 103',
    building: 'Computer Science Building',
    students: 35,
    type: 'Lecture',
    status: 'Active',
  },
  {
    id: 5,
    course: 'Data Structures & Algorithms',
    code: 'CS-301',
    day: 'Thursday',
    startTime: '09:00',
    endTime: '10:30',
    room: 'Lab 202',
    building: 'Computer Science Building',
    students: 45,
    type: 'Lab',
    status: 'Active',
  },
];

const weeklyStats = [
  { day: 'Monday', classes: 2, hours: 3.5 },
  { day: 'Tuesday', classes: 1, hours: 1.5 },
  { day: 'Wednesday', classes: 1, hours: 1.5 },
  { day: 'Thursday', classes: 1, hours: 1.5 },
  { day: 'Friday', classes: 0, hours: 0 },
  { day: 'Saturday', classes: 0, hours: 0 },
  { day: 'Sunday', classes: 0, hours: 0 },
];

export const ScheduleManagement: React.FC = () => {
  const [openDialog, setOpenDialog] = React.useState(false);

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
      case 'Active':
        return 'success';
      case 'Cancelled':
        return 'error';
      case 'Postponed':
        return 'warning';
      default:
        return 'default';
    }
  };

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Schedule Management
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Schedule sx={{ color: '#4CAF50', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {scheduleData.length}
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
                <Today sx={{ color: '#195BFF', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {scheduleData.filter(s => s.status === 'Active').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Classes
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
                <Group sx={{ color: '#FFA726', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {scheduleData.reduce((sum, s) => sum + s.students, 0)}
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
                <AccessTime sx={{ color: '#9C27B0', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    8.5h
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Weekly Hours
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Weekly Overview */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Weekly Schedule Overview
          </Typography>
          <Grid container spacing={2}>
            {weeklyStats.map((day, index) => (
              <Grid item xs={12} sm={6} md={1.7} key={index}>
                <Paper sx={{ p: 2, textAlign: 'center', bgcolor: day.classes > 0 ? '#E3F2FD' : '#F5F5F5' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {day.day}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', color: day.classes > 0 ? '#1976D2' : '#757575' }}>
                    {day.classes}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {day.hours}h
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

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
                onClick={handleOpenDialog}
                sx={{
                  bgcolor: '#4CAF50',
                  '&:hover': { bgcolor: '#388E3C' },
                }}
              >
                Add New Class
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="outlined"
                startIcon={<CalendarToday />}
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
                View Calendar
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="outlined"
                startIcon={<Event />}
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
                Export Schedule
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="outlined"
                startIcon={<LocationOn />}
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
                Room Booking
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Schedule Table */}
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Class Schedule
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Filter by Day</InputLabel>
                <Select label="Filter by Day" defaultValue="">
                  <MenuItem value="">All Days</MenuItem>
                  <MenuItem value="Monday">Monday</MenuItem>
                  <MenuItem value="Tuesday">Tuesday</MenuItem>
                  <MenuItem value="Wednesday">Wednesday</MenuItem>
                  <MenuItem value="Thursday">Thursday</MenuItem>
                  <MenuItem value="Friday">Friday</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Filter by Type</InputLabel>
                <Select label="Filter by Type" defaultValue="">
                  <MenuItem value="">All Types</MenuItem>
                  <MenuItem value="Lecture">Lecture</MenuItem>
                  <MenuItem value="Lab">Lab</MenuItem>
                  <MenuItem value="Tutorial">Tutorial</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Course</TableCell>
                  <TableCell>Day & Time</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Students</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {scheduleData.map((schedule) => (
                  <TableRow key={schedule.id}>
                    <TableCell>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                          {schedule.course}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {schedule.code}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                          {schedule.day}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {schedule.startTime} - {schedule.endTime}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                          {schedule.room}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {schedule.building}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {schedule.students}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={schedule.type}
                        color={getTypeColor(schedule.type) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={schedule.status}
                        color={getStatusColor(schedule.status) as any}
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

      {/* Add Class Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>Add New Class</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Course Name" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Course Code" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Day</InputLabel>
                <Select label="Day">
                  <MenuItem value="Monday">Monday</MenuItem>
                  <MenuItem value="Tuesday">Tuesday</MenuItem>
                  <MenuItem value="Wednesday">Wednesday</MenuItem>
                  <MenuItem value="Thursday">Thursday</MenuItem>
                  <MenuItem value="Friday">Friday</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Type</InputLabel>
                <Select label="Type">
                  <MenuItem value="Lecture">Lecture</MenuItem>
                  <MenuItem value="Lab">Lab</MenuItem>
                  <MenuItem value="Tutorial">Tutorial</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Start Time" type="time" InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="End Time" type="time" InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Room" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Building" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Number of Students" type="number" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select label="Status">
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Cancelled">Cancelled</MenuItem>
                  <MenuItem value="Postponed">Postponed</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleCloseDialog}>
            Add Class
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};








