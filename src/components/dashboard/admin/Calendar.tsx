import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  IconButton,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Event,
  Today,
  Schedule,
  LocationOn,
  Person,
  School,
} from '@mui/icons-material';

interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  duration: number; // in minutes
  type: 'exam' | 'meeting' | 'holiday' | 'event' | 'deadline';
  location: string;
  organizer: string;
  attendees: string[];
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
}

const mockEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Midterm Exam - Data Structures',
    description: 'Midterm examination for CS201 Data Structures and Algorithms',
    date: '2024-02-15',
    time: '10:00',
    duration: 120,
    type: 'exam',
    location: 'Room A101',
    organizer: 'Dr. Sarah Johnson',
    attendees: ['CS201 Students'],
    status: 'scheduled',
  },
  {
    id: '2',
    title: 'Faculty Meeting',
    description: 'Monthly faculty meeting to discuss academic matters',
    date: '2024-02-20',
    time: '14:00',
    duration: 90,
    type: 'meeting',
    location: 'Conference Room B',
    organizer: 'Dean Office',
    attendees: ['All Faculty'],
    status: 'scheduled',
  },
  {
    id: '3',
    title: 'Spring Break',
    description: 'Spring break holiday - no classes',
    date: '2024-03-15',
    time: '00:00',
    duration: 1440, // 24 hours
    type: 'holiday',
    location: 'Campus Wide',
    organizer: 'Administration',
    attendees: ['All Students', 'All Faculty'],
    status: 'scheduled',
  },
  {
    id: '4',
    title: 'Assignment Deadline - Calculus',
    description: 'Final submission deadline for Calculus I assignments',
    date: '2024-02-25',
    time: '23:59',
    duration: 0,
    type: 'deadline',
    location: 'Online',
    organizer: 'Dr. Emily Davis',
    attendees: ['MATH101 Students'],
    status: 'scheduled',
  },
];

