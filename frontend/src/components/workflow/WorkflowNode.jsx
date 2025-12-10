import React from 'react';
import { Handle, Position } from 'reactflow';
import { Box, Typography, Chip } from '@mui/material';
import {
  PlayArrow as StartIcon,
  Task as TaskIcon,
  VerifiedUser as ApprovalIcon,
  Settings as AutomatedIcon,
  Stop as EndIcon,
} from '@mui/icons-material';

const nodeIcons = {
  Start: StartIcon,
  Task: TaskIcon,
  Approval: ApprovalIcon,
  Automated: AutomatedIcon,
  End: EndIcon,
};

const nodeColors = {
  Start: { bg: '#43e97b', text: 'white', border: '#38d171' },
  Task: { bg: '#4facfe', text: 'white', border: '#3d8bfe' },
  Approval: { bg: '#f093fb', text: 'white', border: '#e485f0' },
  Automated: { bg: '#764ba2', text: 'white', border: '#6a4190' },
  End: { bg: '#f5576c', text: 'white', border: '#e8455a' },
};

const WorkflowNode = ({ data, selected, id }) => {
  const Icon = nodeIcons[data.type] || TaskIcon;
  const colors = nodeColors[data.type] || nodeColors.Task;
  const hasTarget = data.type !== 'Start';
  const hasSource = data.type !== 'End';

  return (
    <Box
      sx={{
        minWidth: 180,
        borderRadius: 3,
        overflow: 'hidden',
        boxShadow: selected
          ? `0 0 0 3px ${colors.border}, 0 4px 12px rgba(0,0,0,0.15)`
          : '0 2px 8px rgba(0,0,0,0.1)',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
        background: 'white',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${colors.bg} 0%, ${colors.border} 100%)`,
          color: colors.text,
          p: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
        }}
      >
        <Box
          sx={{
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: 2,
            p: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon sx={{ fontSize: 24 }} />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography variant="body2" sx={{ opacity: 0.9, fontSize: '0.75rem' }}>
            {data.type}
          </Typography>
          <Typography variant="body1" fontWeight="bold" sx={{ fontSize: '0.9rem' }}>
            {data.title || data.type}
          </Typography>
        </Box>
      </Box>

      {/* Content */}
      {(data.description || data.assignee || data.approverRole || data.actionId) && (
        <Box sx={{ p: 2, background: 'white' }}>
          {data.description && (
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
              {data.description.length > 40 ? `${data.description.substring(0, 40)}...` : data.description}
            </Typography>
          )}
          {data.assignee && (
            <Chip
              label={data.assignee}
              size="small"
              sx={{ mt: 1, fontSize: '0.7rem', height: 20 }}
              variant="outlined"
            />
          )}
          {data.approverRole && (
            <Chip
              label={data.approverRole}
              size="small"
              sx={{ mt: 1, fontSize: '0.7rem', height: 20 }}
              variant="outlined"
              color="secondary"
            />
          )}
          {data.actionId && (
            <Chip
              label={data.actionId}
              size="small"
              sx={{ mt: 1, fontSize: '0.7rem', height: 20 }}
              variant="outlined"
              color="primary"
            />
          )}
        </Box>
      )}

      {/* Handles */}
      {hasTarget && (
        <Handle
          type="target"
          position={Position.Left}
          style={{
            background: colors.bg,
            width: 12,
            height: 12,
            border: `2px solid white`,
          }}
        />
      )}
      {hasSource && (
        <Handle
          type="source"
          position={Position.Right}
          style={{
            background: colors.bg,
            width: 12,
            height: 12,
            border: `2px solid white`,
          }}
        />
      )}
    </Box>
  );
};

export default WorkflowNode;

