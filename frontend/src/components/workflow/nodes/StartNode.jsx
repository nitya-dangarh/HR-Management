import React from 'react'
import { Handle, Position } from 'reactflow'
import { NodeBase } from './NodeBase'

const StartNode = ({ data }) => (
  <NodeBase title={data.title || 'Start'} label="Start">
    <Handle type="source" position={Position.Right} />
  </NodeBase>
)

export default StartNode

