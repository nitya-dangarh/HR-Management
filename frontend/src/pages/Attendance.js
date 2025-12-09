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
} from '@mui/material';
import { CheckCircle as CheckInIcon, Cancel as CheckOutIcon } from '@mui/icons-material';
import axios from 'axios';

const Attendance = () => {
  const [attendance, setAttendance] = useState([]);
  const [todayRecord, setTodayRecord] = useState(null);

  useEffect(() => {
    fetchAttendance();
    checkTodayStatus();
  }, []);

  const fetchAttendance = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/attendance');
      setAttendance(response.data.data || []);
    } catch (error) {
      console.error('Error fetching attendance:', error);
    }
  };

  const checkTodayStatus = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await axios.get(
        `http://localhost:5001/api/attendance?startDate=${today}&endDate=${today}`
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
      await axios.post('http://localhost:5001/api/attendance/checkin');
      fetchAttendance();
      checkTodayStatus();
    } catch (error) {
      console.error('Error checking in:', error);
      alert(error.response?.data?.message || 'Error checking in');
    }
  };

  const handleCheckOut = async () => {
    try {
      await axios.post('http://localhost:5001/api/attendance/checkout');
      fetchAttendance();
      checkTodayStatus();
    } catch (error) {
      console.error('Error checking out:', error);
      alert(error.response?.data?.message || 'Error checking out');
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

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Attendance</Typography>
        <Box>
          {!todayRecord?.checkIn && (
            <Button
              variant="contained"
              color="success"
              startIcon={<CheckInIcon />}
              onClick={handleCheckIn}
              sx={{ mr: 2 }}
            >
              Check In
            </Button>
          )}
          {todayRecord?.checkIn && !todayRecord?.checkOut && (
            <Button
              variant="contained"
              color="error"
              startIcon={<CheckOutIcon />}
              onClick={handleCheckOut}
            >
              Check Out
            </Button>
          )}
          {todayRecord?.checkOut && (
            <Chip label="Checked Out" color="success" />
          )}
        </Box>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Employee</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Check In</TableCell>
              <TableCell>Check Out</TableCell>
              <TableCell>Hours Worked</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {attendance.map((record) => (
              <TableRow key={record._id}>
                <TableCell>
                  {record.employee
                    ? `${record.employee.firstName} ${record.employee.lastName}`
                    : 'N/A'}
                </TableCell>
                <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
                <TableCell>
                  {record.checkIn
                    ? new Date(record.checkIn).toLocaleTimeString()
                    : 'N/A'}
                </TableCell>
                <TableCell>
                  {record.checkOut
                    ? new Date(record.checkOut).toLocaleTimeString()
                    : 'N/A'}
                </TableCell>
                <TableCell>{record.hoursWorked || 0}</TableCell>
                <TableCell>
                  <Chip
                    label={record.status}
                    color={getStatusColor(record.status)}
                    size="small"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Attendance;

