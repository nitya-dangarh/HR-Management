import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Alert,
  Snackbar,
  CircularProgress,
  Fade,
  Card,
  CardContent,
  Avatar,
  Tooltip,
} from '@mui/material';
import {
  CheckCircle as CheckInIcon,
  Cancel as CheckOutIcon,
  AccessTime as AttendanceIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material';
import axios from 'axios';
import API_BASE_URL from '../config/api';

const Attendance = () => {
  const [attendance, setAttendance] = useState([]);
  const [todayRecord, setTodayRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    fetchAttendance();
    checkTodayStatus();
  }, []);

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/api/attendance`);
      setAttendance(response.data.data || []);
    } catch (error) {
      console.error('Error fetching attendance:', error);
      showSnackbar('Error fetching attendance', 'error');
    } finally {
      setLoading(false);
    }
  };

  const checkTodayStatus = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await axios.get(
        `${API_BASE_URL}/api/attendance?startDate=${today}&endDate=${today}`
      );
      if (response.data.data && response.data.data.length > 0) {
        setTodayRecord(response.data.data[0]);
      }
    } catch (error) {
      console.error('Error checking today status:', error);
    }
  };

  const handleCheckIn = async () => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/attendance/checkin`);
      if (response.data.success) {
        showSnackbar('Checked in successfully!', 'success');
        fetchAttendance();
        checkTodayStatus();
      }
    } catch (error) {
      console.error('Error checking in:', error);
      const errorMessage = error.response?.data?.message || 'Error checking in';
      showSnackbar(errorMessage, 'error');
    }
  };

  const handleCheckOut = async () => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/attendance/checkout`);
      if (response.data.success) {
        showSnackbar('Checked out successfully!', 'success');
        fetchAttendance();
        checkTodayStatus();
      }
    } catch (error) {
      console.error('Error checking out:', error);
      const errorMessage = error.response?.data?.message || 'Error checking out';
      showSnackbar(errorMessage, 'error');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return 'success';
      case 'absent':
        return 'error';
      case 'late':
        return 'warning';
      case 'half-day':
        return 'info';
      default:
        return 'default';
    }
  };

  const getInitials = (firstName, lastName) => {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box className="fade-in">
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
        flexWrap="wrap"
        gap={2}
      >
        <Box>
          <Typography variant="h4" fontWeight="bold" color="primary">
            Attendance
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Track employee attendance records
          </Typography>
        </Box>

        {/* Today's Status Card */}
        <Card
          sx={{
            borderRadius: 2,
            boxShadow: 2,
            px: 3,
            py: 1.5,
            background: todayRecord?.checkOut
              ? 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
              : todayRecord?.checkIn
              ? 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
          }}
        >
          <Box display="flex" alignItems="center" gap={2}>
            <ScheduleIcon sx={{ fontSize: 32 }} />
            <Box>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Today's Status
              </Typography>
              <Typography variant="h6" fontWeight="bold">
                {todayRecord?.checkOut
                  ? 'Checked Out'
                  : todayRecord?.checkIn
                  ? 'Checked In'
                  : 'Not Checked In'}
              </Typography>
            </Box>
          </Box>
        </Card>
      </Box>

      {/* Action Buttons */}
      <Card sx={{ mb: 3, borderRadius: 2, boxShadow: 2 }}>
        <CardContent>
          <Box display="flex" gap={2} justifyContent="center">
            {!todayRecord?.checkIn && (
              <Button
                variant="contained"
                color="success"
                size="large"
                startIcon={<CheckInIcon />}
                onClick={handleCheckIn}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  px: 4,
                  py: 1.5,
                  fontSize: '1rem',
                  boxShadow: 3,
                }}
              >
                Check In
              </Button>
            )}
            {todayRecord?.checkIn && !todayRecord?.checkOut && (
              <Button
                variant="contained"
                color="error"
                size="large"
                startIcon={<CheckOutIcon />}
                onClick={handleCheckOut}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  px: 4,
                  py: 1.5,
                  fontSize: '1rem',
                  boxShadow: 3,
                }}
              >
                Check Out
              </Button>
            )}
            {todayRecord?.checkOut && (
              <Chip
                label={`Checked Out at ${new Date(todayRecord.checkOut).toLocaleTimeString()}`}
                color="success"
                size="large"
                icon={<CheckOutIcon />}
                sx={{ fontSize: '1rem', py: 3 }}
              />
            )}
          </Box>
        </CardContent>
      </Card>

      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 2,
          boxShadow: 2,
          overflow: 'hidden',
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: 'primary.main' }}>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Employee</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Date</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Check In</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Check Out</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Hours Worked</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {attendance.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                  <AttendanceIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary">
                    No attendance records yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary" mt={1}>
                    Check in to start tracking your attendance
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              attendance.map((record, index) => (
                <Fade in timeout={200 + index * 50} key={record._id}>
                  <TableRow
                    className="table-row-hover"
                    sx={{
                      '&:nth-of-type(odd)': {
                        backgroundColor: 'rgba(0, 0, 0, 0.02)',
                      },
                    }}
                  >
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={2}>
                        <Avatar
                          sx={{
                            bgcolor: 'primary.main',
                            width: 36,
                            height: 36,
                            fontSize: '0.85rem',
                          }}
                        >
                          {record.employee
                            ? getInitials(record.employee.firstName, record.employee.lastName)
                            : 'N/A'}
                        </Avatar>
                        <Typography variant="body2" fontWeight="500">
                          {record.employee
                            ? `${record.employee.firstName} ${record.employee.lastName}`
                            : 'N/A'}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {new Date(record.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {record.checkIn ? (
                        <Chip
                          label={new Date(record.checkIn).toLocaleTimeString()}
                          size="small"
                          color="success"
                          variant="outlined"
                        />
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          -
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {record.checkOut ? (
                        <Chip
                          label={new Date(record.checkOut).toLocaleTimeString()}
                          size="small"
                          color="error"
                          variant="outlined"
                        />
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          -
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Typography fontWeight="bold" color="primary">
                        {record.hoursWorked || 0} hrs
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={record.status}
                        color={getStatusColor(record.status)}
                        size="small"
                        sx={{ fontWeight: 500 }}
                      />
                    </TableCell>
                  </TableRow>
                </Fade>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%', borderRadius: 2 }}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Attendance;
