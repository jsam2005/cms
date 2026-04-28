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
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Assessment,
  Add,
  Edit,
  Save,
  Download,
  Upload,
  TrendingUp,
  TrendingDown,
  School,
  Person,
  Grade,
} from '@mui/icons-material';

const gradeData = [
  {
    id: 1,
    studentName: 'John Smith',
    studentId: 'STU-2024-001',
    course: 'Data Structures & Algorithms',
    assignment1: 85,
    assignment2: 92,
    midterm: 78,
    final: 88,
    total: 85.75,
    grade: 'B+',
    status: 'Graded',
  },
  {
    id: 2,
    studentName: 'Sarah Johnson',
    studentId: 'STU-2024-002',
    course: 'Data Structures & Algorithms',
    assignment1: 95,
    assignment2: 88,
    midterm: 92,
    final: 90,
    total: 91.25,
    grade: 'A-',
    status: 'Graded',
  },
  {
    id: 3,
    studentName: 'Mike Wilson',
    studentId: 'STU-2024-003',
    course: 'Data Structures & Algorithms',
    assignment1: 0,
    assignment2: 0,
    midterm: 0,
    final: 0,
    total: 0,
    grade: 'F',
    status: 'Pending',
  },
  {
    id: 4,
    studentName: 'Emily Davis',
    studentId: 'STU-2024-004',
    course: 'Data Structures & Algorithms',
    assignment1: 78,
    assignment2: 85,
    midterm: 82,
    final: 0,
    total: 61.25,
    grade: 'D+',
    status: 'In Progress',
  },
];

const courseStats = [
  {
    course: 'Data Structures & Algorithms',
    totalStudents: 45,
    graded: 32,
    pending: 13,
    averageGrade: 78.5,
    passRate: 85.7,
  },
  {
    course: 'Database Management Systems',
    totalStudents: 38,
    graded: 28,
    pending: 10,
    averageGrade: 82.3,
    passRate: 89.5,
  },
  {
    course: 'Software Engineering',
    totalStudents: 42,
    graded: 35,
    pending: 7,
    averageGrade: 85.1,
    passRate: 92.9,
  },
];

