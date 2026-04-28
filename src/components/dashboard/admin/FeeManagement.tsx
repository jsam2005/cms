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
  AccountBalance,
  Payment,
  Receipt,
  Warning,
  CheckCircle,
} from '@mui/icons-material';

interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  feeType: 'tuition' | 'library' | 'laboratory' | 'hostel' | 'other';
  amount: number;
  dueDate: string;
  status: 'pending' | 'paid' | 'overdue' | 'partial';
  paidAmount?: number;
  paidDate?: string;
  description: string;
  semester: string;
  academicYear: string;
}

const mockFeeRecords: FeeRecord[] = [
  {
    id: '1',
    studentId: 'STU001',
    studentName: 'John Doe',
    feeType: 'tuition',
    amount: 5000,
    dueDate: '2024-02-15',
    status: 'paid',
    paidAmount: 5000,
    paidDate: '2024-02-10',
    description: 'Spring 2024 Tuition Fee',
    semester: 'Spring 2024',
    academicYear: '2023-24',
  },
  {
    id: '2',
    studentId: 'STU002',
    studentName: 'Jane Smith',
    feeType: 'tuition',
    amount: 5000,
    dueDate: '2024-02-15',
    status: 'overdue',
    description: 'Spring 2024 Tuition Fee',
    semester: 'Spring 2024',
    academicYear: '2023-24',
  },
  {
    id: '3',
    studentId: 'STU003',
    studentName: 'Mike Johnson',
    feeType: 'library',
    amount: 200,
    dueDate: '2024-03-01',
    status: 'pending',
    description: 'Library Membership Fee',
    semester: 'Spring 2024',
    academicYear: '2023-24',
  },
  {
    id: '4',
    studentId: 'STU001',
    studentName: 'John Doe',
    feeType: 'laboratory',
    amount: 500,
    dueDate: '2024-03-15',
    status: 'partial',
    paidAmount: 250,
    description: 'Laboratory Equipment Fee',
    semester: 'Spring 2024',
    academicYear: '2023-24',
  },
];

