import React, { useState, useCallback, useMemo } from 'react';
import { Box, Typography, Button, Paper, Card, CardContent, Chip, LinearProgress } from '@mui/material';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { ReactFlowProvider } from 'reactflow';
import {
  PlayArrow as StartIcon,
  Task as TaskIcon,
  VerifiedUser as ApprovalIcon,
  Settings as AutomatedIcon,
  Stop as EndIcon,
  PlayArrow as PlayArrowIcon,
} from '@mui/icons-material';
import { useWorkflowStore } from '../store/workflowStore';
import WorkflowNode from '../components/workflow/WorkflowNode';
import WorkflowSidebar from '../components/workflow/WorkflowSidebar';
import WorkflowPerformancePanel from '../components/workflow/WorkflowPerformancePanel';
import NodeConfigPanel from '../components/workflow/NodeConfigPanel';
import WorkflowTestPanel from '../components/workflow/WorkflowTestPanel';

const nodeTypes = {
  Start: WorkflowNode,
  Task: WorkflowNode,
  Approval: WorkflowNode,
  Automated: WorkflowNode,
  End: WorkflowNode,
};

const WorkflowDesigner = () => {
  const { selectedNodeId, addNode } = useWorkflowStore();
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [testPanelOpen, setTestPanelOpen] = useState(false);

  const {
    nodes: storeNodes,
    edges: storeEdges,
    setNodes,
    setEdges,
    setSelectedNode,
    deleteNode,
  } = useWorkflowStore();

  const [nodes, setNodesState, onNodesChange] = useNodesState(storeNodes);
  const [edges, setEdgesState, onEdgesChange] = useEdgesState(storeEdges);

  React.useEffect(() => {
    setNodesState(storeNodes);
  }, [storeNodes, setNodesState]);

  React.useEffect(() => {
    setEdgesState(storeEdges);
  }, [storeEdges, setEdgesState]);

  React.useEffect(() => {
    setNodes(nodes);
  }, [nodes, setNodes]);

  React.useEffect(() => {
    setEdges(edges);
  }, [edges, setEdges]);

  const onDragStart = useCallback(
    (event, nodeType) => {
      event.dataTransfer.setData('application/reactflow', nodeType);
      event.dataTransfer.effectAllowed = 'move';
    },
    []
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const nodeType = event.dataTransfer.getData('application/reactflow');
      if (!nodeType || !reactFlowInstance) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      addNode(nodeType, position);
    },
    [reactFlowInstance, addNode]
  );

  const onConnect = useCallback(
    (params) => {
      const newEdge = {
        ...params,
        id: `edge-${params.source}-${params.target}`,
        type: 'smoothstep',
        markerEnd: { type: MarkerType.ArrowClosed },
        style: { strokeWidth: 2 },
      };
      const updatedEdges = addEdge(newEdge, edges);
      setEdgesState(updatedEdges);
      setEdges(updatedEdges);
    },
    [edges, setEdgesState, setEdges]
  );

  const onNodeClick = useCallback(
    (event, node) => {
      setSelectedNode(node.id);
    },
    [setSelectedNode]
  );

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  const onNodesDelete = useCallback(
    (deleted) => {
      deleted.forEach((node) => deleteNode(node.id));
    },
    [deleteNode]
  );

  const onEdgesDelete = useCallback(
    (deleted) => {
      const updatedEdges = edges.filter((edge) => !deleted.find((d) => d.id === edge.id));
      setEdgesState(updatedEdges);
      setEdges(updatedEdges);
    },
    [edges, setEdgesState, setEdges]
  );

  const nodeColor = (node) => {
    if (node.id === selectedNodeId) return '#667eea';
    switch (node.type) {
      case 'Start':
        return '#43e97b';
      case 'End':
        return '#f5576c';
      case 'Task':
        return '#4facfe';
      case 'Approval':
        return '#f093fb';
      case 'Automated':
        return '#764ba2';
      default:
        return '#e0e0e0';
    }
  };

  const nodesWithSelection = useMemo(
    () =>
      nodes.map((node) => ({
        ...node,
        selected: node.id === selectedNodeId,
      })),
    [nodes, selectedNodeId]
  );

  const workflowStats = useMemo(() => {
    const stats = {
      totalNodes: nodes.length,
      totalEdges: edges.length,
      startNodes: nodes.filter((n) => n.type === 'Start').length,
      endNodes: nodes.filter((n) => n.type === 'End').length,
      taskNodes: nodes.filter((n) => n.type === 'Task').length,
      approvalNodes: nodes.filter((n) => n.type === 'Approval').length,
      automatedNodes: nodes.filter((n) => n.type === 'Automated').length,
    };
    return stats;
  }, [nodes, edges]);

  return (
    <ReactFlowProvider>
      <Box sx={{ display: 'flex', height: 'calc(100vh - 128px)', position: 'relative', mt: -3, ml: -3, mr: -3 }}>
        {/* Left Sidebar - Node Palette */}
        <WorkflowSidebar onDragStart={onDragStart} />

        {/* Main Canvas Area */}
        <Box
          sx={{
            flex: 1,
            position: 'relative',
            height: '100%',
            background: '#f8f9fa',
          }}
          onDragOver={onDragOver}
          onDrop={onDrop}
        >
          {/* Top Bar */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              zIndex: 10,
              background: 'white',
              borderBottom: '1px solid #e0e0e0',
              px: 3,
              py: 2,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Box>
              <Typography variant="h5" fontWeight="bold" color="primary">
                Workflow Designer
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Create and manage automation workflows
              </Typography>
            </Box>
            <Box display="flex" gap={2} alignItems="center">
              <Chip
                label={`${workflowStats.totalNodes} Nodes | ${workflowStats.totalEdges} Connections`}
                color="primary"
                variant="outlined"
              />
              <Button
                variant="contained"
                startIcon={<PlayArrowIcon />}
                onClick={() => setTestPanelOpen(true)}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  boxShadow: 2,
                }}
              >
                Test Workflow
              </Button>
            </Box>
          </Box>

          {/* React Flow Canvas */}
          <Box sx={{ height: '100%', pt: '80px' }}>
            <ReactFlow
              nodes={nodesWithSelection}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onNodeClick={onNodeClick}
              onPaneClick={onPaneClick}
              onNodesDelete={onNodesDelete}
              onEdgesDelete={onEdgesDelete}
              onInit={setReactFlowInstance}
              nodeTypes={nodeTypes}
              fitView
              defaultViewport={{ x: 0, y: 0, zoom: 1 }}
            >
              <Background
                variant="dots"
                gap={20}
                size={1}
                color="#e0e0e0"
                style={{ backgroundColor: '#f8f9fa' }}
              />
              <Controls
                showInteractive={false}
                style={{
                  background: 'white',
                  borderRadius: '8px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                }}
              />
              <MiniMap
                nodeColor={nodeColor}
                style={{
                  background: 'white',
                  borderRadius: '8px',
                  border: '1px solid #e0e0e0',
                }}
              />
            </ReactFlow>
          </Box>
        </Box>

        {/* Right Sidebar - Performance & Config */}
        <Box sx={{ display: 'flex', flexDirection: 'column', width: 380, borderLeft: '1px solid #e0e0e0' }}>
          {/* Performance Panel */}
          <WorkflowPerformancePanel stats={workflowStats} nodes={nodes} edges={edges} />

          {/* Node Configuration Panel */}
          <Box sx={{ borderTop: '1px solid #e0e0e0', flex: 1, overflow: 'auto' }}>
            <NodeConfigPanel nodeId={selectedNodeId} />
          </Box>
        </Box>
      </Box>
      <WorkflowTestPanel open={testPanelOpen} onClose={() => setTestPanelOpen(false)} />
    </ReactFlowProvider>
  );
};

export default WorkflowDesigner;