export const GradeManagement: React.FC = () => {
  const [openDialog, setOpenDialog] = React.useState(false);

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A+':
      case 'A':
      case 'A-':
        return 'success';
      case 'B+':
      case 'B':
      case 'B-':
        return 'primary';
      case 'C+':
      case 'C':
      case 'C-':
        return 'warning';
      case 'D+':
      case 'D':
      case 'D-':
        return 'secondary';
      case 'F':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Graded':
        return 'success';
      case 'In Progress':
        return 'warning';
      case 'Pending':
        return 'error';
      default:
        return 'default';
    }
  };

  const getGradeFromScore = (score: number) => {
    if (score >= 97) return 'A+';
    if (score >= 93) return 'A';
    if (score >= 90) return 'A-';
    if (score >= 87) return 'B+';
    if (score >= 83) return 'B';
    if (score >= 80) return 'B-';
    if (score >= 77) return 'C+';
    if (score >= 73) return 'C';
    if (score >= 70) return 'C-';
    if (score >= 67) return 'D+';
    if (score >= 63) return 'D';
    if (score >= 60) return 'D-';
    return 'F';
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
        Grade Management
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Assessment sx={{ color: '#4CAF50', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {gradeData.length}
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
                <Grade sx={{ color: '#195BFF', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {gradeData.filter(g => g.status === 'Graded').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Graded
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
                <TrendingUp sx={{ color: '#FFA726', fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    82.5%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Average Grade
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
                    89.2%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Pass Rate
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Course Statistics */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Course Statistics
          </Typography>
          <Grid container spacing={3}>
            {courseStats.map((stat, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper sx={{ p: 3, bgcolor: '#F7F8FB' }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                    {stat.course}
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      Total Students: {stat.totalStudents}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      Graded: {stat.graded} | Pending: {stat.pending}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#4CAF50', mb: 1 }}>
                      Average Grade: {stat.averageGrade}%
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#1976D2' }}>
                      Pass Rate: {stat.passRate}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={stat.passRate}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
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
                Add Grades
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
                Import Grades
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
                Export Grades
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                variant="outlined"
                startIcon={<Assessment />}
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
                Grade Report
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Grades Table */}
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Student Grades
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <FormControl size="small" sx={{ minWidth: 150 }}>
                <InputLabel>Filter by Course</InputLabel>
                <Select label="Filter by Course" defaultValue="">
                  <MenuItem value="">All Courses</MenuItem>
                  <MenuItem value="CS-301">Data Structures & Algorithms</MenuItem>
                  <MenuItem value="CS-302">Database Management Systems</MenuItem>
                  <MenuItem value="CS-303">Software Engineering</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Filter by Status</InputLabel>
                <Select label="Filter by Status" defaultValue="">
                  <MenuItem value="">All Status</MenuItem>
                  <MenuItem value="Graded">Graded</MenuItem>
                  <MenuItem value="In Progress">In Progress</MenuItem>
                  <MenuItem value="Pending">Pending</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Student</TableCell>
                  <TableCell>Course</TableCell>
                  <TableCell>Assignment 1</TableCell>
                  <TableCell>Assignment 2</TableCell>
                  <TableCell>Midterm</TableCell>
                  <TableCell>Final</TableCell>
                  <TableCell>Total</TableCell>
                  <TableCell>Grade</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {gradeData.map((grade) => (
                  <TableRow key={grade.id}>
                    <TableCell>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                          {grade.studentName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {grade.studentId}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {grade.course}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <TextField
                        size="small"
                        type="number"
                        value={grade.assignment1}
                        sx={{ width: 80 }}
                        inputProps={{ min: 0, max: 100 }}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        size="small"
                        type="number"
                        value={grade.assignment2}
                        sx={{ width: 80 }}
                        inputProps={{ min: 0, max: 100 }}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        size="small"
                        type="number"
                        value={grade.midterm}
                        sx={{ width: 80 }}
                        inputProps={{ min: 0, max: 100 }}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        size="small"
                        type="number"
                        value={grade.final}
                        sx={{ width: 80 }}
                        inputProps={{ min: 0, max: 100 }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {grade.total.toFixed(1)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={grade.grade}
                        color={getGradeColor(grade.grade) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={grade.status}
                        color={getStatusColor(grade.status) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <IconButton
                          size="small"
                          sx={{
                            color: '#4CAF50',
                            '&:hover': { bgcolor: 'rgba(76, 175, 80, 0.1)' },
                          }}
                        >
                          <Save />
                        </IconButton>
                        <IconButton
                          size="small"
                          sx={{
                            color: '#195BFF',
                            '&:hover': { bgcolor: 'rgba(25, 91, 255, 0.1)' },
                          }}
                        >
                          <Edit />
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

      {/* Add Grade Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>Add Student Grade</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Student</InputLabel>
                <Select label="Student">
                  <MenuItem value="STU-001">John Smith</MenuItem>
                  <MenuItem value="STU-002">Sarah Johnson</MenuItem>
                  <MenuItem value="STU-003">Mike Wilson</MenuItem>
                  <MenuItem value="STU-004">Emily Davis</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Course</InputLabel>
                <Select label="Course">
                  <MenuItem value="CS-301">Data Structures & Algorithms</MenuItem>
                  <MenuItem value="CS-302">Database Management Systems</MenuItem>
                  <MenuItem value="CS-303">Software Engineering</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Assignment 1" type="number" inputProps={{ min: 0, max: 100 }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Assignment 2" type="number" inputProps={{ min: 0, max: 100 }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Midterm Exam" type="number" inputProps={{ min: 0, max: 100 }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Final Exam" type="number" inputProps={{ min: 0, max: 100 }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Total Score" type="number" disabled />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Letter Grade" disabled />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleCloseDialog}>
            Save Grade
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};








