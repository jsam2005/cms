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
  Avatar,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Search,
  Person,
  School,
  Email,
  Phone,
  Work,
} from '@mui/icons-material';

interface Faculty {
  id: string;
  name: string;
  email: string;
  facultyId: string;
  department: string;
  position: string;
  specialization: string;
  status: 'active' | 'inactive';
  phone: string;
  avatar?: string;
  experience: number;
}

const mockFaculty: Faculty[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@college.com',
    facultyId: 'FAC001',
    department: 'Computer Science',
    position: 'Professor',
    specialization: 'Machine Learning',
    status: 'active',
    phone: '+1-555-0201',
    experience: 15,
  },
  {
    id: '2',
    name: 'Prof. Michael Brown',
    email: 'michael.brown@college.com',
    facultyId: 'FAC002',
    department: 'Business',
    position: 'Associate Professor',
    specialization: 'Marketing',
    status: 'active',
    phone: '+1-555-0202',
    experience: 10,
  },
  {
    id: '3',
    name: 'Dr. Emily Davis',
    email: 'emily.davis@college.com',
    facultyId: 'FAC003',
    department: 'Engineering',
    position: 'Assistant Professor',
    specialization: 'Civil Engineering',
    status: 'inactive',
    phone: '+1-555-0203',
    experience: 5,
  },
];

export const FacultyManagement: React.FC = () => {
  const [faculty, setFaculty] = useState<Faculty[]>(mockFaculty);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState<Faculty | null>(null);
  const [formData, setFormData] = useState<Partial<Faculty>>({});

  const handleAddFaculty = () => {
    setEditingFaculty(null);
    setFormData({});
    setOpenDialog(true);
  };

  const handleEditFaculty = (facultyMember: Faculty) => {
    setEditingFaculty(facultyMember);
    setFormData(facultyMember);
    setOpenDialog(true);
  };

  const handleDeleteFaculty = (id: string) => {
    setFaculty(faculty.filter(f => f.id !== id));
  };

  const handleSaveFaculty = () => {
    if (editingFaculty) {
      setFaculty(faculty.map(f => 
        f.id === editingFaculty.id ? { ...f, ...formData } : f
      ));
    } else {
      const newFaculty: Faculty = {
        id: Date.now().toString(),
        name: formData.name || '',
        email: formData.email || '',
        facultyId: formData.facultyId || '',
        department: formData.department || '',
        position: formData.position || '',
        specialization: formData.specialization || '',
        status: formData.status || 'active',
        phone: formData.phone || '',
        experience: formData.experience || 0,
      };
      setFaculty([...faculty, newFaculty]);
    }
    setOpenDialog(false);
  };

  const filteredFaculty = faculty.filter(facultyMember => {
    const matchesSearch = facultyMember.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         facultyMember.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         facultyMember.facultyId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || facultyMember.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#4CAF50';
      case 'inactive': return '#f44336';
      default: return '#9E9E9E';
    }
  };

  const getPositionColor = (position: string) => {
    switch (position.toLowerCase()) {
      case 'professor': return '#9C27B0';
      case 'associate professor': return '#2196F3';
      case 'assistant professor': return '#FF9800';
      default: return '#9E9E9E';
    }
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Faculty Management
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Person sx={{ fontSize: 40, color: '#4CAF50', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {faculty.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Faculty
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
                <Work sx={{ fontSize: 40, color: '#2196F3', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {faculty.filter(f => f.status === 'active').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Faculty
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
                <School sx={{ fontSize: 40, color: '#FF9800', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {faculty.filter(f => f.position.toLowerCase().includes('professor')).length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Professors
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
                <Email sx={{ fontSize: 40, color: '#9C27B0', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {(faculty.reduce((sum, f) => sum + f.experience, 0) / faculty.length).toFixed(1)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Avg. Experience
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
              placeholder="Search faculty..."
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
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleAddFaculty}
              sx={{ ml: 'auto' }}
            >
              Add Faculty
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Faculty Table */}
      <Card>
        <CardContent>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>Faculty</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Faculty ID</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Department</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Position</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Specialization</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Experience</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredFaculty.map((facultyMember) => (
                  <TableRow key={facultyMember.id} sx={{ '&:hover': { bgcolor: '#f9f9f9' } }}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar sx={{ mr: 2, bgcolor: '#0172ff' }}>
                          {facultyMember.name.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                            {facultyMember.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {facultyMember.email}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>{facultyMember.facultyId}</TableCell>
                    <TableCell>{facultyMember.department}</TableCell>
                    <TableCell>
                      <Chip
                        label={facultyMember.position}
                        size="small"
                        sx={{
                          bgcolor: getPositionColor(facultyMember.position),
                          color: 'white',
                          textTransform: 'capitalize',
                        }}
                      />
                    </TableCell>
                    <TableCell>{facultyMember.specialization}</TableCell>
                    <TableCell>{facultyMember.experience} years</TableCell>
                    <TableCell>
                      <Chip
                        label={facultyMember.status}
                        size="small"
                        sx={{
                          bgcolor: getStatusColor(facultyMember.status),
                          color: 'white',
                          textTransform: 'capitalize',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton
                        size="small"
                        onClick={() => handleEditFaculty(facultyMember)}
                        sx={{ color: '#2196F3' }}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleDeleteFaculty(facultyMember.id)}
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

      {/* Add/Edit Faculty Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingFaculty ? 'Edit Faculty' : 'Add New Faculty'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Full Name"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={formData.email || ''}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Faculty ID"
                value={formData.facultyId || ''}
                onChange={(e) => setFormData({ ...formData, facultyId: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Phone"
                value={formData.phone || ''}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Department</InputLabel>
                <Select
                  value={formData.department || ''}
                  label="Department"
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                >
                  <MenuItem value="Computer Science">Computer Science</MenuItem>
                  <MenuItem value="Business">Business</MenuItem>
                  <MenuItem value="Engineering">Engineering</MenuItem>
                  <MenuItem value="Arts">Arts</MenuItem>
                  <MenuItem value="Medicine">Medicine</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Position</InputLabel>
                <Select
                  value={formData.position || ''}
                  label="Position"
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                >
                  <MenuItem value="Professor">Professor</MenuItem>
                  <MenuItem value="Associate Professor">Associate Professor</MenuItem>
                  <MenuItem value="Assistant Professor">Assistant Professor</MenuItem>
                  <MenuItem value="Lecturer">Lecturer</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Specialization"
                value={formData.specialization || ''}
                onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Experience (years)"
                type="number"
                inputProps={{ min: 0, max: 50 }}
                value={formData.experience || ''}
                onChange={(e) => setFormData({ ...formData, experience: Number(e.target.value) })}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={formData.status || 'active'}
                  label="Status"
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                >
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveFaculty} variant="contained">
            {editingFaculty ? 'Update' : 'Add'} Faculty
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};






