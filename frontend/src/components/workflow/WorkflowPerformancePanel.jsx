import React from 'react';
import {
  Box,
  Typography,
  Paper,
  LinearProgress,
  Chip,
  Card,
  CardContent,
  Divider,
} from '@mui/material';
import {
  Insights as InsightsIcon,
  TrendingUp as TrendingUpIcon,
  Checklist as ChecklistIcon,
} from '@mui/icons-material';

const WorkflowPerformancePanel = ({ stats, nodes, edges }) => {
  const calculateCoverage = () => {
    if (stats.totalNodes === 0) return 0;
    const connectedNodes = new Set();
    edges.forEach((edge) => {
      connectedNodes.add(edge.source);
      connectedNodes.add(edge.target);
    });
    return Math.round((connectedNodes.size / stats.totalNodes) * 100);
  };

  const coverage = calculateCoverage();

  return (
    <Box
      sx={{
        p: 2,
        background: 'linear-gradient(to bottom, #ffffff 0%, #f8f9fa 100%)',
        borderBottom: '1px solid #e0e0e0',
        maxHeight: '40vh',
        overflowY: 'auto',
      }}
    >
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <InsightsIcon color="primary" />
        <Typography variant="h6" fontWeight="bold">
          Performance Overview
        </Typography>
      </Box>

      {/* Insight Metrics */}
      <Card sx={{ mb: 2, borderRadius: 2, boxShadow: 2 }}>
        <CardContent>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
            <Typography variant="body2" fontWeight="500">
              Automation Coverage
            </Typography>
            <Chip
              label={`${coverage}%`}
              color={coverage > 70 ? 'success' : coverage > 40 ? 'warning' : 'error'}
              size="small"
            />
          </Box>
          <LinearProgress
            variant="determinate"
            value={coverage}
            sx={{
              height: 8,
              borderRadius: 4,
              backgroundColor: '#e0e0e0',
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
              },
            }}
          />
          <Typography variant="caption" color="text.secondary" mt={1} display="block">
            Your workflow is {coverage > 70 ? 'well connected' : coverage > 40 ? 'partially connected' : 'needs connections'}
          </Typography>
        </CardContent>
      </Card>

      {/* Node Statistics */}
      <Paper sx={{ p: 2, mb: 2, borderRadius: 2, background: '#f0f4ff' }}>
        <Typography variant="subtitle2" fontWeight="bold" mb={1.5} color="primary">
          Node Statistics
        </Typography>
        <Box display="flex" flexDirection="column" gap={1}>
          <Box display="flex" justifyContent="space-between">
            <Typography variant="caption">Total Nodes:</Typography>
            <Chip label={stats.totalNodes} size="small" />
          </Box>
          <Box display="flex" justifyContent="space-between">
            <Typography variant="caption">Start:</Typography>
            <Chip label={stats.startNodes} size="small" color="success" />
          </Box>
          <Box display="flex" justifyContent="space-between">
            <Typography variant="caption">Tasks:</Typography>
            <Chip label={stats.taskNodes} size="small" color="primary" />
          </Box>
          <Box display="flex" justifyContent="space-between">
            <Typography variant="caption">Approvals:</Typography>
            <Chip label={stats.approvalNodes} size="small" color="secondary" />
          </Box>
          <Box display="flex" justifyContent="space-between">
            <Typography variant="caption">Automated:</Typography>
            <Chip label={stats.automatedNodes} size="small" sx={{ bgcolor: '#764ba2', color: 'white' }} />
          </Box>
          <Box display="flex" justifyContent="space-between">
            <Typography variant="caption">End:</Typography>
            <Chip label={stats.endNodes} size="small" color="error" />
          </Box>
        </Box>
      </Paper>

      {/* Connection Status */}
      <Paper sx={{ p: 2, borderRadius: 2, background: '#fff9e6' }}>
        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <ChecklistIcon sx={{ fontSize: 18, color: '#ed6c02' }} />
          <Typography variant="subtitle2" fontWeight="bold" color="#ed6c02">
            Flow Status
          </Typography>
        </Box>
        <Box display="flex" flexDirection="column" gap={0.5}>
          <Typography variant="caption" color="text.secondary">
            Total Connections: <strong>{stats.totalEdges}</strong>
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Average Connections: <strong>{stats.totalNodes > 0 ? (stats.totalEdges / stats.totalNodes).toFixed(1) : 0}</strong>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default WorkflowPerformancePanel;

