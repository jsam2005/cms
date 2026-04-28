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
  Avatar,
} from '@mui/material';
import {
  AccountBalance,
  Payment,
  Receipt,
  TrendingUp,
  TrendingDown,
  Download,
  Print,
  Add,
} from '@mui/icons-material';

interface DueListItem {
  feeType: string;
  amount: number;
  dueDate: string;
  status: string;
}

const dueListData: DueListItem[] = [
  // No data available - empty array to show "No data available in table"
];

const paymentHistoryData = [
  {
    feeType: 'AMENITY FEE',
    amount: 150000,
    modeOfPayment: 'Online',
    reference: 'E2505210GGIBFK',
    datedOn: 'May 21 2025 11:16AM',
    action: 'Print',
  },
  {
    feeType: 'AMENITY FEE',
    amount: 150000,
    modeOfPayment: 'Online',
    reference: '332841828',
    datedOn: 'May 20 2024 11:28AM',
    action: 'Print',
  },
  {
    feeType: 'COLLEGE COMMON BREAKAGE',
    amount: 100,
    modeOfPayment: 'Online',
    reference: '222654529',
    datedOn: 'Feb 1 2024 2:54PM',
    action: 'Print',
  },
  {
    feeType: 'COURSE STUDY MATERIAL FEES',
    amount: 1875,
    modeOfPayment: 'Online',
    reference: '322094046',
    datedOn: 'May 7 2024 4:48PM',
    action: 'Print',
  },
  {
    feeType: 'CULTURAL FEE',
    amount: 1500,
    modeOfPayment: 'Online',
    reference: '447558115',
    datedOn: 'Sep 30 2024 7:51AM',
    action: 'Print',
  },
  {
    feeType: 'EXAM FEES DUE',
    amount: 2500,
    modeOfPayment: 'Online',
    reference: '322132924',
    datedOn: 'May 7 2024 5:26PM',
    action: 'Print',
  },
  {
    feeType: 'ORACLE/JAVA CERTIFICATION EXAM FEES',
    amount: 9000,
    modeOfPayment: 'Online',
    reference: 'E2505210GGIHEE',
    datedOn: 'May 21 2025 11:19AM',
    action: 'Print',
  },
  {
    feeType: 'PROJECT FEES -TECH STAR SUMMIT',
    amount: 8700,
    modeOfPayment: 'Online',
    reference: '321098006',
    datedOn: 'May 9 2024 9:40AM',
    action: 'Print',
  },
  {
    feeType: 'UNIFORM FEES',
    amount: 4000,
    modeOfPayment: 'Online',
    reference: '528643835',
    datedOn: 'Dec 26 2024 7:09AM',
    action: 'Print',
  },
  {
    feeType: 'UNIFORM FEES',
    amount: 3000,
    modeOfPayment: 'Online',
    reference: '504135289',
    datedOn: 'Nov 27 2024 4:31PM',
    action: 'Print',
  },
  {
    feeType: 'UNIFORM FEES',
    amount: 5000,
    modeOfPayment: 'Demand Draft',
    reference: '520831552',
    datedOn: 'Dec 16 2024 8:13AM',
    action: 'Print',
  },
  {
    feeType: 'CULTURAL FEE',
    amount: 1500,
    modeOfPayment: 'Online',
    reference: '447557292',
    datedOn: 'Sep 30 2024 7:49AM',
    action: 'Print',
  },
  {
    feeType: 'COLLEGE COMMON BREAKAGE',
    amount: 100,
    modeOfPayment: 'Online',
    reference: '222983589',
    datedOn: 'Feb 1 2024 8:28PM',
    action: 'Print',
  },
];

