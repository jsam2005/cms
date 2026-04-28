import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
} from '@mui/material';

export const ViewResults: React.FC = () => {
  const results = [
    { subject: 'Mathematics', grade: 'A', marks: 85, status: 'Pass' },
    { subject: 'Physics', grade: 'B+', marks: 78, status: 'Pass' },
    { subject: 'Chemistry', grade: 'A-', marks: 82, status: 'Pass' },
    { subject: 'English', grade: 'B', marks: 75, status: 'Pass' },
    { subject: 'Computer Science', grade: 'A+', marks: 92, status: 'Pass' },
  ];

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1A1A1A' }}>
        View Results
      </Typography>
      
      <Card>
        <CardContent>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Subject</TableCell>
                  <TableCell>Grade</TableCell>
                  <TableCell>Marks</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {results.map((result, index) => (
                  <TableRow key={index}>
                    <TableCell>{result.subject}</TableCell>
                    <TableCell>
                      <Chip 
                        label={result.grade} 
                        color={result.grade.startsWith('A') ? 'success' : 'primary'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{result.marks}</TableCell>
                    <TableCell>
                      <Chip 
                        label={result.status} 
                        color="success"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

