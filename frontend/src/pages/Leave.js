import React, { useState, useEffect, useContext } from 'react';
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  IconButton,
  Alert,
  Snackbar,
  CircularProgress,
  Fade,
  Tooltip,
  Avatar,
  Card,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  EventNote as LeaveIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import axios from 'axios';
import API_BASE_URL from '../config/api';
import AuthContext from '../context/AuthContext';

const Leave = () => {
  const { user } = useContext(AuthContext);
  const [leaves, setLeaves] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, leave: null });
  const [editingLeave, setEditingLeave] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [formData, setFormData] = useState({
    leaveType: '',
    startDate: '',
    endDate: '',
    reason: '',
  });

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/api/leave`);
      setLeaves(response.data.data || []);
    } catch (error) {
      console.error('Error fetching leaves:', error);
      showSnackbar('Error fetching leave requests', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleOpen = (leave = null) => {
    if (leave) {
      setEditingLeave(leave);
      setFormData({
        leaveType: leave.leaveType || '',
        startDate: leave.startDate ? new Date(leave.startDate).toISOString().split('T')[0] : '',
        endDate: leave.endDate ? new Date(leave.endDate).toISOString().split('T')[0] : '',
        reason: leave.reason || '',
      });
    } else {
      setEditingLeave(null);
      setFormData({ leaveType: '', startDate: '', endDate: '', reason: '' });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingLeave(null);
    setFormData({ leaveType: '', startDate: '', endDate: '', reason: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

      if (editingLeave) {
        const response = await axios.put(`${API_BASE_URL}/api/leave/${editingLeave._id}`, {
          ...formData,
          days,
        });
        if (response.data.success) {
          showSnackbar('Leave request updated successfully!', 'success');
          fetchLeaves();
          handleClose();
        }
      } else {
        const response = await axios.post(`${API_BASE_URL}/api/leave`, {
          ...formData,
          days,
        });
        if (response.data.success) {
          showSnackbar('Leave request submitted successfully!', 'success');
          fetchLeaves();
          handleClose();
        }
      }
    } catch (error) {
      console.error('Error saving leave:', error);
      const errorMessage = error.response?.data?.message || 'Error saving leave request';
      showSnackbar(errorMessage, 'error');
    }
  };

  const handleApprove = async (leaveId) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/api/leave/${leaveId}/approve`, {
        status: 'approved',
      });
      if (response.data.success) {
        showSnackbar('Leave request approved!', 'success');
        fetchLeaves();
      }
    } catch (error) {
      console.error('Error approving leave:', error);
      const errorMessage = error.response?.data?.message || 'Error approving leave';
      showSnackbar(errorMessage, 'error');
    }
  };

  const handleReject = async (leaveId) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/api/leave/${leaveId}/approve`, {
        status: 'rejected',
      });
      if (response.data.success) {
        showSnackbar('Leave request rejected', 'success');
        fetchLeaves();
      }
    } catch (error) {
      console.error('Error rejecting leave:', error);
      const errorMessage = error.response?.data?.message || 'Error rejecting leave';
      showSnackbar(errorMessage, 'error');
    }
  };

  const handleDeleteClick = (leave) => {
    setDeleteDialog({ open: true, leave });
  };

  const handleDeleteConfirm = async () => {
    try {
      const response = await axios.put(`${API_BASE_URL}/api/leave/${deleteDialog.leave._id}`, {
        status: 'cancelled',
      });
      if (response.data.success) {
        showSnackbar('Leave request cancelled!', 'success');
        fetchLeaves();
        setDeleteDialog({ open: false, leave: null });
      }
    } catch (error) {
      console.error('Error cancelling leave:', error);
      const errorMessage = error.response?.data?.message || 'Error cancelling leave';
      showSnackbar(errorMessage, 'error');
      setDeleteDialog({ open: false, leave: null });
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialog({ open: false, leave: null });
  };

  const canApprove = user && ['admin', 'hr', 'manager'].includes(user.role);
  const canEdit = (leave) => {
    return leave.status === 'pending' && (!user || user.role === 'admin' || user.role === 'hr');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'success';
      case 'rejected':
        return 'error';
      case 'pending':
        return 'warning';
      case 'cancelled':
        return 'default';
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
            Leave Management
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Manage employee leave requests
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpen()}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            px: 3,
            py: 1,
            boxShadow: 2,
          }}
        >
          Request Leave
        </Button>
      </Box>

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
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Leave Type</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Start Date</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>End Date</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Days</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Status</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Reason</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {leaves.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
                  <LeaveIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary">
                    No leave requests yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary" mt={1}>
                    Click "Request Leave" to submit a new request
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              leaves.map((leave, index) => (
                <Fade in timeout={200 + index * 50} key={leave._id}>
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
                          {leave.employee
                            ? getInitials(leave.employee.firstName, leave.employee.lastName)
                            : 'N/A'}
                        </Avatar>
                        <Typography variant="body2" fontWeight="500">
                          {leave.employee
                            ? `${leave.employee.firstName} ${leave.employee.lastName}`
                            : 'N/A'}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={leave.leaveType}
                        size="small"
                        variant="outlined"
                        color="primary"
                      />
                    </TableCell>
                    <TableCell>{new Date(leave.startDate).toLocaleDateString()}</TableCell>
                    <TableCell>{new Date(leave.endDate).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Typography fontWeight="bold" color="primary">
                        {leave.days} days
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={leave.status}
                        color={getStatusColor(leave.status)}
                        size="small"
                        sx={{ fontWeight: 500 }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography
                        variant="body2"
                        sx={{
                          maxWidth: 200,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                        title={leave.reason}
                      >
                        {leave.reason}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box display="flex" justifyContent="center" gap={0.5}>
                        {canApprove && leave.status === 'pending' && (
                          <>
                            <Tooltip title="Approve">
                              <IconButton
                                size="small"
                                color="success"
                                onClick={() => handleApprove(leave._id)}
                                sx={{
                                  '&:hover': {
                                    backgroundColor: 'success.light',
                                    color: 'white',
                                  },
                                }}
                              >
                                <ApproveIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Reject">
                              <IconButton
                                size="small"
                                color="error"
                                onClick={() => handleReject(leave._id)}
                                sx={{
                                  '&:hover': {
                                    backgroundColor: 'error.light',
                                    color: 'white',
                                  },
                                }}
                              >
                                <RejectIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </>
                        )}
                        {canEdit(leave) && (
                          <Tooltip title="Edit">
                            <IconButton
                              size="small"
                              color="primary"
                              onClick={() => handleOpen(leave)}
                              sx={{
                                '&:hover': {
                                  backgroundColor: 'primary.light',
                                  color: 'white',
                                },
                              }}
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}
                        {leave.status === 'pending' && (
                          <Tooltip title="Cancel">
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => handleDeleteClick(leave)}
                              sx={{
                                '&:hover': {
                                  backgroundColor: 'error.light',
                                  color: 'white',
                                },
                              }}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                </Fade>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: 4,
          },
        }}
      >
        <DialogTitle
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            fontWeight: 'bold',
          }}
        >
          {editingLeave ? 'Edit Leave Request' : 'Request Leave'}
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent sx={{ mt: 2 }}>
            <FormControl fullWidth margin="dense" required>
              <InputLabel>Leave Type</InputLabel>
              <Select
                value={formData.leaveType}
                onChange={(e) => setFormData({ ...formData, leaveType: e.target.value })}
                label="Leave Type"
              >
                <MenuItem value="sick">Sick</MenuItem>
                <MenuItem value="vacation">Vacation</MenuItem>
                <MenuItem value="personal">Personal</MenuItem>
                <MenuItem value="maternity">Maternity</MenuItem>
                <MenuItem value="paternity">Paternity</MenuItem>
                <MenuItem value="bereavement">Bereavement</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </Select>
            </FormControl>
            <Box display="flex" gap={2} my={2}>
              <TextField
                margin="dense"
                label="Start Date"
                type="date"
                fullWidth
                required
                InputLabelProps={{ shrink: true }}
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              />
              <TextField
                margin="dense"
                label="End Date"
                type="date"
                fullWidth
                required
                InputLabelProps={{ shrink: true }}
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              />
            </Box>
            <TextField
              margin="dense"
              label="Reason"
              fullWidth
              required
              multiline
              rows={3}
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={handleClose} sx={{ textTransform: 'none' }}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              sx={{
                textTransform: 'none',
                borderRadius: 2,
                px: 3,
              }}
            >
              {editingLeave ? 'Update' : 'Submit'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialog.open}
        onClose={handleDeleteCancel}
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: 4,
          },
        }}
      >
        <DialogTitle color="error" fontWeight="bold">
          Cancel Leave Request
        </DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to cancel this leave request? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleDeleteCancel} sx={{ textTransform: 'none' }}>
            No
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
            sx={{ textTransform: 'none', borderRadius: 2 }}
          >
            Yes, Cancel
          </Button>
        </DialogActions>
      </Dialog>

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

export default Leave;
