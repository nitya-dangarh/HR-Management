import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Alert,
  List,
  ListItem,
  ListItemText,
  CircularProgress,
  Chip,
} from '@mui/material';
import { PlayArrow as PlayIcon, CheckCircle as CheckIcon } from '@mui/icons-material';
import { useWorkflowStore } from '../../store/workflowStore';
import { validateWorkflow, serializeWorkflow } from '../../utils/workflowValidators';
import API_BASE_URL from '../../config/api';
import axios from 'axios';

const WorkflowTestPanel = ({ open, onClose }) => {
  const { nodes, edges } = useWorkflowStore();
  const [executionSteps, setExecutionSteps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);

  const handleTest = async () => {
    setErrors([]);
    setExecutionSteps([]);

    const validation = validateWorkflow(nodes, edges);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const workflowData = serializeWorkflow(nodes, edges);

    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/simulate`, workflowData);
      setExecutionSteps(response.data.steps || []);
    } catch (error) {
      console.error('Simulation failed:', error);
      setErrors(['Failed to simulate workflow. Please check the console for details.']);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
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
        Test Workflow
      </DialogTitle>
      <DialogContent sx={{ mt: 2 }}>
        <Box sx={{ mb: 2 }}>
          <Button
            variant="contained"
            onClick={handleTest}
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <PlayIcon />}
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              px: 3,
              py: 1,
            }}
          >
            {loading ? 'Running Simulation...' : 'Run Simulation'}
          </Button>
        </Box>

        {errors.length > 0 && (
          <Box sx={{ mb: 2 }}>
            {errors.map((error, index) => (
              <Alert severity="error" key={index} sx={{ mb: 1, borderRadius: 2 }}>
                {error}
              </Alert>
            ))}
          </Box>
        )}

        {executionSteps.length > 0 && (
          <Box>
            <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
              Execution Steps:
            </Typography>
            <List>
              {executionSteps.map((step, index) => (
                <ListItem
                  key={index}
                  sx={{
                    mb: 1,
                    borderRadius: 2,
                    background: '#f0f4ff',
                  }}
                >
                  <CheckIcon color="success" sx={{ mr: 2 }} />
                  <ListItemText primary={`${index + 1}. ${step}`} />
                </ListItem>
              ))}
            </List>
          </Box>
        )}

        {!loading && executionSteps.length === 0 && errors.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <PlayIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
            <Typography variant="body2" color="text.secondary">
              Click "Run Simulation" to test your workflow
            </Typography>
          </Box>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none', borderRadius: 2 }}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default WorkflowTestPanel;

