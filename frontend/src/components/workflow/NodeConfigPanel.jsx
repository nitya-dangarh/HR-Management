import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  Chip,
  IconButton,
  Divider,
  Alert,
} from '@mui/material';
import { Delete as DeleteIcon, Add as AddIcon, Settings as SettingsIcon } from '@mui/icons-material';
import { useWorkflowStore } from '../../store/workflowStore';
import API_BASE_URL from '../../config/api';
import axios from 'axios';

const NodeConfigPanel = ({ nodeId }) => {
  const { nodes, updateNode } = useWorkflowStore();
  const [automations, setAutomations] = useState([]);
  const [formData, setFormData] = useState({});

  const node = nodes.find((n) => n.id === nodeId);

  useEffect(() => {
    if (node) {
      setFormData(node.data || {});
    }
  }, [node]);

  useEffect(() => {
    if (node?.type === 'Automated') {
      fetchAutomations();
    }
  }, [node?.type]);

  const fetchAutomations = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/automations`);
      setAutomations(response.data || []);
    } catch (error) {
      console.error('Failed to fetch automations:', error);
    }
  };

  const handleChange = (field, value) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    updateNode(nodeId, newData);
  };

  const handleMetadataAdd = () => {
    const newMetadata = [...(formData.metadata || []), { key: '', value: '' }];
    handleChange('metadata', newMetadata);
  };

  const handleMetadataUpdate = (index, field, value) => {
    const newMetadata = [...(formData.metadata || [])];
    newMetadata[index] = { ...newMetadata[index], [field]: value };
    handleChange('metadata', newMetadata);
  };

  const handleMetadataDelete = (index) => {
    const newMetadata = formData.metadata.filter((_, i) => i !== index);
    handleChange('metadata', newMetadata);
  };

  const handleCustomFieldAdd = () => {
    const newFields = [...(formData.customFields || []), { key: '', value: '' }];
    handleChange('customFields', newFields);
  };

  const handleCustomFieldUpdate = (index, field, value) => {
    const newFields = [...(formData.customFields || [])];
    newFields[index] = { ...newFields[index], [field]: value };
    handleChange('customFields', newFields);
  };

  const handleCustomFieldDelete = (index) => {
    const newFields = formData.customFields.filter((_, i) => i !== index);
    handleChange('customFields', newFields);
  };

  const handleAutomationActionChange = (actionId) => {
    const automation = automations.find((a) => a.id === actionId);
    const params = {};
    if (automation?.params) {
      automation.params.forEach((param) => {
        params[param] = formData.params?.[param] || '';
      });
    }
    handleChange('actionId', actionId);
    handleChange('params', params);
  };

  const handleParamChange = (paramName, value) => {
    handleChange('params', { ...formData.params, [paramName]: value });
  };

  if (!node) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <SettingsIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
        <Typography variant="body2" color="text.secondary">
          Select a node to configure
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
          Click on any workflow node to see its configuration options
        </Typography>
      </Box>
    );
  }

  const selectedAutomation = automations.find((a) => a.id === formData.actionId);

  const nodeColors = {
    Start: '#43e97b',
    Task: '#4facfe',
    Approval: '#f093fb',
    Automated: '#764ba2',
    End: '#f5576c',
  };

  return (
    <Box sx={{ p: 2, height: '100%', overflowY: 'auto', background: 'white' }}>
      <Box
        sx={{
          background: `linear-gradient(135deg, ${nodeColors[node.type] || '#667eea'} 0%, ${nodeColors[node.type] || '#764ba2'}dd 100%)`,
          color: 'white',
          p: 2,
          borderRadius: 2,
          mb: 2,
        }}
      >
        <Typography variant="h6" fontWeight="bold" sx={{ mb: 0.5 }}>
          Configure {node.type}
        </Typography>
        <Typography variant="caption" sx={{ opacity: 0.9 }}>
          {node.data?.title || node.type} Node
        </Typography>
      </Box>

      {/* Start Node */}
      {node.type === 'Start' && (
        <>
          <TextField
            fullWidth
            label="Title"
            value={formData.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            sx={{ mb: 2 }}
            size="small"
          />
          <Divider sx={{ my: 2 }} />
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
            <Typography variant="subtitle2" fontWeight="bold">
              Metadata
            </Typography>
            <Button
              startIcon={<AddIcon />}
              onClick={handleMetadataAdd}
              size="small"
              variant="outlined"
            >
              Add
            </Button>
          </Box>
          {(formData.metadata || []).map((item, index) => (
            <Box key={index} sx={{ display: 'flex', gap: 1, mb: 1 }}>
              <TextField
                size="small"
                placeholder="Key"
                value={item.key}
                onChange={(e) => handleMetadataUpdate(index, 'key', e.target.value)}
                sx={{ flex: 1 }}
              />
              <TextField
                size="small"
                placeholder="Value"
                value={item.value}
                onChange={(e) => handleMetadataUpdate(index, 'value', e.target.value)}
                sx={{ flex: 1 }}
              />
              <IconButton size="small" onClick={() => handleMetadataDelete(index)} color="error">
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
          ))}
        </>
      )}

      {/* Task Node */}
      {node.type === 'Task' && (
        <>
          <TextField
            fullWidth
            required
            label="Title"
            value={formData.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            sx={{ mb: 2 }}
            size="small"
          />
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Description"
            value={formData.description || ''}
            onChange={(e) => handleChange('description', e.target.value)}
            sx={{ mb: 2 }}
            size="small"
          />
          <TextField
            fullWidth
            label="Assignee"
            value={formData.assignee || ''}
            onChange={(e) => handleChange('assignee', e.target.value)}
            sx={{ mb: 2 }}
            size="small"
          />
          <TextField
            fullWidth
            type="date"
            label="Due Date"
            value={formData.dueDate || ''}
            onChange={(e) => handleChange('dueDate', e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ mb: 2 }}
            size="small"
          />
          <Divider sx={{ my: 2 }} />
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
            <Typography variant="subtitle2" fontWeight="bold">
              Custom Fields
            </Typography>
            <Button
              startIcon={<AddIcon />}
              onClick={handleCustomFieldAdd}
              size="small"
              variant="outlined"
            >
              Add
            </Button>
          </Box>
          {(formData.customFields || []).map((field, index) => (
            <Box key={index} sx={{ display: 'flex', gap: 1, mb: 1 }}>
              <TextField
                size="small"
                placeholder="Key"
                value={field.key}
                onChange={(e) => handleCustomFieldUpdate(index, 'key', e.target.value)}
                sx={{ flex: 1 }}
              />
              <TextField
                size="small"
                placeholder="Value"
                value={field.value}
                onChange={(e) => handleCustomFieldUpdate(index, 'value', e.target.value)}
                sx={{ flex: 1 }}
              />
              <IconButton size="small" onClick={() => handleCustomFieldDelete(index)} color="error">
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
          ))}
        </>
      )}

      {/* Approval Node */}
      {node.type === 'Approval' && (
        <>
          <TextField
            fullWidth
            label="Title"
            value={formData.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            sx={{ mb: 2 }}
            size="small"
          />
          <TextField
            fullWidth
            label="Approver Role"
            value={formData.approverRole || ''}
            onChange={(e) => handleChange('approverRole', e.target.value)}
            sx={{ mb: 2 }}
            size="small"
          />
          <TextField
            fullWidth
            type="number"
            label="Auto-approve Threshold"
            value={formData.threshold || ''}
            onChange={(e) => handleChange('threshold', e.target.value)}
            size="small"
          />
        </>
      )}

      {/* Automated Node */}
      {node.type === 'Automated' && (
        <>
          <TextField
            fullWidth
            label="Title"
            value={formData.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            sx={{ mb: 2 }}
            size="small"
          />
          <FormControl fullWidth sx={{ mb: 2 }} size="small">
            <InputLabel>Action</InputLabel>
            <Select
              value={formData.actionId || ''}
              onChange={(e) => handleAutomationActionChange(e.target.value)}
              label="Action"
            >
              {automations.map((automation) => (
                <MenuItem key={automation.id} value={automation.id}>
                  {automation.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          {selectedAutomation?.params?.map((param) => (
            <TextField
              key={param}
              fullWidth
              label={param}
              value={formData.params?.[param] || ''}
              onChange={(e) => handleParamChange(param, e.target.value)}
              sx={{ mb: 2 }}
              size="small"
            />
          ))}
        </>
      )}

      {/* End Node */}
      {node.type === 'End' && (
        <>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="End Message"
            value={formData.message || ''}
            onChange={(e) => handleChange('message', e.target.value)}
            sx={{ mb: 2 }}
            size="small"
          />
          <FormControlLabel
            control={
              <Switch
                checked={formData.summary || false}
                onChange={(e) => handleChange('summary', e.target.checked)}
              />
            }
            label="Summary Flag"
          />
        </>
      )}
    </Box>
  );
};

export default NodeConfigPanel;

