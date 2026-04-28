import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Search,
  Assignment,
  Schedule,
  People,
  Assessment,
  Visibility,
} from '@mui/icons-material';

interface Exam {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  type: 'midterm' | 'final' | 'quiz' | 'assignment';
  date: string;
  time: string;
  duration: number; // in minutes
  totalMarks: number;
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
  instructorId: string;
  instructorName: string;
  enrolledStudents: number;
  venue: string;
}

const mockExams: Exam[] = [
  {
    id: '1',
    title: 'Midterm Exam - Data Structures',
    courseId: 'CS201',
    courseName: 'Data Structures and Algorithms',
    type: 'midterm',
    date: '2024-02-15',
    time: '10:00 AM',
    duration: 120,
    totalMarks: 100,
    status: 'scheduled',
    instructorId: 'FAC001',
    instructorName: 'Dr. Sarah Johnson',
    enrolledStudents: 45,
    venue: 'Room A101',
  },
  {
    id: '2',
    title: 'Final Exam - Business Management',
    courseId: 'BUS301',
    courseName: 'Business Management',
    type: 'final',
    date: '2024-03-20',
    time: '02:00 PM',
    duration: 180,
    totalMarks: 150,
    status: 'scheduled',
    instructorId: 'FAC002',
    instructorName: 'Prof. Michael Brown',
    enrolledStudents: 38,
    venue: 'Room B205',
  },
  {
    id: '3',
    title: 'Quiz - Calculus',
    courseId: 'MATH101',
    courseName: 'Calculus I',
    type: 'quiz',
    date: '2024-01-25',
    time: '11:30 AM',
    duration: 60,
    totalMarks: 50,
    status: 'completed',
    instructorId: 'FAC003',
    instructorName: 'Dr. Emily Davis',
    enrolledStudents: 52,
    venue: 'Room C301',
  },
];