export const Calendar: React.FC = () => {
  const [events, setEvents] = useState<CalendarEvent[]>(mockEvents);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [formData, setFormData] = useState<Partial<CalendarEvent>>({});

  const handleAddEvent = () => {
    setEditingEvent(null);
    setFormData({});
    setOpenDialog(true);
  };

  const handleEditEvent = (event: CalendarEvent) => {
    setEditingEvent(event);
    setFormData(event);
    setOpenDialog(true);
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(events.filter(event => event.id !== id));
  };

  const handleSaveEvent = () => {
    if (editingEvent) {
      setEvents(events.map(event => 
        event.id === editingEvent.id ? { ...event, ...formData } : event
      ));
    } else {
      const newEvent: CalendarEvent = {
        id: Date.now().toString(),
        title: formData.title || '',
        description: formData.description || '',
        date: formData.date || '',
        time: formData.time || '',
        duration: formData.duration || 60,
        type: formData.type || 'event',
        location: formData.location || '',
        organizer: formData.organizer || '',
        attendees: formData.attendees || [],
        status: formData.status || 'scheduled',
      };
      setEvents([...events, newEvent]);
    }
    setOpenDialog(false);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'exam': return '#f44336';
      case 'meeting': return '#2196F3';
      case 'holiday': return '#4CAF50';
      case 'event': return '#FF9800';
      case 'deadline': return '#9C27B0';
      default: return '#9E9E9E';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return '#2196F3';
      case 'ongoing': return '#FF9800';
      case 'completed': return '#4CAF50';
      case 'cancelled': return '#f44336';
      default: return '#9E9E9E';
    }
  };

  const todayEvents = events.filter(event => event.date === selectedDate);
  const upcomingEvents = events.filter(event => new Date(event.date) > new Date()).slice(0, 5);

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Calendar
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Event sx={{ fontSize: 40, color: '#4CAF50', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {events.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Events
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
                <Today sx={{ fontSize: 40, color: '#2196F3', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {todayEvents.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Today's Events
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
                    {events.filter(e => e.status === 'scheduled').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Upcoming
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
                <School sx={{ fontSize: 40, color: '#9C27B0', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {events.filter(e => e.type === 'exam').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Exams
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Calendar Controls */}
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Calendar View
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={handleAddEvent}
                >
                  Add Event
                </Button>
              </Box>
              <TextField
                fullWidth
                label="Select Date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                sx={{ mb: 2 }}
              />
            </CardContent>
          </Card>

          {/* Today's Events */}
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                Events for {new Date(selectedDate).toLocaleDateString()}
              </Typography>
              {todayEvents.length === 0 ? (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
                  No events scheduled for this date
                </Typography>
              ) : (
                <Box>
                  {todayEvents.map((event) => (
                    <Card key={event.id} sx={{ mb: 2, border: '1px solid #e0e0e0' }}>
                      <CardContent>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <Box sx={{ flex: 1 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                              <Chip
                                label={event.type}
                                size="small"
                                sx={{
                                  bgcolor: getTypeColor(event.type),
                                  color: 'white',
                                  textTransform: 'capitalize',
                                  mr: 1,
                                }}
                              />
                              <Chip
                                label={event.status}
                                size="small"
                                sx={{
                                  bgcolor: getStatusColor(event.status),
                                  color: 'white',
                                  textTransform: 'capitalize',
                                }}
                              />
                            </Box>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                              {event.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                              {event.description}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Schedule sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                                <Typography variant="body2">
                                  {event.time} ({event.duration} min)
                                </Typography>
                              </Box>
                              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <LocationOn sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                                <Typography variant="body2">{event.location}</Typography>
                              </Box>
                              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Person sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                                <Typography variant="body2">{event.organizer}</Typography>
                              </Box>
                            </Box>
                          </Box>
                          <Box>
                            <IconButton
                              size="small"
                              onClick={() => handleEditEvent(event)}
                              sx={{ color: '#2196F3' }}
                            >
                              <Edit />
                            </IconButton>
                            <IconButton
                              size="small"
                              onClick={() => handleDeleteEvent(event.id)}
                              sx={{ color: '#f44336' }}
                            >
                              <Delete />
                            </IconButton>
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Upcoming Events Sidebar */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                Upcoming Events
              </Typography>
              {upcomingEvents.length === 0 ? (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                  No upcoming events
                </Typography>
              ) : (
                <Box>
                  {upcomingEvents.map((event) => (
                    <Card key={event.id} sx={{ mb: 2, border: '1px solid #e0e0e0' }}>
                      <CardContent sx={{ p: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <Chip
                            label={event.type}
                            size="small"
                            sx={{
                              bgcolor: getTypeColor(event.type),
                              color: 'white',
                              textTransform: 'capitalize',
                              fontSize: '0.7rem',
                            }}
                          />
                        </Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                          {event.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(event.date).toLocaleDateString()} at {event.time}
                        </Typography>
                        <Typography variant="caption" display="block" color="text.secondary">
                          {event.location}
                        </Typography>
                      </CardContent>
                    </Card>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Add/Edit Event Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingEvent ? 'Edit Event' : 'Add New Event'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Event Title"
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={3}
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Date"
                type="date"
                value={formData.date || ''}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Time"
                type="time"
                value={formData.time || ''}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Duration (minutes)"
                type="number"
                value={formData.duration || ''}
                onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Event Type</InputLabel>
                <Select
                  value={formData.type || 'event'}
                  label="Event Type"
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                >
                  <MenuItem value="exam">Exam</MenuItem>
                  <MenuItem value="meeting">Meeting</MenuItem>
                  <MenuItem value="holiday">Holiday</MenuItem>
                  <MenuItem value="event">Event</MenuItem>
                  <MenuItem value="deadline">Deadline</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Location"
                value={formData.location || ''}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Organizer"
                value={formData.organizer || ''}
                onChange={(e) => setFormData({ ...formData, organizer: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={formData.status || 'scheduled'}
                  label="Status"
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                >
                  <MenuItem value="scheduled">Scheduled</MenuItem>
                  <MenuItem value="ongoing">Ongoing</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                  <MenuItem value="cancelled">Cancelled</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveEvent} variant="contained">
            {editingEvent ? 'Update' : 'Add'} Event
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};