export const FinancialRecord: React.FC = () => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const totalDueAmount = dueListData.reduce((sum, item) => sum + item.amount, 0);

  return (
    <Box sx={{ fontFamily: 'Roboto, sans-serif', color: '#2C3E50', bgcolor: '#F4F6F7', minHeight: '100vh', p: 3 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', color: '#2C3E50' }}>
        Financial Record
      </Typography>

      {/* DUE LIST Section */}
      <Card sx={{ mb: 4, borderRadius: '4px' }}>
        <Box
          sx={{
            bgcolor: '#E74C3C',
            color: 'white',
            p: 2,
            display: 'flex',
            alignItems: 'center',
            borderRadius: '4px 4px 0 0',
          }}
        >
          <Add sx={{ mr: 1, fontSize: 20 }} />
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            DUE LIST
          </Typography>
        </Box>
        <CardContent sx={{ p: 0 }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#ECF0F1' }}>
                  <TableCell sx={{ fontWeight: 'bold', fontSize: '14px', border: '1px solid #D5D8DC' }}>
                    Fee Type ↑
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', fontSize: '14px', border: '1px solid #D5D8DC' }}>
                    Amount ↑
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', fontSize: '14px', border: '1px solid #D5D8DC' }}>
                    Due Date ↕
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', fontSize: '14px', border: '1px solid #D5D8DC' }}>
                    Status ↕
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {dueListData.length === 0 ? (
                  <TableRow>
                    <TableCell 
                      colSpan={4} 
                      sx={{ 
                        textAlign: 'center', 
                        py: 4, 
                        fontSize: '14px',
                        border: '1px solid #D5D8DC'
                      }}
                    >
                      No data available in table
                    </TableCell>
                  </TableRow>
                ) : (
                  dueListData.map((item, index) => (
                    <TableRow key={index} sx={{ '&:hover': { bgcolor: '#F9F9F9' } }}>
                      <TableCell sx={{ fontSize: '14px', border: '1px solid #D5D8DC' }}>
                        {item.feeType}
                      </TableCell>
                      <TableCell sx={{ fontSize: '14px', border: '1px solid #D5D8DC' }}>
                        {formatCurrency(item.amount)}
                      </TableCell>
                      <TableCell sx={{ fontSize: '14px', border: '1px solid #D5D8DC' }}>
                        {item.dueDate}
                      </TableCell>
                      <TableCell sx={{ fontSize: '14px', border: '1px solid #D5D8DC' }}>
                        {item.status}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <Box
            sx={{
              bgcolor: '#E74C3C',
              color: 'white',
              p: 2,
              textAlign: 'right',
              fontWeight: 'bold',
              borderRadius: '0 0 4px 4px',
            }}
          >
            Total Amount: {formatCurrency(totalDueAmount)}
          </Box>
        </CardContent>
      </Card>

      {/* PAYMENT HISTORY Section */}
      <Card sx={{ borderRadius: '4px' }}>
        <Box
          sx={{
            bgcolor: '#17A589',
            color: 'white',
            p: 2,
            display: 'flex',
            alignItems: 'center',
            borderRadius: '4px 4px 0 0',
          }}
        >
          <Print sx={{ mr: 1, fontSize: 20 }} />
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            PAYMENT HISTORY
          </Typography>
        </Box>
        <CardContent sx={{ p: 0 }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#ECF0F1' }}>
                  <TableCell sx={{ fontWeight: 'bold', fontSize: '14px', border: '1px solid #D5D8DC' }}>
                    Fee Type ↑
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', fontSize: '14px', border: '1px solid #D5D8DC' }}>
                    Amount ↑
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', fontSize: '14px', border: '1px solid #D5D8DC' }}>
                    Mode of Payment ↕
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', fontSize: '14px', border: '1px solid #D5D8DC' }}>
                    Reference ↕
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', fontSize: '14px', border: '1px solid #D5D8DC' }}>
                    Dated On ↕
                  </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', fontSize: '14px', border: '1px solid #D5D8DC' }}>
                    Action ↕
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paymentHistoryData.map((item, index) => (
                  <TableRow key={index} sx={{ '&:hover': { bgcolor: '#F9F9F9' } }}>
                    <TableCell sx={{ fontSize: '14px', border: '1px solid #D5D8DC' }}>
                      {item.feeType}
                    </TableCell>
                    <TableCell sx={{ fontSize: '14px', border: '1px solid #D5D8DC' }}>
                      {formatCurrency(item.amount)}
                    </TableCell>
                    <TableCell sx={{ fontSize: '14px', border: '1px solid #D5D8DC' }}>
                      {item.modeOfPayment}
                    </TableCell>
                    <TableCell sx={{ fontSize: '14px', border: '1px solid #D5D8DC' }}>
                      {item.reference}
                    </TableCell>
                    <TableCell sx={{ fontSize: '14px', border: '1px solid #D5D8DC' }}>
                      {item.datedOn}
                    </TableCell>
                    <TableCell sx={{ fontSize: '14px', border: '1px solid #D5D8DC' }}>
                      <Button
                        size="small"
                        sx={{
                          bgcolor: '#1ABC9C',
                          color: 'white',
                          borderRadius: '15px',
                          fontSize: '13px',
                          textTransform: 'none',
                          px: 2,
                          py: 0.5,
                          '&:hover': { bgcolor: '#16A085' },
                        }}
                      >
                        Print
                      </Button>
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
