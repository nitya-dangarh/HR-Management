import React from 'react';
import { Paper, Typography, Box, Chip } from '@mui/material';
import {
  PlayArrow as StartIcon,
  Task as TaskIcon,
  VerifiedUser as ApprovalIcon,
  Settings as AutomatedIcon,
  Stop as EndIcon,
} from '@mui/icons-material';

const nodeTypes = [
  {
    type: 'Start',
    label: 'Start',
    icon: StartIcon,
    color: '#43e97b',
    description: 'Workflow starting point',
  },
  {
    type: 'Task',
    label: 'Task',
    icon: TaskIcon,
    color: '#4facfe',
    description: 'Manual task assignment',
  },
  {
    type: 'Approval',
    label: 'Approval',
    icon: ApprovalIcon,
    color: '#f093fb',
    description: 'Requires approval',
  },
  {
    type: 'Automated',
    label: 'Automated Step',
    icon: AutomatedIcon,
    color: '#764ba2',
    description: 'Automated action',
  },
  {
    type: 'End',
    label: 'End',
    icon: EndIcon,
    color: '#f5576c',
    description: 'Workflow endpoint',
  },
];

const WorkflowSidebar = ({ onDragStart }) => {
  return (
    <Paper
      sx={{
        width: 260,
        height: '100%',
        p: 2,
        overflowY: 'auto',
        borderRight: '1px solid #e0e0e0',
        background: 'linear-gradient(to bottom, #ffffff 0%, #f8f9fa 100%)',
      }}
    >
      <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold', color: 'primary.main' }}>
        Node Palette
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
        Drag nodes to canvas
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {nodeTypes.map((nodeType) => {
          const Icon = nodeType.icon;
          return (
            <Paper
              key={nodeType.type}
              draggable
              onDragStart={(e) => onDragStart(e, nodeType.type)}
              sx={{
                p: 2,
                cursor: 'grab',
                border: '1px solid #e0e0e0',
                borderRadius: 2,
                transition: 'all 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: 4,
                  borderColor: nodeType.color,
                  backgroundColor: `${nodeType.color}08`,
                },
                '&:active': {
                  cursor: 'grabbing',
                },
              }}
            >
              <Box display="flex" alignItems="center" gap={1.5}>
                <Box
                  sx={{
                    background: `linear-gradient(135deg, ${nodeType.color} 0%, ${nodeType.color}dd 100%)`,
                    borderRadius: 2,
                    p: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                  }}
                >
                  <Icon sx={{ fontSize: 24 }} />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" fontWeight="bold">
                    {nodeType.label}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                    {nodeType.description}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          );
        })}
      </Box>

      <Box sx={{ mt: 3, p: 2, background: '#f0f4ff', borderRadius: 2 }}>
        <Typography variant="caption" color="primary" sx={{ fontWeight: 'bold', display: 'block', mb: 1 }}>
          💡 Tips
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem', display: 'block' }}>
          • Drag nodes from palette to canvas
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem', display: 'block' }}>
          • Connect nodes by dragging between handles
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem', display: 'block' }}>
          • Click nodes to configure
        </Typography>
      </Box>
    </Paper>
  );
};

export default WorkflowSidebar;

