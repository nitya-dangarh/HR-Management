import React from 'react'
import { Handle, Position } from 'reactflow'
import { NodeBase } from './NodeBase'

const TaskNode = ({ data }) => (
  <NodeBase title={data.title || 'Task'} label="Task">
    <div className="text-xs text-gray-500">{data.assignee || ''}</div>
    <Handle type="target" position={Position.Left} />
    <Handle type="source" position={Position.Right} />
  </NodeBase>
)

export default TaskNode