export const FeeManagement: React.FC = () => {
  const [feeRecords, setFeeRecords] = useState<FeeRecord[]>(mockFeeRecords);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingRecord, setEditingRecord] = useState<FeeRecord | null>(null);
  const [formData, setFormData] = useState<Partial<FeeRecord>>({});

  const handleAddFee = () => {
    setEditingRecord(null);
    setFormData({});
    setOpenDialog(true);
  };

  const handleEditFee = (record: FeeRecord) => {
    setEditingRecord(record);
    setFormData(record);
    setOpenDialog(true);
  };

  const handleDeleteFee = (id: string) => {
    setFeeRecords(feeRecords.filter(record => record.id !== id));
  };

  const handleSaveFee = () => {
    if (editingRecord) {
      setFeeRecords(feeRecords.map(record => 
        record.id === editingRecord.id ? { ...record, ...formData } : record
      ));
    } else {
      const newRecord: FeeRecord = {
        id: Date.now().toString(),
        studentId: formData.studentId || '',
        studentName: formData.studentName || '',
        feeType: formData.feeType || 'tuition',
        amount: formData.amount || 0,
        dueDate: formData.dueDate || '',
        status: formData.status || 'pending',
        paidAmount: formData.paidAmount,
        paidDate: formData.paidDate,
        description: formData.description || '',
        semester: formData.semester || '',
        academicYear: formData.academicYear || '',
      };
      setFeeRecords([...feeRecords, newRecord]);
    }
    setOpenDialog(false);
  };

  const filteredRecords = feeRecords.filter(record => {
    const matchesSearch = record.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || record.status === filterStatus;
    const matchesType = filterType === 'all' || record.feeType === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return '#4CAF50';
      case 'pending': return '#FF9800';
      case 'overdue': return '#f44336';
      case 'partial': return '#2196F3';
      default: return '#9E9E9E';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'tuition': return '#9C27B0';
      case 'library': return '#2196F3';
      case 'laboratory': return '#FF9800';
      case 'hostel': return '#4CAF50';
      case 'other': return '#9E9E9E';
      default: return '#9E9E9E';
    }
  };

  const totalAmount = feeRecords.reduce((sum, record) => sum + record.amount, 0);
  const paidAmount = feeRecords.reduce((sum, record) => sum + (record.paidAmount || 0), 0);
  const pendingAmount = totalAmount - paidAmount;
  const overdueCount = feeRecords.filter(record => record.status === 'overdue').length;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        Fee Management
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <AccountBalance sx={{ fontSize: 40, color: '#4CAF50', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    ${totalAmount.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Fees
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
                <Payment sx={{ fontSize: 40, color: '#2196F3', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    ${paidAmount.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Paid Amount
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
                <Receipt sx={{ fontSize: 40, color: '#FF9800', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    ${pendingAmount.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Pending Amount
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
                <Warning sx={{ fontSize: 40, color: '#f44336', mr: 2 }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {overdueCount}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Overdue Records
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
              placeholder="Search fee records..."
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
                <MenuItem value="paid">Paid</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="overdue">Overdue</MenuItem>
                <MenuItem value="partial">Partial</MenuItem>
              </Select>
            </FormControl>
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Fee Type</InputLabel>
              <Select
                value={filterType}
                label="Fee Type"
                onChange={(e) => setFilterType(e.target.value)}
              >
                <MenuItem value="all">All Types</MenuItem>
                <MenuItem value="tuition">Tuition</MenuItem>
                <MenuItem value="library">Library</MenuItem>
                <MenuItem value="laboratory">Laboratory</MenuItem>
                <MenuItem value="hostel">Hostel</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleAddFee}
              sx={{ ml: 'auto' }}
            >
              Add Fee Record
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Fee Records Table */}
      <Card>
        <CardContent>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>Student</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Fee Type</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Description</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Amount</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Due Date</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Paid Amount</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredRecords.map((record) => (
                  <TableRow key={record.id} sx={{ '&:hover': { bgcolor: '#f9f9f9' } }}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar sx={{ mr: 2, bgcolor: '#0172ff' }}>
                          {record.studentName.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                            {record.studentName}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {record.studentId}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={record.feeType}
                        size="small"
                        sx={{
                          bgcolor: getTypeColor(record.feeType),
                          color: 'white',
                          textTransform: 'capitalize',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {record.description}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {record.semester} - {record.academicYear}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        ${record.amount.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {new Date(record.dueDate).toLocaleDateString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {record.paidAmount ? (
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#4CAF50' }}>
                            ${record.paidAmount.toLocaleString()}
                          </Typography>
                          {record.paidDate && (
                            <Typography variant="caption" color="text.secondary">
                              {new Date(record.paidDate).toLocaleDateString()}
                            </Typography>
                          )}
                        </Box>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          --
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={record.status === 'paid' ? <CheckCircle /> : undefined}
                        label={record.status}
                        size="small"
                        sx={{
                          bgcolor: getStatusColor(record.status),
                          color: 'white',
                          textTransform: 'capitalize',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton
                        size="small"
                        onClick={() => handleEditFee(record)}
                        sx={{ color: '#2196F3' }}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleDeleteFee(record.id)}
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

      {/* Add/Edit Fee Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingRecord ? 'Edit Fee Record' : 'Add New Fee Record'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Student ID"
                value={formData.studentId || ''}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Student Name"
                value={formData.studentName || ''}
                onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Fee Type</InputLabel>
                <Select
                  value={formData.feeType || 'tuition'}
                  label="Fee Type"
                  onChange={(e) => setFormData({ ...formData, feeType: e.target.value as any })}
                >
                  <MenuItem value="tuition">Tuition</MenuItem>
                  <MenuItem value="library">Library</MenuItem>
                  <MenuItem value="laboratory">Laboratory</MenuItem>
                  <MenuItem value="hostel">Hostel</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Amount"
                type="number"
                value={formData.amount || ''}
                onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Due Date"
                type="date"
                value={formData.dueDate || ''}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={formData.status || 'pending'}
                  label="Status"
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                >
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="paid">Paid</MenuItem>
                  <MenuItem value="overdue">Overdue</MenuItem>
                  <MenuItem value="partial">Partial</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Paid Amount"
                type="number"
                value={formData.paidAmount || ''}
                onChange={(e) => setFormData({ ...formData, paidAmount: Number(e.target.value) })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Paid Date"
                type="date"
                value={formData.paidDate || ''}
                onChange={(e) => setFormData({ ...formData, paidDate: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Semester"
                value={formData.semester || ''}
                onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Academic Year"
                value={formData.academicYear || ''}
                onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={2}
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveFee} variant="contained">
            {editingRecord ? 'Update' : 'Add'} Fee Record
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};