export const ExamManagement: React.FC = () => {
  const [exams, setExams] = useState<Exam[]>(mockExams);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingExam, setEditingExam] = useState<Exam | null>(null);
  const [formData, setFormData] = useState<Partial<Exam>>({});

  const handleAddExam = () => {
    setEditingExam(null);
    setFormData({});
    setOpenDialog(true);
  };

  const handleEditExam = (exam: Exam) => {
    setEditingExam(exam);
    setFormData(exam);
    setOpenDialog(true);
  };

  const handleDeleteExam = (id: string) => {
    setExams(exams.filter(exam => exam.id !== id));
  };

  const handleSaveExam = () => {
    if (editingExam) {
      setExams(exams.map(exam => 
        exam.id === editingExam.id ? { ...exam, ...formData } : exam
      ));
    } else {
      const newExam: Exam = {
        id: Date.now().toString(),
        title: formData.title || '',
        courseId: formData.courseId || '',
        courseName: formData.courseName || '',
        type: formData.type || 'quiz',
        date: formData.date || '',
        time: formData.time || '',
        duration: formData.duration || 60,
        totalMarks: formData.totalMarks || 100,
        status: formData.status || 'scheduled',
        instructorId: formData.instructorId || '',
        instructorName: formData.instructorName || '',
        enrolledStudents: formData.enrolledStudents || 0,
        venue: formData.venue || '',
      };
      setExams([...exams, newExam]);
    }
    setOpenDialog(false);
  };

  const filteredExams = exams.filter(exam => {
    const matchesSearch = exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.courseId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || exam.status === filterStatus;
    const matchesType = filterType === 'all' || exam.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return '#2196F3';
      case 'ongoing': return '#FF9800';
      case 'completed': return '#4CAF50';
      case 'cancelled': return '#f44336';
      default: return '#9E9E9E';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'midterm': return '#9C27B0';
      case 'final': return '#f44336';
      case 'quiz': return '#4CAF50';
      case 'assignment': return '#FF9800';
      default: return '#9E9E9E';
    }
  };

  const upcomingExams = exams.filter(exam => exam.status === 'scheduled').length;
  const completedExams = exams.filter(exam => exam.status === 'completed').length;
  const totalStudents = exams.reduce((sum, exam) => sum + exam.enrolledStudents, 0);

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Exam Management
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Assignment sx={{ fontSize: 40, color: '#4CAF50', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {exams.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Exams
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
                <Schedule sx={{ fontSize: 40, color: '#2196F3', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {upcomingExams}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Upcoming Exams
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
                <Assessment sx={{ fontSize: 40, color: '#FF9800', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {completedExams}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Completed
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
                <People sx={{ fontSize: 40, color: '#9C27B0', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {totalStudents}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Students
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Controls */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
            <TextField
              placeholder="Search exams..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
              sx={{ minWidth: 300 }}
            />
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Status</InputLabel>
              <Select
                value={filterStatus}
                label="Status"
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="scheduled">Scheduled</MenuItem>
                <MenuItem value="ongoing">Ongoing</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
                <MenuItem value="cancelled">Cancelled</MenuItem>
              </Select>
            </FormControl>
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Type</InputLabel>
              <Select
                value={filterType}
                label="Type"
                onChange={(e) => setFilterType(e.target.value)}
              >
                <MenuItem value="all">All Types</MenuItem>
                <MenuItem value="midterm">Midterm</MenuItem>
                <MenuItem value="final">Final</MenuItem>
                <MenuItem value="quiz">Quiz</MenuItem>
                <MenuItem value="assignment">Assignment</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleAddExam}
              sx={{ ml: 'auto' }}
            >
              Schedule Exam
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Exams Table */}
      <Card>
        <CardContent>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>Exam Details</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Course</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Type</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Date & Time</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Duration</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Students</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredExams.map((exam) => (
                  <TableRow key={exam.id} sx={{ '&:hover': { bgcolor: '#f9f9f9' } }}>
                    <TableCell>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                          {exam.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {exam.venue}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {exam.totalMarks} marks
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                          {exam.courseName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {exam.courseId}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {exam.instructorName}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={exam.type}
                        size="small"
                        sx={{
                          bgcolor: getTypeColor(exam.type),
                          color: 'white',
                          textTransform: 'capitalize',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {new Date(exam.date).toLocaleDateString()}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {exam.time}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{exam.duration} min</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <People sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                        {exam.enrolledStudents}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={exam.status}
                        size="small"
                        sx={{
                          bgcolor: getStatusColor(exam.status),
                          color: 'white',
                          textTransform: 'capitalize',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton
                        size="small"
                        sx={{ color: '#2196F3' }}
                      >
                        <Visibility />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleEditExam(exam)}
                        sx={{ color: '#FF9800' }}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleDeleteExam(exam.id)}
                        sx={{ color: '#f44336' }}
                      >
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Add/Edit Exam Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingExam ? 'Edit Exam' : 'Schedule New Exam'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Exam Title"
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Course ID"
                value={formData.courseId || ''}
                onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Course Name"
                value={formData.courseName || ''}
                onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Exam Type</InputLabel>
                <Select
                  value={formData.type || 'quiz'}
                  label="Exam Type"
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                >
                  <MenuItem value="quiz">Quiz</MenuItem>
                  <MenuItem value="midterm">Midterm</MenuItem>
                  <MenuItem value="final">Final</MenuItem>
                  <MenuItem value="assignment">Assignment</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Venue"
                value={formData.venue || ''}
                onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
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
              <TextField
                fullWidth
                label="Total Marks"
                type="number"
                value={formData.totalMarks || ''}
                onChange={(e) => setFormData({ ...formData, totalMarks: Number(e.target.value) })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Instructor ID"
                value={formData.instructorId || ''}
                onChange={(e) => setFormData({ ...formData, instructorId: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Instructor Name"
                value={formData.instructorName || ''}
                onChange={(e) => setFormData({ ...formData, instructorName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Enrolled Students"
                type="number"
                value={formData.enrolledStudents || ''}
                onChange={(e) => setFormData({ ...formData, enrolledStudents: Number(e.target.value) })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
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
          <Button onClick={handleSaveExam} variant="contained">
            {editingExam ? 'Update' : 'Schedule'} Exam
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};






