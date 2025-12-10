import React, { useState, useEffect } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  CircularProgress,
  Fade,
  LinearProgress,
} from '@mui/material';
import {
  People as PeopleIcon,
  Business as BusinessIcon,
  EventNote as EventNoteIcon,
  AccessTime as AccessTimeIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import axios from 'axios';
import API_BASE_URL from '../config/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    employees: 0,
    departments: 0,
    pendingLeaves: 0,
    todayAttendance: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const today = new Date().toISOString().split('T')[0];
      const [employeesRes, departmentsRes, leavesRes, attendanceRes] =
        await Promise.all([
          axios.get(`${API_BASE_URL}/api/employees`),
          axios.get(`${API_BASE_URL}/api/departments`),
          axios.get(`${API_BASE_URL}/api/leave`),
          axios.get(`${API_BASE_URL}/api/attendance?startDate=${today}&endDate=${today}`),
        ]);

      const pendingLeaves = leavesRes.data.data?.filter(
        (leave) => leave.status === 'pending'
      ).length || 0;

      setStats({
        employees: employeesRes.data.count || 0,
        departments: departmentsRes.data.count || 0,
        pendingLeaves,
        todayAttendance: attendanceRes.data.count || 0,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Employees',
      value: stats.employees,
      icon: <PeopleIcon sx={{ fontSize: 48 }} />,
      color: '#1976d2',
      bgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      title: 'Departments',
      value: stats.departments,
      icon: <BusinessIcon sx={{ fontSize: 48 }} />,
      color: '#2e7d32',
      bgColor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      title: 'Pending Leaves',
      value: stats.pendingLeaves,
      icon: <EventNoteIcon sx={{ fontSize: 48 }} />,
      color: '#ed6c02',
      bgColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
    {
      title: 'Today Attendance',
      value: stats.todayAttendance,
      icon: <AccessTimeIcon sx={{ fontSize: 48 }} />,
      color: '#9c27b0',
      bgColor: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    },
  ];

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="400px"
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box className="fade-in">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold" color="primary">
          Dashboard
        </Typography>
        <TrendingUpIcon sx={{ fontSize: 32, color: 'primary.main' }} />
      </Box>

      <Grid container spacing={3}>
        {statCards.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Fade in timeout={300 + index * 100}>
              <Card
                className="card-hover"
                sx={{
                  background: card.bgColor,
                  color: 'white',
                  borderRadius: 3,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                  height: '100%',
                }}
              >
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                    <Box>
                      <Typography
                        variant="body2"
                        sx={{ opacity: 0.9, mb: 1, fontWeight: 500 }}
                      >
                        {card.title}
                      </Typography>
                      <Typography variant="h3" fontWeight="bold">
                        {card.value}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        borderRadius: 2,
                        p: 1.5,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {card.icon}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Fade>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Dashboard;
